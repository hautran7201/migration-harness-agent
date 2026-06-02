/**
 * Copilot Integration - Chat Request Handler
 *
 * Handles interaction with VS Code Chat Participant.
 * Supports commands: /migrate, /status, /contract, /generate.
 */

import * as vscode from 'vscode';
import { MigrationStateMachine } from '../state-machine/engine';
import { ContractLoader } from '../contract/loader';
import { ContractGenerator } from '../contract/generator';
import { MigrationState } from '../state-machine/types';
import * as path from 'path';

export class ChatHandler {
    constructor(
        private readonly stateMachine: MigrationStateMachine,
        private readonly contractLoader: ContractLoader,
    ) {}

    /**
     * Handle incoming chat requests from the user
     */
    async handleRequest(
        request: vscode.ChatRequest,
        chatContext: vscode.ChatContext,
        stream: vscode.ChatResponseStream,
        token: vscode.CancellationToken,
    ): Promise<vscode.ChatResult> {
        const cmd = request.command;
        const prompt = request.prompt.trim();

        if (cmd === 'generate') {
            return this.handleGenerateCommand(prompt, stream, token);
        } else if (cmd === 'migrate') {
            return this.handleMigrateCommand(prompt, stream);
        } else if (cmd === 'status') {
            return this.handleStatusCommand(stream);
        } else if (cmd === 'contract') {
            return this.handleContractCommand(prompt, stream);
        } else {
            // General query
            stream.markdown('👋 Chào mừng bạn đến với **Migration Harness Agent**!\n\n');
            stream.markdown('Tôi hỗ trợ các lệnh sau:\n');
            stream.markdown('- `/generate <library>` — **Tự động sinh Migration Contract** từ Copilot Research (khuyến nghị)\n');
            stream.markdown('- `/contract <path>` — Tải migration contract file có sẵn (.json hoặc .yaml)\n');
            stream.markdown('- `/migrate` — Chạy State Machine thực hiện migration dựa trên contract đã tải\n');
            stream.markdown('- `/status` — Xem trạng thái tiến trình hiện tại\n\n');
            stream.markdown('**Để bắt đầu**, hãy thử:\n');
            stream.markdown('```\n/generate react-query\n```\n');
            return { metadata: { command: 'help' } };
        }
    }

    // ─── /generate ──────────────────────────────────────────────────────────

