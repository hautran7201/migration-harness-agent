/**
 * Contract Generator
 *
 * Điều phối quá trình sinh Migration Contract tự động qua VS Code Language Model API.
 * Copilot đóng vai trò Researcher, Planner và Contract Generator.
 * Harness đóng vai trò Orchestrator, lưu trữ và kiểm soát kết quả.
 *
 * Quy trình:
 *   Phase 1 — Discovery: Đọc package.json, xác định thư viện và phiên bản hiện tại.
 *   Phase 2 — Breaking Change Discovery: Hỏi Copilot về breaking changes.
 *   Phase 3 — Contract Generation: Yêu cầu Copilot sinh YAML contract.
 *   Phase 4 — Contract Explanation: Copilot giải thích tóm tắt cho developer review.
 *   Phase 5 — Execution Plan: Sinh danh sách bước thực thi sau khi approve.
 */

import * as vscode from 'vscode';
import * as path from 'path';
import { MigrationContract } from './types';

// ─── Result Types ─────────────────────────────────────────────────────────────

export interface DiscoveryResult {
    library: string;
    currentVersion: string;
    targetVersion: string;
    risk: 'low' | 'medium' | 'high';
}

export interface BreakingChange {
    old: string;
    new: string;
    description: string;
    type?: 'import' | 'api' | 'config' | 'syntax';
}

export interface BreakingChangesResult {
    breakingChanges: BreakingChange[];
    affectedPatterns: string[];
    allowedImports: string[];
    forbiddenImports: string[];
    allowedPackages: Record<string, string>;
}

export interface GeneratedContractResult {
    yaml: string;
    filePath: string;
    contract: MigrationContract;
    explanation: string;
}

export interface ExecutionPlan {
    steps: ExecutionStep[];
}

export interface ExecutionStep {
    order: number;
    description: string;
    type: 'dependency' | 'import' | 'api' | 'config' | 'build' | 'test';
    affectedCount?: number;
}

// ─── ContractGenerator ────────────────────────────────────────────────────────

export class ContractGenerator {
    constructor(private readonly workspaceRoot: string) {}

    /**
     * Phase 1 — Discovery
     * Đọc package.json và yêu cầu Copilot xác định phiên bản đích
     */
    async discoverVersions(library: string): Promise<DiscoveryResult> {
        const currentVersion = await this.readCurrentVersion(library);

        const prompt = `You are a senior software engineer expert in library migrations.

Analyze the following library upgrade request:
- Library: ${library}
- Current version: ${currentVersion}

Task:
1. Identify the latest STABLE major version available for "${library}"
2. Assess the migration risk (low/medium/high) based on version gap
3. Return ONLY a valid JSON object — no markdown, no explanation.

Required JSON format:
{
  "library": "${library}",
  "currentVersion": "${currentVersion}",
  "targetVersion": "<latest stable version>",
  "risk": "low|medium|high"
}`;

        const response = await this.callCopilot(prompt);
        const json = this.extractJson<DiscoveryResult>(response);

        return {
            library: json.library ?? library,
            currentVersion: json.currentVersion ?? currentVersion,
            targetVersion: json.targetVersion ?? 'latest',
            risk: json.risk ?? 'medium',
        };
    }

    /**
     * Phase 2 — Breaking Change Discovery
     * Yêu cầu Copilot phân tích breaking changes giữa hai phiên bản
     */
    async discoverBreakingChanges(
        library: string,
        fromVersion: string,
        toVersion: string,
    ): Promise<BreakingChangesResult> {
        const prompt = `You are a library migration expert. Use your knowledge of "${library}" to identify breaking changes.

Migration scope:
- Library: ${library}
- From version: ${fromVersion}
- To version: ${toVersion}

Task: List all BREAKING CHANGES between these two versions.

Return ONLY a valid JSON object with this exact structure — no markdown, no explanation:
{
  "breakingChanges": [
    {
      "old": "<old API / import / pattern>",
      "new": "<new API / import / pattern>",
      "description": "<concise description>",
      "type": "import|api|config|syntax"
    }
  ],
  "affectedPatterns": ["<pattern1>", "<pattern2>"],
  "allowedImports": ["<new correct import path>"],
  "forbiddenImports": ["<old import path that must not exist>"],
  "allowedPackages": {
    "<new-package-name>": "${toVersion}"
  }
}`;

        const response = await this.callCopilot(prompt);
        const json = this.extractJson<BreakingChangesResult>(response);

        return {
            breakingChanges: json.breakingChanges ?? [],
            affectedPatterns: json.affectedPatterns ?? [],
            allowedImports: json.allowedImports ?? [],
            forbiddenImports: json.forbiddenImports ?? [],
            allowedPackages: json.allowedPackages ?? {},
        };
    }

