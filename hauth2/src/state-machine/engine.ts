/**
 * Migration State Machine Engine
 * 
 * Core engine that manages state transitions and executes handlers.
 * Enforces strict transition rules - no free-form agent jumping.
 */

import * as vscode from 'vscode';
import {
    MigrationState,
    MigrationContext,
    StateHandler,
    VALID_TRANSITIONS,
    StateTransitionLog,
    createMigrationContext,
} from './types';

export class MigrationStateMachine {
    private handlers: Map<MigrationState, StateHandler> = new Map();
    private context: MigrationContext;
    private readonly outputChannel: vscode.OutputChannel;
    
    /** Event emitter for state changes */
    private readonly _onStateChange = new vscode.EventEmitter<{
        from: MigrationState;
        to: MigrationState;
        context: MigrationContext;
    }>();
    public readonly onStateChange = this._onStateChange.event;

    /** Event emitter for progress updates */
    private readonly _onProgress = new vscode.EventEmitter<{
        message: string;
        progress: number;
    }>();
    public readonly onProgress = this._onProgress.event;

    /** Event emitter for migration completion */
    private readonly _onComplete = new vscode.EventEmitter<MigrationContext>();
    public readonly onComplete = this._onComplete.event;

    constructor(workspaceRoot: string) {
        this.context = createMigrationContext(workspaceRoot);
        this.outputChannel = vscode.window.createOutputChannel('Migration Harness');
    }

    /** Register a handler for a specific state */
    registerHandler(state: MigrationState, handler: StateHandler): void {
        this.handlers.set(state, handler);
    }

    /** Get current state */
    getState(): MigrationState {
        return this.context.state;
    }

    /** Get full context (read-only copy) */
    getContext(): Readonly<MigrationContext> {
        return { ...this.context };
    }

    /** Validate that a transition is allowed */
    private isValidTransition(from: MigrationState, to: MigrationState): boolean {
        const allowed = VALID_TRANSITIONS[from];
        return allowed?.includes(to) ?? false;
    }

    /** Transition to a new state */
    async transition(to: MigrationState, reason: string): Promise<void> {
        const from = this.context.state;

        if (!this.isValidTransition(from, to)) {
            const msg = `Invalid transition: ${from} → ${to}. Allowed: [${VALID_TRANSITIONS[from].join(', ')}]`;
            this.log(`❌ ${msg}`);
            throw new Error(msg);
        }

        // Log the transition
        const logEntry: StateTransitionLog = {
            from,
            to,
            timestamp: new Date(),
            reason,
        };
        this.context.transitionLog.push(logEntry);
        this.context.state = to;

        this.log(`🔄 ${from} → ${to} | ${reason}`);
        this._onStateChange.fire({ from, to, context: this.context });

        // Execute the handler for the new state
        const handler = this.handlers.get(to);
        if (handler) {
            try {
                this.context = await handler(this.context);
            } catch (error) {
                const errorMsg = error instanceof Error ? error.message : String(error);
                this.log(`❌ Handler error in ${to}: ${errorMsg}`);
                this.context.messages.push(`Error in ${to}: ${errorMsg}`);

                // If we can transition to FAILED, do so
                if (this.isValidTransition(to, MigrationState.FAILED)) {
                    await this.transition(MigrationState.FAILED, `Handler error: ${errorMsg}`);
                }
            }
        }
    }

    /** Run the entire migration pipeline */
    async run(): Promise<MigrationContext> {
        this.log('🚀 Starting migration pipeline...');
        this.context.startedAt = new Date();

        try {
            // IDLE → ANALYZE
            await this.transition(MigrationState.ANALYZE, 'Starting analysis phase');
            this._onProgress.fire({ message: 'Analyzing workspace...', progress: 10 });

            // ANALYZE → PLAN
            await this.transition(MigrationState.PLAN, 'Analysis complete, creating plan');
            this._onProgress.fire({ message: 'Creating migration plan...', progress: 20 });

            // PLAN → PATCH
            await this.transition(MigrationState.PATCH, 'Plan ready, applying patches');
            this._onProgress.fire({ message: 'Applying patches...', progress: 40 });

            // PATCH → BUILD
            await this.transition(MigrationState.BUILD, 'Patches applied, building');
            this._onProgress.fire({ message: 'Building project...', progress: 60 });

            // BUILD → VERIFY
            await this.transition(MigrationState.VERIFY, 'Build complete, verifying');
            this._onProgress.fire({ message: 'Verifying migration...', progress: 80 });

            // Check if verify succeeded or needs repair
            if (this.context.buildErrors.length === 0) {
                await this.transition(MigrationState.DONE, 'All checks passed');
                this._onProgress.fire({ message: 'Migration complete! ✅', progress: 100 });
            } else {
                // Enter repair loop
                await this.runRepairLoop();
            }
        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : String(error);
            this.log(`💥 Pipeline failed: ${errorMsg}`);
            this.context.messages.push(`Pipeline failed: ${errorMsg}`);
        }

        this.context.endedAt = new Date();
        this._onComplete.fire(this.context);
        return this.context;
    }

    /** Error-driven repair loop */
    private async runRepairLoop(): Promise<void> {
        while (
            this.context.repairIterations < this.context.maxRepairIterations &&
            this.context.buildErrors.length > 0
        ) {
            this.context.repairIterations++;
            const iteration = this.context.repairIterations;
            const maxIter = this.context.maxRepairIterations;

            this.log(`🔧 Repair loop iteration ${iteration}/${maxIter}`);
            this._onProgress.fire({
                message: `Repair loop ${iteration}/${maxIter}...`,
                progress: 80 + (iteration / maxIter) * 15,
            });

            // VERIFY → ERROR_ANALYSIS
            await this.transition(
                MigrationState.ERROR_ANALYSIS,
                `${this.context.buildErrors.length} errors found, analyzing`
            );

            // ERROR_ANALYSIS → REPAIR
            await this.transition(
                MigrationState.REPAIR,
                `Error analysis complete, applying fixes`
            );

            // REPAIR → BUILD
            await this.transition(
                MigrationState.BUILD,
                `Repair patches applied, rebuilding`
            );

            // BUILD → VERIFY
            await this.transition(
                MigrationState.VERIFY,
                `Rebuild complete, re-verifying`
            );

            // If no more errors, we're done
            if (this.context.buildErrors.length === 0) {
                await this.transition(MigrationState.DONE, 'All errors fixed after repair');
                this._onProgress.fire({ message: 'Migration complete! ✅', progress: 100 });
                return;
            }
        }

        // Exhausted retries
        if (this.context.buildErrors.length > 0) {
            this.log(`⚠️ Max repair iterations reached with ${this.context.buildErrors.length} remaining errors`);
            await this.transition(
                MigrationState.DONE,
                `Max retries reached. ${this.context.buildErrors.length} errors remain.`
            );
        }
    }

    /** Reset the state machine */
    reset(): void {
        this.context = createMigrationContext(this.context.workspaceRoot);
        this.log('🔄 State machine reset');
    }

    /** Log a message to the output channel */
    private log(message: string): void {
        const timestamp = new Date().toISOString();
        this.outputChannel.appendLine(`[${timestamp}] ${message}`);
    }

    /** Show the output channel */
    showOutput(): void {
        this.outputChannel.show();
    }

    /** Dispose resources */
    dispose(): void {
        this._onStateChange.dispose();
        this._onProgress.dispose();
        this._onComplete.dispose();
        this.outputChannel.dispose();
    }
}
