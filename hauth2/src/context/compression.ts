/**
 * Context Compression Layer
 * 
 * The most critical component for reducing hallucination.
 * Only sends what's needed: current file, related interfaces,
 * migration contract, and compiler errors.
 * 
 * NEVER sends the entire repo to Copilot.
 */

import { BuildError } from '../state-machine/types';

/** Input for context compression */
export interface ContextInput {
    /** Full content of the current file */
    fileContent: string;
    /** Relative path of the file */
    filePath: string;
    /** Patterns matched in this file */
    matchedPatterns: string[];
    /** Build errors specific to this file */
    errors: BuildError[];
}

/** Compressed context output */
export interface CompressedContext {
    /** File path */
    filePath: string;
    /** Relevant code sections (not the entire file) */
    relevantSections: CodeSection[];
    /** Matched patterns for reference */
    patterns: string[];
    /** Structured errors */
    errors: StructuredError[];
    /** Related types/interfaces extracted */
    relatedTypes: string[];
    /** Total lines in original file */
    totalLines: number;
}

/** A relevant section of code */
export interface CodeSection {
    /** Start line (1-indexed) */
    startLine: number;
    /** End line (1-indexed) */
    endLine: number;
    /** The code content */
    content: string;
    /** Why this section is relevant */
    reason: string;
}

/** A structured error for the prompt */
export interface StructuredError {
    line: number;
    code: string;
    message: string;
}

export class ContextCompressor {
    /** Number of lines of context around a match */
    private readonly contextRadius: number;

    constructor(contextRadius: number = 5) {
        this.contextRadius = contextRadius;
    }

    /**
     * Compress context to only what's needed for migration
     */
    compress(input: ContextInput): CompressedContext {
        const lines = input.fileContent.split('\n');
        const sections: CodeSection[] = [];
        const relatedTypes: string[] = [];

        // 1. Extract import section (always relevant)
        const importSection = this.extractImportSection(lines);
        if (importSection) {
            sections.push(importSection);
        }

        // 2. Extract sections containing matched patterns
        for (const pattern of input.matchedPatterns) {
            const cleanPattern = pattern.replace(/^\[forbidden\]\s*/, '');
            const matchSections = this.extractPatternSections(lines, cleanPattern);
            sections.push(...matchSections);
        }

        // 3. Extract sections around errors
        for (const error of input.errors) {
            if (error.line > 0 && error.line <= lines.length) {
                const section = this.extractErrorSection(lines, error);
                sections.push(section);
            }
        }

        // 4. Extract type/interface declarations referenced in matched sections
        const typeNames = this.extractReferencedTypes(lines, sections);
        relatedTypes.push(...typeNames);

        // 5. Merge overlapping sections
        const mergedSections = this.mergeSections(sections, lines.length);

        // 6. If file is small enough (<100 lines), just include the whole thing
        if (lines.length <= 100) {
            return {
                filePath: input.filePath,
                relevantSections: [{
                    startLine: 1,
                    endLine: lines.length,
                    content: input.fileContent,
                    reason: 'Full file (small enough to include entirely)',
                }],
                patterns: input.matchedPatterns,
                errors: input.errors.map(e => ({
                    line: e.line,
                    code: e.code,
                    message: e.message,
                })),
                relatedTypes,
                totalLines: lines.length,
            };
        }

        return {
            filePath: input.filePath,
            relevantSections: mergedSections,
            patterns: input.matchedPatterns,
            errors: input.errors.map(e => ({
                line: e.line,
                code: e.code,
                message: e.message,
            })),
            relatedTypes,
            totalLines: lines.length,
        };
    }

    /**
     * Extract the import section at the top of the file
     */
    private extractImportSection(lines: string[]): CodeSection | null {
        let lastImportLine = -1;

        for (let i = 0; i < lines.length; i++) {
            const trimmed = lines[i].trim();
            if (trimmed.startsWith('import ') || trimmed.startsWith('import{') ||
                trimmed.startsWith('from ') || trimmed.startsWith('require(') ||
                (trimmed.startsWith('} from') || trimmed.includes("} from '"))) {
                lastImportLine = i;
            }
            // Stop scanning if we hit a non-import, non-empty, non-comment line after imports
            if (lastImportLine > -1 && i > lastImportLine + 2 &&
                trimmed !== '' && !trimmed.startsWith('//') && !trimmed.startsWith('/*') &&
                !trimmed.startsWith('import') && !trimmed.startsWith('from') &&
                !trimmed.startsWith('*') && !trimmed.startsWith('require')) {
                break;
            }
        }

        if (lastImportLine >= 0) {
            return {
                startLine: 1,
                endLine: lastImportLine + 1,
                content: lines.slice(0, lastImportLine + 1).join('\n'),
                reason: 'Import statements',
            };
        }

        return null;
    }

    /**
     * Extract sections containing a pattern with surrounding context
     */
    private extractPatternSections(lines: string[], pattern: string): CodeSection[] {
        const sections: CodeSection[] = [];

        for (let i = 0; i < lines.length; i++) {
            if (lines[i].includes(pattern)) {
                const start = Math.max(0, i - this.contextRadius);
                const end = Math.min(lines.length - 1, i + this.contextRadius);
                sections.push({
                    startLine: start + 1,
                    endLine: end + 1,
                    content: lines.slice(start, end + 1).join('\n'),
                    reason: `Contains pattern: "${pattern}"`,
                });
            }
        }

        return sections;
    }

    /**
     * Extract section around a build error
     */
    private extractErrorSection(lines: string[], error: BuildError): CodeSection {
        const lineIndex = error.line - 1;
        const start = Math.max(0, lineIndex - this.contextRadius);
        const end = Math.min(lines.length - 1, lineIndex + this.contextRadius);

        return {
            startLine: start + 1,
            endLine: end + 1,
            content: lines.slice(start, end + 1).join('\n'),
            reason: `Error ${error.code}: ${error.message}`,
        };
    }

    /**
     * Extract type/interface names referenced in the code sections
     */
    private extractReferencedTypes(lines: string[], sections: CodeSection[]): string[] {
        const types: Set<string> = new Set();

        // Look for type/interface declarations in the file
        const typePattern = /(?:type|interface)\s+(\w+)/g;
        const fullContent = lines.join('\n');
        let match: RegExpExecArray | null;

        while ((match = typePattern.exec(fullContent)) !== null) {
            // Check if this type is referenced in any of our sections
            const typeName = match[1];
            for (const section of sections) {
                if (section.content.includes(typeName)) {
                    types.add(typeName);
                }
            }
        }

        return Array.from(types);
    }

    /**
     * Merge overlapping code sections
     */
    private mergeSections(sections: CodeSection[], totalLines: number): CodeSection[] {
        if (sections.length === 0) { return []; }

        // Sort by start line
        const sorted = [...sections].sort((a, b) => a.startLine - b.startLine);

        const merged: CodeSection[] = [sorted[0]];

        for (let i = 1; i < sorted.length; i++) {
            const current = sorted[i];
            const last = merged[merged.length - 1];

            if (current.startLine <= last.endLine + 1) {
                // Overlapping or adjacent - merge
                last.endLine = Math.max(last.endLine, current.endLine);
                last.reason += ` | ${current.reason}`;
                // Rebuild content from line range
                // Note: We need the original lines for this, so we store the range
            } else {
                merged.push({ ...current });
            }
        }

        return merged;
    }
}
