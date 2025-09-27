export function alignLines(
    lines: string[],
    regexStr: string,
): string[] {
    const regex = new RegExp(regexStr, 'g');
    const splitLines = lines.map(line => line.split(regex));

    const maxTrimmedColWidths: number[] = [];
    splitLines.forEach(parts => {
        parts.forEach((part, idx) => {
            maxTrimmedColWidths[idx] = Math.max(maxTrimmedColWidths[idx] || 0, part.trimEnd().length);
        });
    });

    const colWidths: number[] = [];
    splitLines.forEach(parts => {
        parts.forEach((part, idx) => {
            if (colWidths[idx] === undefined && part.trimEnd().length === maxTrimmedColWidths[idx]) {
                colWidths[idx] = part.length;
            }
        });
    });

    const alignedLines = splitLines.map(parts => {
        return parts.map((part, idx) => {
            if (idx === parts.length - 1) {
                return part.trimEnd();
            }
            return part.trimEnd().padEnd(colWidths[idx]);
        }).join(regexStr);
    });

    return alignedLines;
}