/**
 * BUILD State Handler
 * 
 * Runs the project build command and captures errors.
 * Acts as the "ground truth" oracle - does not trust Copilot's claims.
 */

import * as vscode from 'vscode';
import {
    MigrationContext,
    BuildError,
} from '../types';
import { ErrorParser } from '../../build/error-parser';

/**
 * Create the BUILD handler
 * Runs build commands and parses errors
 */
export function createBuildHandler() {
    return async (context: MigrationContext): Promise<MigrationContext> => {
        context.messages.push('🔨 Running build...');

        try {
            const buildOutput = await runBuildCommand(context.workspaceRoot);
            const errors = ErrorParser.parseTypeScriptErrors(buildOutput);

            context.buildErrors = errors;

            if (errors.length === 0) {
                context.messages.push('✅ Build succeeded with no errors.');
            } else {
                context.messages.push(
                    `⚠️ Build completed with ${errors.length} error(s).`
                );
                // Log first few errors
                const preview = errors.slice(0, 5);
                for (const err of preview) {
                    context.messages.push(
                        `  ${err.file}:${err.line}:${err.column} - ${err.code}: ${err.message}`
                    );
                }
                if (errors.length > 5) {
                    context.messages.push(`  ... and ${errors.length - 5} more errors.`);
                }
            }
        } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            context.messages.push(`❌ Build command failed: ${msg}`);

            // Create a synthetic error
            context.buildErrors = [{
                file: 'unknown',
                line: 0,
                column: 0,
                code: 'BUILD_FAIL',
                message: msg,
                severity: 'error',
            }];
        }

        context.progress = 65;
        return context;
    };
}

/**
 * Run the build command in the workspace
 * Returns the raw output (stdout + stderr)
 */
async function runBuildCommand(workspaceRoot: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        const cp = require('child_process');

        // Try multiple build commands in order of preference
        const buildCommands = [
            'npx tsc --noEmit',
            'npm run build',
        ];

        const buildCmd = buildCommands[0]; // Default to tsc

        const process = cp.exec(
            buildCmd,
            {
                cwd: workspaceRoot,
                maxBuffer: 1024 * 1024 * 10, // 10MB buffer
                timeout: 120000, // 2 minute timeout
            },
            (error: Error | null, stdout: string, stderr: string) => {
                // tsc returns exit code 1 when there are errors, but we still want the output
                const output = `${stdout}\n${stderr}`;
                resolve(output);
            }
        );

        process.on('error', (err: Error) => {
            reject(new Error(`Failed to start build process: ${err.message}`));
        });
    });
}
