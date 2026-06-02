/**
 * ANALYZE State Handler
 * 
 * Scans the workspace to find files affected by the migration.
 * Uses patterns from the migration contract to identify files that need changes.
 */

import * as vscode from 'vscode';
import {
    MigrationContext,
    AffectedFile,
} from '../types';
import { MigrationContract } from '../../contract/types';

/**
 * Create the ANALYZE handler
 * Scans workspace for files matching migration patterns
 */
export function createAnalyzeHandler(contract: MigrationContract) {
    return async (context: MigrationContext): Promise<MigrationContext> => {
        const affectedFiles: AffectedFile[] = [];

        // Build search patterns from contract
        const searchPatterns = buildSearchPatterns(contract);

        if (searchPatterns.length === 0) {
            context.messages.push('⚠️ No search patterns found in contract. Check your migration rules.');
            return context;
        }

        // Search for files containing the patterns
        for (const pattern of searchPatterns) {
            try {
                const files = await vscode.workspace.findFiles(
                    '**/*.{ts,tsx,js,jsx}',
                    '**/node_modules/**'
                );

                for (const fileUri of files) {
                    const document = await vscode.workspace.openTextDocument(fileUri);
                    const content = document.getText();

                    // Check if file contains the pattern
                    if (content.includes(pattern)) {
                        const existing = affectedFiles.find(f => f.path === fileUri.fsPath);
                        if (existing) {
                            if (!existing.matchedPatterns.includes(pattern)) {
                                existing.matchedPatterns.push(pattern);
                            }
                        } else {
                            const relativePath = vscode.workspace.asRelativePath(fileUri);
                            affectedFiles.push({
                                path: fileUri.fsPath,
                                relativePath,
                                matchedPatterns: [pattern],
                                migrated: false,
                                attempts: 0,
                            });
                        }
                    }
                }
            } catch (error) {
                const msg = error instanceof Error ? error.message : String(error);
                context.messages.push(`⚠️ Error searching for pattern "${pattern}": ${msg}`);
            }
        }

        // Also check for forbidden imports
        for (const forbidden of contract.forbiddenImports) {
            try {
                const files = await vscode.workspace.findFiles(
                    '**/*.{ts,tsx,js,jsx}',
                    '**/node_modules/**'
                );

                for (const fileUri of files) {
                    const document = await vscode.workspace.openTextDocument(fileUri);
                    const content = document.getText();

                    if (content.includes(forbidden)) {
                        const existing = affectedFiles.find(f => f.path === fileUri.fsPath);
                        if (existing) {
                            if (!existing.matchedPatterns.includes(`[forbidden] ${forbidden}`)) {
                                existing.matchedPatterns.push(`[forbidden] ${forbidden}`);
                            }
                        } else {
                            const relativePath = vscode.workspace.asRelativePath(fileUri);
                            affectedFiles.push({
                                path: fileUri.fsPath,
                                relativePath,
                                matchedPatterns: [`[forbidden] ${forbidden}`],
                                migrated: false,
                                attempts: 0,
                            });
                        }
                    }
                }
            } catch (error) {
                const msg = error instanceof Error ? error.message : String(error);
                context.messages.push(`⚠️ Error checking forbidden import "${forbidden}": ${msg}`);
            }
        }

        context.affectedFiles = affectedFiles;
        context.messages.push(
            `📊 Analysis complete: ${affectedFiles.length} files affected.`
        );
        context.progress = 15;

        return context;
    };
}

/**
 * Build search patterns from the migration contract
 */
function buildSearchPatterns(contract: MigrationContract): string[] {
    const patterns: string[] = [];

    // Add old import patterns
    for (const forbidden of contract.forbiddenImports) {
        patterns.push(forbidden);
    }

    // Add patterns from breaking changes
    for (const change of contract.breakingChanges) {
        if (change.oldPattern && !patterns.includes(change.oldPattern)) {
            patterns.push(change.oldPattern);
        }
    }

    // Add patterns from affected patterns list
    if (contract.affectedPatterns) {
        for (const pattern of contract.affectedPatterns) {
            if (!patterns.includes(pattern)) {
                patterns.push(pattern);
            }
        }
    }

    return patterns;
}
