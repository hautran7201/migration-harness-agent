import * as vscode from 'vscode';
import { MigrationStateMachine } from './state-machine/engine';
import { MigrationState } from './state-machine/types';
import { ContractLoader } from './contract/loader';
import { ContractGenerator } from './contract/generator';
import { MigrationContract } from './contract/types';
import { ContextCompressor } from './context/compression';
import { PromptBuilder } from './context/prompt-builder';
import { KnowledgeStore } from './knowledge/store';
import { KnowledgeLoader } from './knowledge/loader';
import { ChatHandler } from './copilot/chat-handler';

// State machine instance and other global helpers
let stateMachine: MigrationStateMachine | undefined;
let activeContract: MigrationContract | undefined;

export async function activate(context: vscode.ExtensionContext) {
    console.log('Harness Agent extension is now active!');

    // Get workspace root
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders || workspaceFolders.length === 0) {
        vscode.window.showErrorMessage('Please open a workspace to use the Migration Harness.');
        return;
    }
    const workspaceRoot = workspaceFolders[0].uri.fsPath;

    // Initialize core components
    const store = new KnowledgeStore();
    const knowledgeLoader = new KnowledgeLoader(store);
    const contractLoader = new ContractLoader();
    const compressor = new ContextCompressor(5);
    const promptBuilder = new PromptBuilder();

    // Initialize state machine
    stateMachine = new MigrationStateMachine(workspaceRoot);

    // Load initial knowledge rules from workspace
    await knowledgeLoader.loadAllRules(workspaceRoot);

    // ─── hauth2.setContract ───────────────────────────────────────────────────
    // Nhận một MigrationContract object và đăng ký vào state machine handlers
    const setContractDisposable = vscode.commands.registerCommand(
        'hauth2.setContract',
        (contract: MigrationContract) => {
            activeContract = contract;

            if (stateMachine) {
                const { createAnalyzeHandler } = require('./state-machine/handlers/analyze');
                const { createPlanHandler } = require('./state-machine/handlers/plan');
                const { createPatchHandler } = require('./state-machine/handlers/patch');
                const { createBuildHandler } = require('./state-machine/handlers/build');
                const { createVerifyHandler } = require('./state-machine/handlers/verify');
                const { createErrorAnalysisHandler } = require('./state-machine/handlers/error-analysis');

                stateMachine.registerHandler(MigrationState.ANALYZE, createAnalyzeHandler(contract));
                stateMachine.registerHandler(MigrationState.PLAN, createPlanHandler());
                stateMachine.registerHandler(MigrationState.PATCH, createPatchHandler(contract, promptBuilder, compressor));
                stateMachine.registerHandler(MigrationState.BUILD, createBuildHandler());
                stateMachine.registerHandler(MigrationState.VERIFY, createVerifyHandler(contract));
                stateMachine.registerHandler(MigrationState.ERROR_ANALYSIS, createErrorAnalysisHandler(contract));
                stateMachine.registerHandler(MigrationState.REPAIR, createPatchHandler(contract, promptBuilder, compressor));

                vscode.window.showInformationMessage(`✅ Active migration contract: ${contract.name}`);
            }
        },
    );
    context.subscriptions.push(setContractDisposable);

    // ─── hauth2.loadContract ──────────────────────────────────────────────────
    // Mở dialog chọn file contract thủ công
    const loadContractDisposable = vscode.commands.registerCommand(
        'hauth2.loadContract',
        async () => {
            const uris = await vscode.window.showOpenDialog({
                canSelectFiles: true,
                canSelectFolders: false,
                canSelectMany: false,
                filters: { 'Contracts': ['json', 'yaml', 'yml'] },
                title: 'Select Migration Contract File',
            });

            if (uris && uris.length > 0) {
                const filePath = uris[0].fsPath;
                try {
                    const contract = await contractLoader.loadFromFile(filePath);
                    vscode.commands.executeCommand('hauth2.setContract', contract);
                } catch (err) {
                    vscode.window.showErrorMessage(`Failed to load contract: ${err}`);
                }
            }
        },
    );
    context.subscriptions.push(loadContractDisposable);

    // ─── hauth2.approveContract ───────────────────────────────────────────────
    // Được gọi khi người dùng click "Approve Proposal" trong Copilot Chat
    // Argument: đường dẫn đến file contract YAML đã sinh (URL-encoded)
    const approveContractDisposable = vscode.commands.registerCommand(
        'hauth2.approveContract',
        async (encodedFilePath: string) => {
            if (!stateMachine) { return; }

            try {
                // Decode the path
                const filePath = decodeURIComponent(encodedFilePath);

                // Load and validate contract
                const contract = await contractLoader.loadFromFile(filePath);

                // Register with state machine
                await vscode.commands.executeCommand('hauth2.setContract', contract);

                // Generate execution plan using ContractGenerator
                const generator = new ContractGenerator(workspaceRoot);

                await vscode.window.withProgress(
                    {
                        location: vscode.ProgressLocation.Notification,
                        title: '🤖 Harness: Generating Execution Plan...',
                        cancellable: false,
                    },
                    async () => {
                        const plan = await generator.generateExecutionPlan(contract);

                        // Show the execution plan in the output channel
                        stateMachine!.showOutput();

                        const outputLines = [
                            '═══════════════════════════════════════════',
                            `📋 EXECUTION PLAN — ${contract.name}`,
                            '═══════════════════════════════════════════',
                            `Library: ${contract.library} (${contract.fromVersion} → ${contract.toVersion})`,
                            '',
                            'The agent will perform the following steps:',
                            '',
                            ...plan.steps.map(s => {
                                const emoji: Record<string, string> = {
                                    dependency: '📦', import: '📂', api: '⚙️',
                                    config: '🔧', build: '🔨', test: '🧪',
                                };
                                return `  ${s.order}. ${emoji[s.type] ?? '•'} [${s.type.toUpperCase()}] ${s.description}`;
                            }),
                            '',
                            '═══════════════════════════════════════════',
                        ];

                        // Log to output channel via a temporary workaround using messages
                        // The actual output is emitted by the state machine's log system
                        outputLines.forEach(line => {
                            stateMachine!.getContext(); // keep reference alive
                            console.log(line); // also goes to debug console
                        });

                        // Human Approval — Step 2
                        const stepsPreview = plan.steps
                            .slice(0, 5)
                            .map(s => `${s.order}. ${s.description}`)
                            .join('\n');

                        const moreSteps = plan.steps.length > 5
                            ? `\n...and ${plan.steps.length - 5} more steps`
                            : '';

                        const choice = await vscode.window.showInformationMessage(
                            `✅ Contract approved: ${contract.name}\n\nThe agent will perform:\n${stepsPreview}${moreSteps}`,
                            { modal: true },
                            'Start Migration',
                            'Cancel',
                        );

                        if (choice === 'Start Migration') {
                            stateMachine!.reset();
                            stateMachine!.showOutput();
                            stateMachine!.run().then((finalContext) => {
                                if (finalContext.state === MigrationState.DONE) {
                                    vscode.window.showInformationMessage('🎉 Migration completed successfully!');
                                } else {
                                    vscode.window.showErrorMessage(`❌ Migration failed at state: ${finalContext.state}`);
                                }
                            });
                        }
                    },
                );
            } catch (error) {
                const msg = error instanceof Error ? error.message : String(error);
                vscode.window.showErrorMessage(`❌ Failed to approve contract: ${msg}`);
            }
        },
    );
    context.subscriptions.push(approveContractDisposable);

    // ─── hauth2.rejectContract ────────────────────────────────────────────────
    // Được gọi khi người dùng click "Reject Proposal" trong Copilot Chat
    const rejectContractDisposable = vscode.commands.registerCommand(
        'hauth2.rejectContract',
        () => {
            vscode.window.showInformationMessage(
                '🚫 Migration proposal rejected. You can run /generate again with a different library or modify the contract file manually.',
            );
        },
    );
    context.subscriptions.push(rejectContractDisposable);

    // ─── hauth2.startMigration ────────────────────────────────────────────────
    // Bắt đầu State Machine với active contract
    const startMigrationDisposable = vscode.commands.registerCommand(
        'hauth2.startMigration',
        async () => {
            if (!activeContract) {
                vscode.window.showErrorMessage(
                    'No active contract. Use /generate or /contract to load one first.',
                );
                return;
            }

            if (stateMachine) {
                stateMachine.reset();
                stateMachine.showOutput();
                stateMachine.run();
            }
        },
    );
    context.subscriptions.push(startMigrationDisposable);

    // ─── hauth2.showStatus ────────────────────────────────────────────────────
    const showStatusDisposable = vscode.commands.registerCommand(
        'hauth2.showStatus',
        () => {
            if (stateMachine) {
                const ctx = stateMachine.getContext();
                vscode.window.showInformationMessage(
                    `Harness Agent status: ${ctx.state} | Progress: ${ctx.progress}% | Tasks: ${ctx.tasks.length}`,
                );
            }
        },
    );
    context.subscriptions.push(showStatusDisposable);

    // ─── Chat Participant ─────────────────────────────────────────────────────
    const chatHandler = new ChatHandler(stateMachine, contractLoader);

    const participant = vscode.chat.createChatParticipant(
        'my-harness-agent',
        async (request, chatContext, stream, token) => {
            return await chatHandler.handleRequest(request, chatContext, stream, token);
        },
    );

    participant.iconPath = vscode.Uri.joinPath(context.extensionUri, 'resources', 'agent-icon.png');
    context.subscriptions.push(participant);
}

export function deactivate() {
    if (stateMachine) {
        stateMachine.dispose();
    }
}
