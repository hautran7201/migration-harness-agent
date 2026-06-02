/**
 * VERIFY State Handler
 * 
 * Verifies the migration against the contract's success criteria.
 * Checks forbidden imports, allowed imports, and other constraints.
 */

import * as vscode from 'vscode';
import {
    MigrationContext,
    BuildError,
} from '../types';
import { MigrationContract } from '../../contract/types';
import { ContractValidator } from '../../contract/validator';

/**
 * Create the VERIFY handler
 * Validates migration results against the contract
 */
export function createVerifyHandler(contract: MigrationContract) {
    return async (context: MigrationContext): Promise<MigrationContext> => {
        context.messages.push('🔍 Verifying migration against contract...');

        const validator = new ContractValidator(contract);
        const violations: BuildError[] = [];

        // 1. Check that build has no errors
        if (context.buildErrors.length > 0) {
            context.messages.push(
                `  ❌ ${context.buildErrors.length} build error(s) remain.`
            );
            // Keep buildErrors as-is for the repair loop
            return context;
        }

        // 2. Check for forbidden imports in all affected files
        for (const file of context.affectedFiles) {
            try {
                const fileUri = vscode.Uri.file(file.path);
                const document = await vscode.workspace.openTextDocument(fileUri);
                const content = document.getText();

                const fileViolations = validator.validateFileContent(content, file.relativePath);
                violations.push(...fileViolations);
            } catch (error) {
                const msg = error instanceof Error ? error.message : String(error);
                context.messages.push(`  ⚠️ Could not verify ${file.relativePath}: ${msg}`);
            }
        }

        // 3. Update context with violations
        if (violations.length > 0) {
            context.buildErrors = violations;
            context.messages.push(
                `  ❌ ${violations.length} contract violation(s) found.`
            );
            for (const v of violations.slice(0, 5)) {
                context.messages.push(`    ${v.file}: ${v.message}`);
            }
        } else {
            context.buildErrors = [];
            context.messages.push('  ✅ All contract checks passed.');
            context.messages.push('  ✅ No forbidden imports detected.');
            context.messages.push('  ✅ Migration verified successfully!');
        }

        context.progress = 85;
        return context;
    };
}
