/**
 * PATCH State Handler
 * 
 * Sends minimal context to Copilot Chat API and applies migration patches.
 * Uses the Context Compression Layer and Prompt Builder for optimal prompting.
 */

import * as vscode from 'vscode';
import {
    MigrationContext,
} from '../types';
import { MigrationContract } from '../../contract/types';
import { PromptBuilder } from '../../context/prompt-builder';
import { ContextCompressor } from '../../context/compression';

/**
 * Create the PATCH handler
 * Sends targeted prompts to Copilot and applies patches per file
 */
export function createPatchHandler(
    contract: MigrationContract,
    promptBuilder: PromptBuilder,
    contextCompressor: ContextCompressor,
) {
    return async (context: MigrationContext): Promise<MigrationContext> => {
        const pendingTasks = context.tasks.filter(t => t.status === 'pending');

        if (pendingTasks.length === 0) {
            context.messages.push('✅ No pending tasks to patch.');
            return context;
        }

        for (const task of pendingTasks) {
            task.status = 'in_progress';
            context.messages.push(`🔧 Patching: ${task.file.relativePath}`);

            try {
                // Read the current file content
                const fileUri = vscode.Uri.file(task.file.path);
                const document = await vscode.workspace.openTextDocument(fileUri);
                const fileContent = document.getText();

                // Compress context: only send what's needed
                const compressedContext = contextCompressor.compress({
                    fileContent,
                    filePath: task.file.relativePath,
                    matchedPatterns: task.file.matchedPatterns,
                    errors: task.errors,
                });

                // Build the prompt with migration rules and contract
                const prompt = promptBuilder.buildPatchPrompt({
                    compressedContext,
                    contract,
                    task,
                });

                // Use VS Code language model API to send to Copilot
                const patchedContent = await sendToCopilot(prompt, fileContent);

                if (patchedContent && patchedContent !== fileContent) {
                    // Apply the patch
                    const edit = new vscode.WorkspaceEdit();
                    const fullRange = new vscode.Range(
                        document.positionAt(0),
                        document.positionAt(fileContent.length)
                    );
                    edit.replace(fileUri, fullRange, patchedContent);
                    await vscode.workspace.applyEdit(edit);
                    await document.save();

                    task.status = 'completed';
                    task.file.migrated = true;
                    task.patchesApplied.push(`Migrated ${task.file.matchedPatterns.length} patterns`);
                    context.messages.push(`  ✅ Patched: ${task.file.relativePath}`);
                } else {
                    task.status = 'completed';
                    context.messages.push(`  ℹ️ No changes needed: ${task.file.relativePath}`);
                }
            } catch (error) {
                const msg = error instanceof Error ? error.message : String(error);
                task.status = 'failed';
                task.retries++;
                context.messages.push(`  ❌ Failed to patch ${task.file.relativePath}: ${msg}`);
            }
        }

        context.progress = 50;
        return context;
    };
}

/**
 * Send a migration prompt to Copilot via VS Code Language Model API
 * Returns the patched file content
 */
async function sendToCopilot(prompt: string, originalContent: string): Promise<string | null> {
    try {
        // Use VS Code's Language Model API (Copilot)
        const models = await vscode.lm.selectChatModels({
            vendor: 'copilot',
            family: 'gpt-4o',
        });

        if (models.length === 0) {
            // Fallback: try any available model
            const fallbackModels = await vscode.lm.selectChatModels({ vendor: 'copilot' });
            if (fallbackModels.length === 0) {
                throw new Error('No Copilot language models available. Ensure GitHub Copilot is installed and active.');
            }
            return await callModel(fallbackModels[0], prompt, originalContent);
        }

        return await callModel(models[0], prompt, originalContent);
    } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        throw new Error(`Copilot API error: ${msg}`);
    }
}

/**
 * Call a specific language model with the migration prompt
 */
async function callModel(
    model: vscode.LanguageModelChat,
    prompt: string,
    originalContent: string,
): Promise<string | null> {
    const messages = [
        vscode.LanguageModelChatMessage.User(prompt),
        vscode.LanguageModelChatMessage.User(
            `Here is the file to migrate:\n\n\`\`\`\n${originalContent}\n\`\`\`\n\nReturn ONLY the migrated file content, no explanations.`
        ),
    ];

    const response = await model.sendRequest(messages, {});

    let result = '';
    for await (const chunk of response.text) {
        result += chunk;
    }

    // Extract code from markdown code blocks if present
    const codeBlockMatch = result.match(/```(?:\w+)?\n([\s\S]*?)\n```/);
    if (codeBlockMatch) {
        return codeBlockMatch[1];
    }

    // If the response looks like code (not a conversational message), use it directly
    if (result.includes('import ') || result.includes('export ') || result.includes('function ')) {
        return result.trim();
    }

    return null;
}
