/**
 * Prompt Builder
 * 
 * Builds structured prompts for Copilot with:
 * - Migration contract (single source of truth)
 * - Compressed context (minimal, targeted)
 * - Skill-based role assignment
 * - Error-driven repair context
 * 
 * This is the key anti-hallucination mechanism.
 */

import { MigrationContract } from '../contract/types';
import { MigrationTask } from '../state-machine/types';
import { CompressedContext } from './compression';
import { SkillProfile, getSkillForPhase } from '../copilot/skills';

/** Parameters for building a patch prompt */
export interface PatchPromptParams {
    compressedContext: CompressedContext;
    contract: MigrationContract;
    task: MigrationTask;
}

/** Parameters for building a repair prompt */
export interface RepairPromptParams {
    compressedContext: CompressedContext;
    contract: MigrationContract;
    task: MigrationTask;
    previousAttempt?: string;
}

export class PromptBuilder {
    /**
     * Build a prompt for the PATCH phase
     * Focus: migrate code according to contract rules
     */
    buildPatchPrompt(params: PatchPromptParams): string {
        const { compressedContext, contract, task } = params;
        const skill = getSkillForPhase('patch');

        const sections: string[] = [];

        // 1. Role/Skill assignment
        sections.push(this.buildRoleSection(skill));

        // 2. Task description
        sections.push(this.buildTaskSection(contract, task));

        // 3. Contract rules (the ONLY source of truth)
        sections.push(this.buildContractSection(contract));

        // 4. Breaking changes reference
        if (contract.breakingChanges.length > 0) {
            sections.push(this.buildBreakingChangesSection(contract));
        }

        // 5. Constraints
        if (contract.constraints.length > 0) {
            sections.push(this.buildConstraintsSection(contract));
        }

        // 6. Context info
        sections.push(this.buildContextSection(compressedContext));

        // 7. Output format
        sections.push(this.buildOutputSection());

        return sections.join('\n\n');
    }

    /**
     * Build a prompt for the REPAIR phase
     * Focus: fix specific errors, don't re-migrate
     */
    buildRepairPrompt(params: RepairPromptParams): string {
        const { compressedContext, contract, task } = params;
        const skill = getSkillForPhase('repair');

        const sections: string[] = [];

        // 1. Role
        sections.push(this.buildRoleSection(skill));

        // 2. Objective: fix EXACTLY these errors
        sections.push(this.buildRepairObjective(task));

        // 3. Contract (still the source of truth)
        sections.push(this.buildContractSection(contract));

        // 4. Error details
        sections.push(this.buildErrorSection(task));

        // 5. Context
        sections.push(this.buildContextSection(compressedContext));

        // 6. Output
        sections.push(this.buildOutputSection());

        return sections.join('\n\n');
    }

    // ─── Section Builders ────────────────────────────────────────────

    private buildRoleSection(skill: SkillProfile): string {
        return `ROLE:\n${skill.systemPrompt}`;
    }

    private buildTaskSection(contract: MigrationContract, task: MigrationTask): string {
        return [
            'TASK:',
            `Migrate code to ${contract.library}@${contract.toVersion}`,
            `Target file: ${task.file.relativePath}`,
            `Patterns to migrate: [${task.file.matchedPatterns.join(', ')}]`,
        ].join('\n');
    }

    private buildContractSection(contract: MigrationContract): string {
        const lines = [
            'CONTRACT (Single Source of Truth):',
            `- Library: ${contract.library}`,
            `- Target version: ${contract.toVersion}`,
            `- Only use: ${contract.allowedImports.join(', ')}`,
            `- FORBIDDEN (must not appear in output): ${contract.forbiddenImports.join(', ')}`,
        ];

        if (Object.keys(contract.allowedPackages).length > 0) {
            lines.push('- Allowed packages:');
            for (const [pkg, ver] of Object.entries(contract.allowedPackages)) {
                lines.push(`    ${pkg}@${ver}`);
            }
        }

        return lines.join('\n');
    }

    private buildBreakingChangesSection(contract: MigrationContract): string {
        const lines = ['MIGRATION RULES (Breaking Changes):'];
        for (const change of contract.breakingChanges) {
            lines.push(`- ${change.oldPattern} → ${change.newPattern}`);
            if (change.description) {
                lines.push(`  (${change.description})`);
            }
            if (change.example) {
                lines.push(`  Before: ${change.example.before}`);
                lines.push(`  After: ${change.example.after}`);
            }
        }
        return lines.join('\n');
    }

    private buildConstraintsSection(contract: MigrationContract): string {
        const lines = ['CONSTRAINTS:'];
        for (const constraint of contract.constraints) {
            const prefix = constraint.type === 'forbidden' ? '🚫' :
                          constraint.type === 'required' ? '✅' : 'ℹ️';
            lines.push(`${prefix} ${constraint.rule}`);
        }
        return lines.join('\n');
    }

    private buildContextSection(context: CompressedContext): string {
        const lines = [
            `TARGET FILE: ${context.filePath} (${context.totalLines} lines total)`,
        ];

        if (context.relatedTypes.length > 0) {
            lines.push(`Related types: ${context.relatedTypes.join(', ')}`);
        }

        if (context.errors.length > 0) {
            lines.push('Current errors:');
            for (const error of context.errors) {
                lines.push(`  Line ${error.line}: ${error.code} - ${error.message}`);
            }
        }

        return lines.join('\n');
    }

    private buildRepairObjective(task: MigrationTask): string {
        const errorCount = task.errors.length;
        return [
            'OBJECTIVE:',
            `Fix exactly ${errorCount} TypeScript error(s) in ${task.file.relativePath}.`,
            'Do NOT modify unrelated code.',
            'Do NOT re-migrate already migrated patterns.',
            `This is repair attempt ${task.retries + 1}/${task.maxRetries}.`,
        ].join('\n');
    }

    private buildErrorSection(task: MigrationTask): string {
        const lines = ['ERRORS TO FIX:'];
        for (const error of task.errors) {
            lines.push(`- Line ${error.line}: ${error.code}`);
            lines.push(`  ${error.message}`);
        }
        return lines.join('\n');
    }

    private buildOutputSection(): string {
        return [
            'OUTPUT:',
            'Provide the complete migrated file content.',
            'Do NOT include explanations or markdown formatting.',
            'Return ONLY the code.',
        ].join('\n');
    }
}
