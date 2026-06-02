/**
 * Migration Contract - Loader
 * 
 * Loads migration contracts from YAML or JSON files.
 * Validates the contract schema and merges with defaults.
 */

import * as vscode from 'vscode';
import {
    MigrationContract,
    BreakingChange,
    SuccessCriteria,
    MigrationConstraint,
    createEmptyContract,
} from './types';

export class ContractLoader {

    /**
     * Load a contract from a file (JSON or YAML-like format)
     * For simplicity, we use JSON format. YAML support can be added with a parser.
     */
    async loadFromFile(filePath: string): Promise<MigrationContract> {
        const fileUri = vscode.Uri.file(filePath);
        const content = await vscode.workspace.fs.readFile(fileUri);
        const text = Buffer.from(content).toString('utf-8');

        let raw: Record<string, unknown>;

        if (filePath.endsWith('.json')) {
            raw = JSON.parse(text);
        } else if (filePath.endsWith('.yaml') || filePath.endsWith('.yml')) {
            // Simple YAML parser for our specific schema
            raw = this.parseSimpleYaml(text);
        } else {
            throw new Error(`Unsupported contract file format: ${filePath}. Use .json or .yaml`);
        }

        return this.parseContract(raw);
    }

    /**
     * Load a contract from a raw object (e.g., from chat input)
     */
    loadFromObject(raw: Record<string, unknown>): MigrationContract {
        return this.parseContract(raw);
    }

    /**
     * Parse and validate a raw object into a MigrationContract
     */
    private parseContract(raw: Record<string, unknown>): MigrationContract {
        const contract = createEmptyContract();

        // Required fields
        contract.name = this.getString(raw, 'name', 'migration');
        contract.library = this.getString(raw, 'library', '');
        contract.fromVersion = this.getString(raw, 'from_version') ||
                               this.getString(raw, 'fromVersion') ||
                               this.getString(raw, 'from', '');
        contract.toVersion = this.getString(raw, 'to_version') ||
                             this.getString(raw, 'toVersion') ||
                             this.getString(raw, 'to', '');

        // Import rules
        contract.allowedImports = this.getStringArray(raw, 'allowed_imports') ||
                                  this.getStringArray(raw, 'allowedImports') || [];
        contract.forbiddenImports = this.getStringArray(raw, 'forbidden_imports') ||
                                    this.getStringArray(raw, 'forbiddenImports') || [];

        // Allowed packages with versions
        const pkgs = raw['allowed_packages'] || raw['allowedPackages'];
        if (pkgs && typeof pkgs === 'object') {
            contract.allowedPackages = pkgs as Record<string, string>;
        }

        // Breaking changes
        const changes = raw['breaking_changes'] || raw['breakingChanges'];
        if (Array.isArray(changes)) {
            contract.breakingChanges = changes.map((c: Record<string, unknown>) => this.parseBreakingChange(c));
        }

        // Affected patterns
        contract.affectedPatterns = this.getStringArray(raw, 'affected_patterns') ||
                                    this.getStringArray(raw, 'affectedPatterns');

        // Success criteria
        const criteria = raw['success_criteria'] || raw['successCriteria'];
        if (Array.isArray(criteria)) {
            contract.successCriteria = criteria.map((c: Record<string, unknown>) => this.parseSuccessCriteria(c));
        } else {
            // Default success criteria
            contract.successCriteria = [
                { name: 'build', type: 'build', required: true },
                { name: 'no_forbidden_imports', type: 'import_check', required: true },
            ];
        }

        // Constraints
        const constraints = raw['constraints'];
        if (Array.isArray(constraints)) {
            contract.constraints = constraints.map((c: unknown) => this.parseConstraint(c));
        }

        // Build/test commands
        contract.buildCommand = this.getString(raw, 'build_command') ||
                                this.getString(raw, 'buildCommand');
        contract.testCommand = this.getString(raw, 'test_command') ||
                               this.getString(raw, 'testCommand');

        // Validate
        this.validate(contract);

        return contract;
    }

