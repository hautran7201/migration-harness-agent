/**
 * ERROR_ANALYSIS State Handler
 * 
 * Parses build errors into structured data.
 * Maps errors back to specific files and migration tasks.
 * Creates minimal context for the repair phase.
 */

import {
    MigrationContext,
} from '../types';
import { MigrationContract } from '../../contract/types';

/**
 * Create the ERROR_ANALYSIS handler
 * Analyzes errors and maps them to tasks for repair
 */
export function createErrorAnalysisHandler(contract: MigrationContract) {
    return async (context: MigrationContext): Promise<MigrationContext> => {
        context.messages.push(
            `🔬 Analyzing ${context.buildErrors.length} error(s)...`
        );

        // Group errors by file
        const errorsByFile = new Map<string, typeof context.buildErrors>();
        for (const error of context.buildErrors) {
            const existing = errorsByFile.get(error.file) || [];
            existing.push(error);
            errorsByFile.set(error.file, existing);
        }

        context.messages.push(
            `  📁 Errors span ${errorsByFile.size} file(s).`
        );

        // Map errors back to migration tasks
        for (const task of context.tasks) {
            const fileErrors = errorsByFile.get(task.file.relativePath) ||
                               errorsByFile.get(task.file.path) || [];
            
            if (fileErrors.length > 0) {
                task.errors = fileErrors;
                task.status = 'pending'; // Reset to pending for repair
                context.messages.push(
                    `  🔧 ${task.file.relativePath}: ${fileErrors.length} error(s) to fix`
                );
            }
        }

        // Check for errors in files not in our task list (new files affected by migration)
        for (const [file, errors] of errorsByFile) {
            const hasTask = context.tasks.some(
                t => t.file.relativePath === file || t.file.path === file
            );
            if (!hasTask) {
                context.messages.push(
                    `  ⚠️ Errors in non-tracked file: ${file} (${errors.length} error(s))`
                );
            }
        }

        // Identify patterns in errors (helps with targeted fixes)
        const errorPatterns = analyzeErrorPatterns(context.buildErrors);
        if (errorPatterns.length > 0) {
            context.messages.push('  📊 Error patterns detected:');
            for (const pattern of errorPatterns) {
                context.messages.push(`    - ${pattern}`);
            }
        }

        return context;
    };
}

/**
 * Identify common patterns in build errors
 * Helps create more targeted repair prompts
 */
function analyzeErrorPatterns(
    errors: MigrationContext['buildErrors']
): string[] {
    const patterns: string[] = [];
    const codeCounts = new Map<string, number>();

    for (const error of errors) {
        const count = codeCounts.get(error.code) || 0;
        codeCounts.set(error.code, count + 1);
    }

    for (const [code, count] of codeCounts) {
        if (count > 1) {
            patterns.push(`${code}: ${count} occurrences`);
        }
    }

    // Check for common migration-related patterns
    const deprecatedProps = errors.filter(e =>
        e.message.includes('does not exist') ||
        e.message.includes('deprecated') ||
        e.message.includes('has been removed')
    );
    if (deprecatedProps.length > 0) {
        patterns.push(`Deprecated/removed API usage: ${deprecatedProps.length} instances`);
    }

    const importErrors = errors.filter(e =>
        e.message.includes('Cannot find module') ||
        e.message.includes('has no exported member')
    );
    if (importErrors.length > 0) {
        patterns.push(`Import/export issues: ${importErrors.length} instances`);
    }

    return patterns;
}
