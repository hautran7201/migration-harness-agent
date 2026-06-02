/**
 * Knowledge Base - Store
 * 
 * In-memory store for migration knowledge.
 * Stores migration rules, build failures, and successful fixes.
 * Can be upgraded to SQLite/DuckDB in the future.
 */

import {
    MigrationRule,
    BuildFailureRecord,
    SuccessfulFix,
    MigrationMemory,
} from './types';

export class KnowledgeStore {
    private rules: Map<string, MigrationRule> = new Map();
    private failures: Map<string, BuildFailureRecord> = new Map();
    private fixes: Map<string, SuccessfulFix> = new Map();

    // ─── Migration Rules ─────────────────────────────────────────────

    addRule(rule: MigrationRule): void {
        this.rules.set(rule.id, rule);
    }

    getRule(id: string): MigrationRule | undefined {
        return this.rules.get(id);
    }

    getRulesByLibrary(library: string, version?: string): MigrationRule[] {
        return Array.from(this.rules.values()).filter(r => {
            if (r.library !== library) { return false; }
            if (version && r.version !== version) { return false; }
            return true;
        });
    }

    getAllRules(): MigrationRule[] {
        return Array.from(this.rules.values());
    }

    // ─── Build Failures ──────────────────────────────────────────────

    recordFailure(failure: BuildFailureRecord): void {
        const existing = this.failures.get(failure.id);
        if (existing) {
            existing.occurrences += 1;
            if (failure.fixFound && failure.fix) {
                existing.fixFound = true;
                existing.fix = failure.fix;
            }
        } else {
            this.failures.set(failure.id, { ...failure });
        }
    }

    getFailuresByErrorCode(errorCode: string): BuildFailureRecord[] {
        return Array.from(this.failures.values()).filter(f => f.errorCode === errorCode);
    }

    getKnownFixes(): BuildFailureRecord[] {
        return Array.from(this.failures.values()).filter(f => f.fixFound);
    }

    // ─── Successful Fixes ────────────────────────────────────────────

    recordFix(fix: SuccessfulFix): void {
        this.fixes.set(fix.id, fix);
    }

    getFixesForError(errorCode: string): SuccessfulFix[] {
        return Array.from(this.fixes.values()).filter(f => f.errorCode === errorCode);
    }

    getFixesByLibrary(library: string): SuccessfulFix[] {
        return Array.from(this.fixes.values()).filter(f => f.library === library);
    }

    // ─── Migration Memory ────────────────────────────────────────────

    /**
     * Generate a migration memory summary for context compression
     */
    generateMemory(
        library: string,
        version: string,
        framework: string,
        packageManager: string,
        completedFiles: string[],
        pendingFiles: string[],
        failedFiles: string[],
    ): MigrationMemory {
        const rules = this.getRulesByLibrary(library, version);
        const fixes = this.getFixesByLibrary(library);

        return {
            framework,
            packageManager,
            migration: `${library}@${version}`,
            affectedPatterns: rules.map(r => r.oldPattern),
            progress: {
                completed: completedFiles,
                pending: pendingFiles,
                failed: failedFiles,
            },
            knownFixes: fixes,
        };
    }

    // ─── Persistence ─────────────────────────────────────────────────

    /**
     * Export all knowledge as JSON (for persistence)
     */
    exportToJson(): string {
        return JSON.stringify({
            rules: Array.from(this.rules.values()),
            failures: Array.from(this.failures.values()),
            fixes: Array.from(this.fixes.values()),
        }, null, 2);
    }

    /**
     * Import knowledge from JSON
     */
    importFromJson(json: string): void {
        const data = JSON.parse(json);
        
        if (Array.isArray(data.rules)) {
            for (const rule of data.rules) {
                this.addRule(rule);
            }
        }
        
        if (Array.isArray(data.failures)) {
            for (const failure of data.failures) {
                this.recordFailure(failure);
            }
        }
        
        if (Array.isArray(data.fixes)) {
            for (const fix of data.fixes) {
                this.recordFix(fix);
            }
        }
    }

    /**
     * Clear all stored knowledge
     */
    clear(): void {
        this.rules.clear();
        this.failures.clear();
        this.fixes.clear();
    }

    /**
     * Get statistics about stored knowledge
     */
    getStats(): { rules: number; failures: number; fixes: number } {
        return {
            rules: this.rules.size,
            failures: this.failures.size,
            fixes: this.fixes.size,
        };
    }
}