    private parseBreakingChange(raw: Record<string, unknown>): BreakingChange {
        return {
            oldPattern: String(raw['old'] || raw['oldPattern'] || ''),
            newPattern: String(raw['new'] || raw['newPattern'] || ''),
            description: raw['description'] ? String(raw['description']) : undefined,
        };
    }

    private parseSuccessCriteria(raw: Record<string, unknown>): SuccessCriteria {
        return {
            name: String(raw['name'] || ''),
            type: (raw['type'] as SuccessCriteria['type']) || 'build',
            command: raw['command'] ? String(raw['command']) : undefined,
            required: raw['required'] !== false,
        };
    }

    private parseConstraint(raw: unknown): MigrationConstraint {
        if (typeof raw === 'string') {
            return { rule: raw, type: 'required' };
        }
        const obj = raw as Record<string, unknown>;
        return {
            rule: String(obj['rule'] || ''),
            type: (obj['type'] as MigrationConstraint['type']) || 'required',
        };
    }

    /**
     * Validate the contract has minimum required fields
     */
    private validate(contract: MigrationContract): void {
        const errors: string[] = [];

        if (!contract.library) {
            errors.push('Contract must specify a "library" name.');
        }
        if (!contract.toVersion) {
            errors.push('Contract must specify a target version ("to" or "toVersion").');
        }

        if (errors.length > 0) {
            throw new Error(`Invalid migration contract:\n${errors.join('\n')}`);
        }
    }

    /**
     * Simple YAML parser for our specific flat schema
     * Handles basic key-value pairs and simple lists
     */
    private parseSimpleYaml(text: string): Record<string, unknown> {
        const result: Record<string, unknown> = {};
        const lines = text.split('\n');
        let currentKey = '';
        let currentList: unknown[] | null = null;
        let currentObject: Record<string, unknown> | null = null;

        for (const rawLine of lines) {
            const line = rawLine.trimEnd();

            // Skip comments and empty lines
            if (line.trim().startsWith('#') || line.trim() === '') {
                continue;
            }

            // Check for list item
            if (line.match(/^\s+-\s+/)) {
                const value = line.replace(/^\s+-\s+/, '').trim();

                if (value.includes(':')) {
                    // Object in list
                    const [k, v] = value.split(':').map(s => s.trim());
                    if (!currentObject) {
                        currentObject = {};
                    }
                    currentObject[k] = this.parseValue(v);
                } else {
                    // Push previous object if exists
                    if (currentObject && currentList) {
                        currentList.push(currentObject);
                        currentObject = null;
                    }

                    if (currentList) {
                        currentList.push(this.parseValue(value));
                    }
                }
                continue;
            }

            // Finish previous object in list
            if (currentObject && currentList) {
                currentList.push(currentObject);
                currentObject = null;
            }

            // Finish previous list
            if (currentList && currentKey) {
                result[currentKey] = currentList;
                currentList = null;
            }

            // Key-value pair
            const match = line.match(/^(\w[\w_]*)\s*:\s*(.*)/);
            if (match) {
                const [, key, value] = match;
                currentKey = key;

                if (value.trim() === '') {
                    // Start of a list or object
                    currentList = [];
                } else {
                    result[key] = this.parseValue(value.trim());
                }
            }
        }

        // Finish any pending list/object
        if (currentObject && currentList) {
            currentList.push(currentObject);
        }
        if (currentList && currentKey) {
            result[currentKey] = currentList;
        }

        return result;
    }

    private parseValue(value: string): unknown {
        // Remove quotes
        if ((value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))) {
            return value.slice(1, -1);
        }
        // Booleans
        if (value === 'true') { return true; }
        if (value === 'false') { return false; }
        // Numbers
        if (/^\d+(\.\d+)?$/.test(value)) {
            return parseFloat(value);
        }
        return value;
    }

    // Helper methods
    private getString(obj: Record<string, unknown>, key: string, defaultValue: string = ''): string {
        const val = obj[key];
        return val !== undefined ? String(val) : defaultValue;
    }

    private getStringArray(obj: Record<string, unknown>, key: string): string[] | undefined {
        const val = obj[key];
        if (Array.isArray(val)) {
            return val.map(v => String(v));
        }
        return undefined;
    }
}
