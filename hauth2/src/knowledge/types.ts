/**
 * Knowledge Base - Type Definitions
 * 
 * Types for storing and querying migration knowledge:
 * - Migration rules
 * - Known breaking changes
 * - Build failure patterns
 * - Successful fixes
 */

/** A migration rule from the knowledge base */
export interface MigrationRule {
    /** Rule ID */
    id: string;
    /** Library name */
    library: string;
    /** Version this rule applies to */
    version: string;
    /** The old API/pattern */
    oldPattern: string;
    /** The new API/pattern */
    newPattern: string;
    /** Description */
    description: string;
    /** Confidence score (0-1) */
    confidence: number;
    /** Source of this rule (official docs, community, learned) */
    source: 'official' | 'community' | 'learned';
}

/** A recorded build failure pattern */
export interface BuildFailureRecord {
    /** Unique ID */
    id: string;
    /** Error code */
    errorCode: string;
    /** Error message pattern */
    messagePattern: string;
    /** Library and version context */
    library: string;
    version: string;
    /** Number of times this failure was seen */
    occurrences: number;
    /** Whether a fix has been found */
    fixFound: boolean;
    /** The fix that resolved this (if any) */
    fix?: string;
}

/** A recorded successful fix */
export interface SuccessfulFix {
    /** Unique ID */
    id: string;
    /** The error that was fixed */
    errorCode: string;
    errorMessage: string;
    /** The fix that was applied */
    fixDescription: string;
    /** Before/after code snippets */
    before: string;
    after: string;
    /** Library context */
    library: string;
    version: string;
    /** When this fix was recorded */
    timestamp: Date;
}

/** Summary of migration progress for context compression */
export interface MigrationMemory {
    /** Repository framework */
    framework: string;
    /** Package manager */
    packageManager: string;
    /** Current migration */
    migration: string;
    /** Affected API patterns */
    affectedPatterns: string[];
    /** Progress tracking */
    progress: {
        completed: string[];
        pending: string[];
        failed: string[];
    };
    /** Known fixes that worked */
    knownFixes: SuccessfulFix[];
}
