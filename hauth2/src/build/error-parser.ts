/**
 * Build Validator - Error Parser
 * 
 * Parses compiler/build logs into structured error objects.
 * Supports TypeScript (tsc) error formats and ESLint errors.
 */

import { BuildError } from '../state-machine/types';

export class ErrorParser {
    /**
     * Parse TypeScript Compiler (tsc) output
     * Example format:
     * src/hooks/useUser.ts(12,23): error TS2339: Property 'cacheTime' does not exist on type 'UseQueryOptions'.
     * src/hooks/useUser.ts:12:23 - error TS2339: Property 'cacheTime' does not exist...
     */
    static parseTypeScriptErrors(output: string): BuildError[] {
        const errors: BuildError[] = [];
        const lines = output.split('\n');

        // Regex format 1: filepath(line,col): error TSXXXX: message
        const regex1 = /^([^(]+)\((\d+),(\d+)\):\s+error\s+(TS\d+):\s+(.*)$/;
        // Regex format 2: filepath:line:col - error TSXXXX: message
        const regex2 = /^([^:]+):(\d+):(\d+)\s+-\s+error\s+(TS\d+):\s+(.*)$/;

        for (const line of lines) {
            const trimmed = line.trim();
            
            let match = trimmed.match(regex1);
            if (!match) {
                match = trimmed.match(regex2);
            }

            if (match) {
                const [, file, lineNum, colNum, code, message] = match;
                errors.push({
                    file: file.trim(),
                    line: parseInt(lineNum, 10),
                    column: parseInt(colNum, 10),
                    code: code.trim(),
                    message: message.trim(),
                    severity: 'error',
                });
            }
        }

        return errors;
    }

    /**
     * Parse ESLint output (stylish or compact format)
     */
    static parseEslintErrors(output: string): BuildError[] {
        const errors: BuildError[] = [];
        const lines = output.split('\n');

        // ESLint compact format: filepath: line lineNum, col colNum, Error - message (ruleId)
        const eslintCompactRegex = /^([^:]+):\s+line\s+(\d+),\s+col\s+(\d+),\s+(Error|Warning)\s+-\s+(.*)$/;

        for (const line of lines) {
            const trimmed = line.trim();
            const match = trimmed.match(eslintCompactRegex);

            if (match) {
                const [, file, lineNum, colNum, severity, msgAndRule] = match;
                errors.push({
                    file: file.trim(),
                    line: parseInt(lineNum, 10),
                    column: parseInt(colNum, 10),
                    code: 'ESLINT_ERROR',
                    message: msgAndRule.trim(),
                    severity: severity.toLowerCase() === 'error' ? 'error' : 'warning',
                });
            }
        }

        return errors;
    }
}
