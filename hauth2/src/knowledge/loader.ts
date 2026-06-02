/**
 * Knowledge Base - Loader
 * 
 * Loads migration rules from YAML files in the `migration/` directory
 * and populates the KnowledgeStore.
 */

import * as vscode from 'vscode';
import * as path from 'path';
import { KnowledgeStore } from './store';
import { MigrationRule } from './types';
import { ContractLoader } from '../contract/loader';

export class KnowledgeLoader {
    private readonly contractLoader: ContractLoader;

    constructor(private readonly store: KnowledgeStore) {
        this.contractLoader = new ContractLoader();
    }

    /**
     * Scan migration directories and load rules
     */
    async loadAllRules(workspaceRoot: string): Promise<void> {
        const migrationDir = path.join(workspaceRoot, 'migration');
        const migrationUri = vscode.Uri.file(migrationDir);

        try {
            // Check if migration directory exists
            await vscode.workspace.fs.stat(migrationUri);
        } catch {
            // If it doesn't exist, create it
            try {
                await vscode.workspace.fs.createDirectory(migrationUri);
            } catch (err) {
                console.error(`Failed to create migration directory: ${err}`);
                return;
            }
        }

        try {
            const files = await vscode.workspace.fs.readDirectory(migrationUri);
            
            for (const [name, type] of files) {
                if (type === vscode.FileType.File && (name.endsWith('.yaml') || name.endsWith('.yml') || name.endsWith('.json'))) {
                    const filePath = path.join(migrationDir, name);
                    await this.loadRulesFromFile(filePath);
                }
            }
        } catch (error) {
            console.error(`Failed to load knowledge rules: ${error}`);
        }
    }

    /**
     * Load rules from a specific contract file and add them to the store
     */
    private async loadRulesFromFile(filePath: string): Promise<void> {
        try {
            const contract = await this.contractLoader.loadFromFile(filePath);
            const library = contract.library;
            const targetVersion = contract.toVersion;

            // Load from breaking changes
            if (contract.breakingChanges && contract.breakingChanges.length > 0) {
                for (let i = 0; i < contract.breakingChanges.length; i++) {
                    const change = contract.breakingChanges[i];
                    const rule: MigrationRule = {
                        id: `${library}-${targetVersion}-bc-${i + 1}`,
                        library,
                        version: targetVersion,
                        oldPattern: change.oldPattern,
                        newPattern: change.newPattern,
                        description: change.description || `Migrate ${change.oldPattern} to ${change.newPattern}`,
                        confidence: 1.0,
                        source: 'official',
                    };
                    this.store.addRule(rule);
                }
            }

            // Load from affected patterns if they aren't covered
            if (contract.affectedPatterns) {
                for (let i = 0; i < contract.affectedPatterns.length; i++) {
                    const pattern = contract.affectedPatterns[i];
                    const existingRules = this.store.getRulesByLibrary(library, targetVersion);
                    const alreadyExists = existingRules.some(r => r.oldPattern === pattern);

                    if (!alreadyExists) {
                        const rule: MigrationRule = {
                            id: `${library}-${targetVersion}-ap-${i + 1}`,
                            library,
                            version: targetVersion,
                            oldPattern: pattern,
                            newPattern: '', // Needs agent resolution or specific mapping
                            description: `Analyze and migrate pattern: ${pattern}`,
                            confidence: 0.5,
                            source: 'community',
                        };
                        this.store.addRule(rule);
                    }
                }
            }
        } catch (error) {
            console.error(`Error loading rules from ${filePath}: ${error}`);
        }
    }
}