    /**
     * Phase 3 — Contract Generation
     * Yêu cầu Copilot sinh YAML contract theo định dạng Harness
     */
    async generateContractYaml(
        discovery: DiscoveryResult,
        breaking: BreakingChangesResult,
    ): Promise<string> {
        const breakingChangesYaml = breaking.breakingChanges
            .map(c => `  - old: "${c.old}"\n    new: "${c.new}"\n    description: "${c.description}"`)
            .join('\n');

        const affectedPatternsYaml = breaking.affectedPatterns
            .map(p => `  - "${p}"`)
            .join('\n');

        const allowedImportsYaml = breaking.allowedImports
            .map(i => `  - "${i}"`)
            .join('\n');

        const forbiddenImportsYaml = breaking.forbiddenImports
            .map(i => `  - "${i}"`)
            .join('\n');

        const allowedPackagesYaml = Object.entries(breaking.allowedPackages)
            .map(([pkg, ver]) => `  "${pkg}": "${ver}"`)
            .join('\n');

        const prompt = `You are a Migration Contract author. Generate a complete and valid YAML migration contract for Harness Agent.

Use EXACTLY this YAML schema — do NOT add extra fields or change structure:

name: <Migration name e.g. "React Query v3 to v5 Migration">
library: ${discovery.library}
from: ${discovery.currentVersion}
to: ${discovery.targetVersion}

allowed_imports:
${allowedImportsYaml || '  - "<new import path>"'}

forbidden_imports:
${forbiddenImportsYaml || '  - "<old import path>"'}

allowed_packages:
${allowedPackagesYaml || `  "${discovery.library}": "${discovery.targetVersion}"`}

breaking_changes:
${breakingChangesYaml || '  - old: ""\n    new: ""\n    description: ""'}

affected_patterns:
${affectedPatternsYaml || '  - "<pattern>"'}

success_criteria:
  - name: build
    type: build
    required: true
  - name: imports
    type: import_check
    required: true

constraints:
  - rule: "Do not introduce any new external libraries not listed in allowed_packages"
    type: forbidden
  - rule: "All forbidden imports must be completely removed"
    type: required

Return ONLY the raw YAML content — no markdown fence, no explanation.`;

        const response = await this.callCopilot(prompt);
        // Strip any accidental markdown fences
        return response
            .replace(/^```ya?ml\n?/m, '')
            .replace(/\n?```$/m, '')
            .trim();
    }

    /**
     * Lưu YAML contract ra file trong workspace
     */
    async saveContractToFile(yaml: string, library: string): Promise<string> {
        const safeLibraryName = library.replace(/[@\/]/g, '-').replace(/^-/, '');
        const fileName = `generated-${safeLibraryName}.yaml`;
        const filePath = path.join(this.workspaceRoot, 'migration', fileName);
        const fileUri = vscode.Uri.file(filePath);

        const bytes = Buffer.from(yaml, 'utf-8');
        await vscode.workspace.fs.writeFile(fileUri, bytes);

        return filePath;
    }

    /**
     * Phase 4 — Contract Explanation
     * Yêu cầu Copilot giải thích tóm tắt contract để developer review
     */
    async explainContract(yaml: string, affectedFilesCount?: number): Promise<string> {
        const prompt = `You are a senior engineer explaining a migration plan to a developer.

Here is the migration contract in YAML format:

${yaml}

Provide a clear, concise summary in this exact format:
- Migration name and library upgrade path (from → to)
- Risk level and why
- List of top 3-5 most important breaking changes
- What the developer should expect to change (imports, API calls, config)
- Estimated affected files: ${affectedFilesCount ?? 'unknown'}

Keep it brief, use bullet points. Write in plain English.`;

        return await this.callCopilot(prompt);
    }

