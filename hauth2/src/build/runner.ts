/**
 * Build Validator - Runner
 * 
 * Helper class to execute compilation commands synchronously or asynchronously.
 */

import * as cp from 'child_process';

export class BuildRunner {
    /**
     * Run the build command and return output
     */
    static run(command: string, cwd: string, timeoutMs: number = 60000): Promise<string> {
        return new Promise<string>((resolve, reject) => {
            cp.exec(
                command,
                {
                    cwd,
                    maxBuffer: 1024 * 1024 * 10, // 10MB
                    timeout: timeoutMs,
                },
                (error, stdout, stderr) => {
                    const output = `${stdout}\n${stderr}`;
                    resolve(output);
                }
            );
        });
    }
}