    /**
     * Handle `/generate [library]` command
     * Orchestrates 4 phases: Discovery → Breaking Changes → Contract → Explanation
     */
    private async handleGenerateCommand(
        prompt: string,
        stream: vscode.ChatResponseStream,
        token: vscode.CancellationToken,
    ): Promise<vscode.ChatResult> {
        const workspaceRoot = this.stateMachine.getContext().workspaceRoot;
        const generator = new ContractGenerator(workspaceRoot);

        // Validate input
        let library = prompt.trim();
        if (!library) {
            // Show available dependencies from package.json
            const deps = await generator.listWorkspaceDependencies();
            if (deps.length === 0) {
                stream.markdown('❌ Không tìm thấy `package.json` trong workspace hoặc không có dependencies.\n');
                stream.markdown('Vui lòng cung cấp tên thư viện: `/generate <library>`');
                return { metadata: { command: 'generate' } };
            }

            stream.markdown('📦 **Các thư viện trong workspace của bạn:**\n\n');
            stream.markdown('Vui lòng chỉ định tên thư viện muốn nâng cấp:\n\n');
            stream.markdown('```\n/generate <library-name>\n```\n\n');
            stream.markdown('**Danh sách dependencies hiện tại:**\n');
            for (const dep of deps.slice(0, 20)) {
                stream.markdown(`- \`${dep}\`\n`);
            }
            if (deps.length > 20) {
                stream.markdown(`_...và ${deps.length - 20} thư viện khác_\n`);
            }
            return { metadata: { command: 'generate' } };
        }

        stream.markdown(`# 🔍 Auto Contract Generator\n\n`);
        stream.markdown(`Đang sinh Migration Contract cho **\`${library}\`** — sử dụng Copilot Research...\n\n`);
        stream.markdown('---\n');

        try {
            // ── Phase 1: Discovery ────────────────────────────────────────
            stream.markdown('## Phase 1 — Discovery\n');
            stream.markdown('📡 Đọc `package.json` và xác định phiên bản hiện tại...\n\n');

            if (token.isCancellationRequested) { return { metadata: { command: 'generate' } }; }

            const discovery = await generator.discoverVersions(library);

            const riskEmoji = { low: '🟢', medium: '🟡', high: '🔴' }[discovery.risk];
            stream.markdown(`✅ **Phiên bản xác định:**\n`);
            stream.markdown(`| Trường | Giá trị |\n|--------|--------|\n`);
            stream.markdown(`| Library | \`${discovery.library}\` |\n`);
            stream.markdown(`| Phiên bản hiện tại | \`${discovery.currentVersion}\` |\n`);
            stream.markdown(`| Phiên bản đích | \`${discovery.targetVersion}\` |\n`);
            stream.markdown(`| Mức độ rủi ro | ${riskEmoji} \`${discovery.risk}\` |\n\n`);

            // ── Phase 2: Breaking Changes ─────────────────────────────────
            stream.markdown('## Phase 2 — Breaking Change Discovery\n');
            stream.markdown(`🔬 Copilot đang phân tích breaking changes giữa \`${discovery.currentVersion}\` → \`${discovery.targetVersion}\`...\n\n`);

            if (token.isCancellationRequested) { return { metadata: { command: 'generate' } }; }

            const breaking = await generator.discoverBreakingChanges(
                discovery.library,
                discovery.currentVersion,
                discovery.targetVersion,
            );

            stream.markdown(`✅ Tìm thấy **${breaking.breakingChanges.length} breaking changes**:\n\n`);
            for (const change of breaking.breakingChanges.slice(0, 8)) {
                const typeEmoji = {
                    import: '📦', api: '⚙️', config: '🔧', syntax: '📝',
                }[change.type ?? 'api'] ?? '⚙️';
                stream.markdown(`${typeEmoji} \`${change.old}\` → \`${change.new}\`\n`);
                stream.markdown(`   _${change.description}_\n\n`);
            }
            if (breaking.breakingChanges.length > 8) {
                stream.markdown(`_...và ${breaking.breakingChanges.length - 8} thay đổi khác (xem trong file contract)_\n\n`);
            }

            // ── Phase 3: Contract Generation ──────────────────────────────
            stream.markdown('## Phase 3 — Contract Generation\n');
            stream.markdown('📝 Copilot đang sinh YAML Migration Contract...\n\n');

            if (token.isCancellationRequested) { return { metadata: { command: 'generate' } }; }

            const contractYaml = await generator.generateContractYaml(discovery, breaking);
            const savedFilePath = await generator.saveContractToFile(contractYaml, library);
            const savedFileUri = vscode.Uri.file(savedFilePath);

            stream.markdown(`✅ **Contract đã được lưu tại:**\n`);
            stream.anchor(savedFileUri, path.basename(savedFilePath));
            stream.markdown('\n\n');

            // ── Phase 4: Explanation ──────────────────────────────────────
            stream.markdown('## Phase 4 — Contract Explanation\n');
            stream.markdown('💬 Copilot đang tạo bản tóm tắt để review...\n\n');

            if (token.isCancellationRequested) { return { metadata: { command: 'generate' } }; }

            const explanation = await generator.explainContract(contractYaml);

            stream.markdown('### 📋 Tóm tắt Migration Proposal\n\n');
            stream.markdown(explanation + '\n\n');

            // ── Human Review Actions ──────────────────────────────────────
            stream.markdown('---\n');
            stream.markdown('## 👤 Human Review\n\n');
            stream.markdown('Vui lòng kiểm tra contract và chọn hành động:\n\n');

            // Encode file path for command argument
            const encodedPath = encodeURIComponent(savedFilePath);

            stream.markdown(
                `- ✅ [**Approve Proposal**](command:hauth2.approveContract?${encodedPath}) — Xác nhận và sinh Execution Plan\n`,
            );
            stream.markdown(
                `- 📂 [**Mở file Contract**](command:vscode.open?${JSON.stringify([savedFileUri.toJSON()])}) — Xem và chỉnh sửa trực tiếp\n`,
            );
            stream.markdown(
                `- ❌ [**Reject Proposal**](command:hauth2.rejectContract) — Hủy đề xuất này\n`,
            );

        } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            stream.markdown(`\n❌ **Lỗi trong quá trình sinh contract:** ${msg}\n`);
            stream.markdown('\nHãy đảm bảo GitHub Copilot Chat đã được cài đặt và đăng nhập.\n');
        }

