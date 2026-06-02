/**
 * Migration Contract - Type Definitions
 * 
 * The contract is the single source of truth for the migration.
 * Copilot must not infer versions or rules - they come from here.
 */

/** A breaking change in the target library */
export interface BreakingChange {
    /** The old API/pattern */
    oldPattern: string;
    /** The new API/pattern */
    newPattern: string;
    /** Description of the change */
    description?: string;
    /** Example of the transformation */
    example?: {
        before: string;
        after: string;
    };
}

/** Success criteria that must all pass for migration to be considered done */
export interface SuccessCriteria {
    /** Unique name for this criterion */
    name: string;
    /** Type of check */
    type: 'build' | 'lint' | 'test' | 'import_check' | 'custom';
    /** Command to run (for build/lint/test types) */
    command?: string;
    /** Whether this criterion is required (blocks DONE state) or advisory */
    required: boolean;
}

/** Constraint on what the migration agent can and cannot do */
export interface MigrationConstraint {
    /** Rule description */
    rule: string;
    /** Type of constraint */
    type: 'forbidden' | 'required' | 'advisory';
}

/** The full Migration Contract */
export interface MigrationContract {
    /** Human-readable migration name */
    name: string;
    /** Library being migrated */
    library: string;
    /** Source version */
    fromVersion: string;
    /** Target version */
    toVersion: string;

    /** Packages that are allowed after migration */
    allowedImports: string[];
    /** Packages that must NOT exist after migration */
    forbiddenImports: string[];
    /** Allowed packages with exact versions */
    allowedPackages: Record<string, string>;

    /** List of breaking changes / API renames */
    breakingChanges: BreakingChange[];

    /** Patterns to search for in the codebase */
    affectedPatterns?: string[];

    /** Success criteria */
    successCriteria: SuccessCriteria[];

    /** Constraints for the migration agent */
    constraints: MigrationConstraint[];

    /** Build command to use */
    buildCommand?: string;
    /** Test command to use */
    testCommand?: string;

    /** Custom metadata */
    metadata?: Record<string, unknown>;
}

/** Default empty contract */
export function createEmptyContract(): MigrationContract {
    return {
        name: '',
        library: '',
        fromVersion: '',
        toVersion: '',
        allowedImports: [],
        forbiddenImports: [],
        allowedPackages: {},
        breakingChanges: [],
        successCriteria: [],
        constraints: [],
    };
}
