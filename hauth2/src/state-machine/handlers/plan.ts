/**
 * PLAN State Handler
 * 
 * Creates an ordered migration plan from the affected files.
 * Prioritizes files by dependency order and complexity.
 */

import {
    MigrationContext,
    MigrationTask,
} from '../types';

/**
 * Create the PLAN handler
 * Generates ordered migration tasks from affected files
 */
export function createPlanHandler() {
    return async (context: MigrationContext): Promise<MigrationContext> => {
        const tasks: MigrationTask[] = [];

        // Sort affected files: 
        // 1. Utility/shared files first (they're imported by others)
        // 2. Hook files next
        // 3. Component/page files last
        const sortedFiles = [...context.affectedFiles].sort((a, b) => {
            const priorityA = getFilePriority(a.relativePath);
            const priorityB = getFilePriority(b.relativePath);
            return priorityA - priorityB;
        });

        for (let i = 0; i < sortedFiles.length; i++) {
            const file = sortedFiles[i];
            tasks.push({
                id: `task-${i + 1}`,
                file,
                status: 'pending',
                retries: 0,
                maxRetries: 3,
                errors: [],
                patchesApplied: [],
            });
        }

        context.tasks = tasks;
        context.currentTaskIndex = 0;
        context.progress = 25;
        context.messages.push(
            `📋 Migration plan created: ${tasks.length} tasks in order.`
        );

        // Log the plan
        for (const task of tasks) {
            context.messages.push(
                `  ${task.id}: ${task.file.relativePath} (${task.file.matchedPatterns.length} patterns)`
            );
        }

        return context;
    };
}

/**
 * Get file priority for ordering (lower = processed first)
 * - Types/interfaces: 0
 * - Utils/helpers/lib: 1
 * - Hooks: 2
 * - Components: 3
 * - Pages/views: 4
 * - Tests: 5
 * - Everything else: 3
 */
function getFilePriority(relativePath: string): number {
    const lower = relativePath.toLowerCase();

    if (lower.includes('type') || lower.includes('interface')) {
        return 0;
    }
    if (lower.includes('util') || lower.includes('helper') || lower.includes('lib/')) {
        return 1;
    }
    if (lower.includes('hook') || lower.includes('use')) {
        return 2;
    }
    if (lower.includes('page') || lower.includes('view') || lower.includes('route')) {
        return 4;
    }
    if (lower.includes('test') || lower.includes('spec')) {
        return 5;
    }
    return 3;
}
