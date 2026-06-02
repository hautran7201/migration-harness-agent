/**
 * Migration State Machine - Core Types
 * 
 * Defines the fixed states and transitions for the migration workflow.
 * The state machine follows a strict path: ANALYZE → PLAN → PATCH → BUILD → VERIFY → DONE
 * With error recovery: VERIFY → ERROR_ANALYSIS → PATCH (retry loop)
 */

/** All possible states in the migration workflow */
export enum MigrationState {
    IDLE = 'IDLE',
    ANALYZE = 'ANALYZE',
    PLAN = 'PLAN',
    PATCH = 'PATCH',
    BUILD = 'BUILD',
    VERIFY = 'VERIFY',
    ERROR_ANALYSIS = 'ERROR_ANALYSIS',
    REPAIR = 'REPAIR',
    DONE = 'DONE',
    FAILED = 'FAILED',
}

/** Represents a file that needs migration */
export interface AffectedFile {
    /** Absolute path to the file */
    path: string;
    /** Relative path from workspace root */
    relativePath: string;
    /** Patterns found in this file (e.g., useQuery, useMutation) */
    matchedPatterns: string[];
    /** Whether the file has been migrated */
    migrated: boolean;
    /** Number of migration attempts */
    attempts: number;
}

/** Structured representation of a build/compile error */
export interface BuildError {
    /** File where the error occurred */
    file: string;
    /** Line number */
    line: number;
    /** Column number */
    column: number;
    /** Error code (e.g., TS2339) */
    code: string;
    /** Error message */
    message: string;
    /** Severity: error, warning, info */
    severity: 'error' | 'warning' | 'info';
}

/** A single migration task for one file */
export interface MigrationTask {
    /** Unique task ID */
    id: string;
    /** Target file */
    file: AffectedFile;
    /** Current status */
    status: 'pending' | 'in_progress' | 'completed' | 'failed';
    /** Number of retry attempts */
    retries: number;
    /** Max allowed retries */
    maxRetries: number;
    /** Build errors specific to this file */
    errors: BuildError[];
    /** Patches applied */
    patchesApplied: string[];
}

/** The full context carried through the state machine */
export interface MigrationContext {
    /** Current state */
    state: MigrationState;
    /** Workspace root path */
    workspaceRoot: string;
    /** All affected files discovered during ANALYZE */
    affectedFiles: AffectedFile[];
    /** Ordered list of migration tasks from PLAN */
    tasks: MigrationTask[];
    /** Current task index being processed */
    currentTaskIndex: number;
    /** Build errors from the latest BUILD phase */
    buildErrors: BuildError[];
    /** Total number of repair loop iterations */
    repairIterations: number;
    /** Maximum allowed repair iterations */
    maxRepairIterations: number;
    /** Timestamp when migration started */
    startedAt: Date;
    /** Timestamp when migration ended */
    endedAt?: Date;
    /** Log of state transitions for debugging */
    transitionLog: StateTransitionLog[];
    /** Overall migration progress (0-100) */
    progress: number;
    /** Summary messages for the user */
    messages: string[];
}

/** A log entry for state transitions */
export interface StateTransitionLog {
    from: MigrationState;
    to: MigrationState;
    timestamp: Date;
    reason: string;
}

/** Handler function type for each state */
export type StateHandler = (context: MigrationContext) => Promise<MigrationContext>;

/** Valid state transitions map */
export const VALID_TRANSITIONS: Record<MigrationState, MigrationState[]> = {
    [MigrationState.IDLE]: [MigrationState.ANALYZE],
    [MigrationState.ANALYZE]: [MigrationState.PLAN, MigrationState.FAILED],
    [MigrationState.PLAN]: [MigrationState.PATCH, MigrationState.FAILED],
    [MigrationState.PATCH]: [MigrationState.BUILD, MigrationState.FAILED],
    [MigrationState.BUILD]: [MigrationState.VERIFY, MigrationState.FAILED],
    [MigrationState.VERIFY]: [MigrationState.DONE, MigrationState.ERROR_ANALYSIS],
    [MigrationState.ERROR_ANALYSIS]: [MigrationState.REPAIR, MigrationState.FAILED],
    [MigrationState.REPAIR]: [MigrationState.BUILD, MigrationState.FAILED],
    [MigrationState.DONE]: [],
    [MigrationState.FAILED]: [],
};

/** Create a fresh MigrationContext */
export function createMigrationContext(workspaceRoot: string): MigrationContext {
    return {
        state: MigrationState.IDLE,
        workspaceRoot,
        affectedFiles: [],
        tasks: [],
        currentTaskIndex: 0,
        buildErrors: [],
        repairIterations: 0,
        maxRepairIterations: 5,
        startedAt: new Date(),
        transitionLog: [],
        progress: 0,
        messages: [],
    };
}