        return { metadata: { command: 'generate' } };
    }

    // ─── /migrate ───────────────────────────────────────────────────────────

    /**
     * Handle `/migrate` command
     */
    private async handleMigrateCommand(
        prompt: string,
        stream: vscode.ChatResponseStream,
    ): Promise<vscode.ChatResult> {
        const context = this.stateMachine.getContext();

        if (
            context.state !== MigrationState.IDLE &&
            context.state !== MigrationState.FAILED &&
            context.state !== MigrationState.DONE
        ) {
            stream.markdown(`⚠️ State machine đang chạy ở trạng thái: **${context.state}**. Vui lòng đợi hoặc reset.`);
            return { metadata: { command: 'migrate' } };
        }

        stream.markdown('🚀 **Bắt đầu quá trình Migration...**\n');
        stream.anchor(vscode.Uri.file(context.workspaceRoot));

        // Show output channel
        this.stateMachine.showOutput();

        // Non-blocking trigger
        this.stateMachine.run().then((finalContext) => {
            if (finalContext.state === MigrationState.DONE) {
                vscode.window.showInformationMessage('✅ Migration hoàn thành thành công!');
            } else {
                vscode.window.showErrorMessage(`❌ Migration thất bại tại trạng thái: ${finalContext.state}`);
            }
        });

        stream.markdown('\nState Machine đã bắt đầu chạy. Bạn có thể theo dõi tiến độ chi tiết ở tab **Output** (Migration Harness) hoặc dùng lệnh `/status`.');

        return { metadata: { command: 'migrate' } };
    }

    // ─── /status ────────────────────────────────────────────────────────────

    /**
     * Handle `/status` command
     */
    private async handleStatusCommand(
        stream: vscode.ChatResponseStream,
    ): Promise<vscode.ChatResult> {
        const context = this.stateMachine.getContext();

        const stateEmoji: Record<string, string> = {
            IDLE: '⏸️', ANALYZE: '🔍', PLAN: '📋', PATCH: '🔧',
            BUILD: '🔨', VERIFY: '✅', ERROR_ANALYSIS: '🔬',
            REPAIR: '🛠️', DONE: '🎉', FAILED: '💥',
        };

        stream.markdown(`### ${stateEmoji[context.state] ?? '•'} Trạng thái: \`${context.state}\`\n\n`);
        stream.markdown(`| Metric | Giá trị |\n|--------|--------|\n`);
        stream.markdown(`| Tiến độ | ${context.progress}% |\n`);
        stream.markdown(`| Files cần migrate | ${context.affectedFiles.length} |\n`);
        stream.markdown(`| Tasks tổng cộng | ${context.tasks.length} |\n`);
        stream.markdown(`| Repair Iterations | ${context.repairIterations}/${context.maxRepairIterations} |\n`);
        stream.markdown(`| Build Errors | ${context.buildErrors.length} |\n\n`);

        const currentTask = context.tasks[context.currentTaskIndex];
        if (currentTask) {
            stream.markdown(`**Task hiện tại:** \`${currentTask.file.relativePath}\` — ${currentTask.status}\n\n`);
        }

        if (context.messages.length > 0) {
            stream.markdown('#### 📝 Nhật ký gần đây:\n');
            const recentLogs = context.messages.slice(-5);
            for (const log of recentLogs) {
                stream.markdown(`- ${log}\n`);
            }
        }

        return { metadata: { command: 'status' } };
    }

    // ─── /contract ──────────────────────────────────────────────────────────

    /**
     * Handle `/contract` command
     */
    private async handleContractCommand(
        prompt: string,
        stream: vscode.ChatResponseStream,
    ): Promise<vscode.ChatResult> {
        if (!prompt) {
            stream.markdown('❌ Vui lòng cung cấp đường dẫn đến file contract.\n\n');
            stream.markdown('Ví dụ: `/contract migration/react-query.yaml`\n\n');
            stream.markdown('💡 Hoặc dùng `/generate <library>` để tự động sinh contract từ Copilot.');
            return { metadata: { command: 'contract' } };
        }

        const workspaceRoot = this.stateMachine.getContext().workspaceRoot;
        const filePath = path.isAbsolute(prompt) ? prompt : path.join(workspaceRoot, prompt);

        try {
            const contract = await this.contractLoader.loadFromFile(filePath);

            stream.markdown(`✅ **Tải contract thành công!**\n\n`);
            stream.markdown(`| Trường | Giá trị |\n|--------|--------|\n`);
            stream.markdown(`| Tên | ${contract.name} |\n`);
            stream.markdown(`| Library | \`${contract.library}\` |\n`);
            stream.markdown(`| Nâng cấp | \`${contract.fromVersion}\` ➔ \`${contract.toVersion}\` |\n`);
            stream.markdown(`| Breaking Changes | ${contract.breakingChanges.length} |\n`);
            stream.markdown(`| Allowed Imports | \`${contract.allowedImports.join(', ')}\` |\n\n`);
            stream.markdown('Sẵn sàng chạy! Sử dụng lệnh `/migrate` để khởi chạy State Machine.\n');

            vscode.commands.executeCommand('hauth2.setContract', contract);
        } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            stream.markdown(`❌ **Lỗi khi tải contract file:** ${msg}`);
        }

        return { metadata: { command: 'contract' } };
    }
}