    /**
     * Phase 5 — Execution Plan Generation
     * Sinh danh sách các bước thực thi chi tiết sau khi approve
     */
    async generateExecutionPlan(contract: MigrationContract): Promise<ExecutionPlan> {
        const breakingChangesList = contract.breakingChanges
            .map(c => `- ${c.oldPattern} → ${c.newPattern}: ${c.description ?? ''}`)
            .join('\n');

        const prompt = `You are a migration orchestrator. Based on this migration contract, generate a sequential execution plan.

Migration: ${contract.name}
Library: ${contract.library} (${contract.fromVersion} → ${contract.toVersion})
Breaking Changes:
${breakingChangesList}

Generate a JSON execution plan with ordered steps. Each step must have:
- order (number, starting from 1)
- description (what will be done)
- type: one of "dependency" | "import" | "api" | "config" | "build" | "test"

Return ONLY valid JSON — no markdown, no explanation:
{
  "steps": [
    { "order": 1, "type": "dependency", "description": "..." },
    { "order": 2, "type": "import", "description": "..." }
  ]
}`;

        const response = await this.callCopilot(prompt);
        const json = this.extractJson<ExecutionPlan>(response);

        return {
            steps: (json.steps ?? []).map((s, i) => ({
                order: s.order ?? i + 1,
                description: s.description ?? '',
                type: s.type ?? 'api',
            })),
        };
    }

    /**
     * Đọc phiên bản hiện tại của thư viện từ package.json của workspace
     */
    private async readCurrentVersion(library: string): Promise<string> {
        try {
            const packageJsonUri = vscode.Uri.file(
                path.join(this.workspaceRoot, 'package.json'),
            );
            const raw = await vscode.workspace.fs.readFile(packageJsonUri);
            const pkg = JSON.parse(Buffer.from(raw).toString('utf-8'));
            const allDeps = {
                ...(pkg.dependencies ?? {}),
                ...(pkg.devDependencies ?? {}),
                ...(pkg.peerDependencies ?? {}),
            };

            const version = allDeps[library];
            if (version) {
                // Strip range specifiers: ^, ~, >=, etc.
                return version.replace(/^[\^~>=<]+/, '');
            }

            return 'unknown';
        } catch {
            return 'unknown';
        }
    }

    /**
     * Lấy danh sách tất cả dependencies từ package.json workspace
     */
    async listWorkspaceDependencies(): Promise<string[]> {
        try {
            const packageJsonUri = vscode.Uri.file(
                path.join(this.workspaceRoot, 'package.json'),
            );
            const raw = await vscode.workspace.fs.readFile(packageJsonUri);
            const pkg = JSON.parse(Buffer.from(raw).toString('utf-8'));
            const allDeps = {
                ...(pkg.dependencies ?? {}),
                ...(pkg.devDependencies ?? {}),
            };
            return Object.keys(allDeps);
        } catch {
            return [];
        }
    }

    // ─── Copilot LM Helpers ──────────────────────────────────────────────────

    /**
     * Gọi Copilot thông qua VS Code Language Model API
     */
    private async callCopilot(prompt: string): Promise<string> {
        // Try preferred model first, fall back gracefully
        let model: vscode.LanguageModelChat | undefined;

        const preferredModels = await vscode.lm.selectChatModels({
            vendor: 'copilot',
            family: 'gpt-4o',
        });

        if (preferredModels.length > 0) {
            model = preferredModels[0];
        } else {
            const fallback = await vscode.lm.selectChatModels({ vendor: 'copilot' });
            if (fallback.length === 0) {
                throw new Error(
                    'No Copilot language model available. Please ensure GitHub Copilot Chat is installed and signed in.',
                );
            }
            model = fallback[0];
        }

        const messages = [vscode.LanguageModelChatMessage.User(prompt)];
        const response = await model.sendRequest(messages, {});

        let result = '';
        for await (const chunk of response.text) {
            result += chunk;
        }

        return result.trim();
    }

    /**
     * Trích xuất JSON từ response của Copilot (xử lý trường hợp có markdown fence)
     */
    private extractJson<T>(text: string): Partial<T> {
        try {
            // Strip markdown code fences
            const stripped = text
                .replace(/^```json\n?/m, '')
                .replace(/^```\n?/m, '')
                .replace(/\n?```$/m, '')
                .trim();

            return JSON.parse(stripped) as T;
        } catch {
            // Try to find JSON object in the text
            const match = text.match(/\{[\s\S]*\}/);
            if (match) {
                try {
                    return JSON.parse(match[0]) as T;
                } catch {
                    // ignore
                }
            }
            return {} as Partial<T>;
        }
    }
}
