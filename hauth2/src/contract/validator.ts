/**
 * Migration Contract - Validator
 * 
 * Validates source code against the migration contract.
 * Checks for forbidden imports, missing required patterns, etc.
 */

import { BuildError } from '../state-machine/types';
import { MigrationContract } from './types';

export class ContractValidator {
    constructor(private readonly contract: MigrationContract) {}

    /**
     * Validate file content against the contract
     * Returns a list of violations as BuildErrors
     */
    validateFileContent(content: string, filePath: string): BuildError[] {
        const violations: BuildError[] = [];

        // Check for forbidden imports
        for (const forbidden of this.contract.forbiddenImports) {
            const importPatterns = [
                `from '${forbidden}'`,
                `from "${forbidden}"`,
                `require('${forbidden}')`,
                `require("${forbidden}")`,
                `import '${forbidden}'`,
                `import "${forbidden}"`,
            ];

            for (const pattern of importPatterns) {
                const lines = content.split('\n');
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes(pattern)) {
                        violations.push({
                            file: filePath,
                            line: i + 1,
                            column: lines[i].indexOf(pattern) + 1,
                            code: 'CONTRACT_FORBIDDEN_IMPORT',
                            message: `Forbidden import detected: "${forbidden}". Use one of: [${this.contract.allowedImports.join(', ')}]`,
                            severity: 'error',
                        });
                    }
                }
            }
        }

        // Check for deprecated API patterns from breaking changes
        for (const change of this.contract.breakingChanges) {
            if (change.oldPattern) {
                const lines = content.split('\n');
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes(change.oldPattern)) {
                        violations.push({
                            file: filePath,
                            line: i + 1,
                            column: lines[i].indexOf(change.oldPattern) + 1,
                            code: 'CONTRACT_DEPRECATED_API',
                            message: `Deprecated API "${change.oldPattern}" should be migrated to "${change.newPattern}".${change.description ? ' ' + change.description : ''}`,
                            severity: 'error',
                        });
                    }
                }
            }
        }

        return violations;
    }

    /**
     * Validate that all allowed packages exist in package.json
     */
    validatePackageJson(packageJson: Record<string, unknown>): BuildError[] {
        const violations: BuildError[] = [];
        const deps = {
            ...(packageJson['dependencies'] as Record<string, string> || {}),
            ...(packageJson['devDependencies'] as Record<string, string> || {}),
        };

        // Check forbidden packages are not in dependencies
        for (const forbidden of this.contract.forbiddenImports) {
            if (deps[forbidden]) {
                violations.push({
                    file: 'package.json',
                    line: 0,
                    column: 0,
                    code: 'CONTRACT_FORBIDDEN_PACKAGE',
                    message: `Forbidden package "${forbidden}" found in dependencies. Remove it.`,
                    severity: 'error',
                });
            }
        }

        // Check allowed packages have correct versions
        for (const [pkg, version] of Object.entries(this.contract.allowedPackages)) {
            const installedVersion = deps[pkg];
            if (!installedVersion) {
                violations.push({
                    file: 'package.json',
                    line: 0,
                    column: 0,
                    code: 'CONTRACT_MISSING_PACKAGE',
                    message: `Required package "${pkg}@${version}" not found in dependencies.`,
                    severity: 'error',
                });
            }
            // Note: Version matching could be more sophisticated (semver ranges)
        }

        return violations;
    }

    /**
     * Get a summary of the contract for display
     */
    getSummary(): string {
        const lines: string[] = [
            `📋 Migration Contract: ${this.contract.name}`,
            `   Library: ${this.contract.library}`,
            `   From: ${this.contract.fromVersion} → To: ${this.contract.toVersion}`,
            `   Allowed imports: [${this.contract.allowedImports.join(', ')}]`,
            `   Forbidden imports: [${this.contract.forbiddenImports.join(', ')}]`,
            `   Breaking changes: ${this.contract.breakingChanges.length}`,
            `   Constraints: ${this.contract.constraints.length}`,
        ];
        return lines.join('\n');
    }
}
