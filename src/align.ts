export function alignLines(
    lines: string[],
    regexStr: string,
    equiWidth: boolean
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

    // If equi-width, set all columns except the first to the max width
    if (equiWidth && colWidths.length > 1) {
        const maxWidth = Math.max(...colWidths.slice(1));
        for (let i = 1; i < colWidths.length; i++) {
            colWidths[i] = maxWidth;
        };
    }

    // Build aligned lines
    const alignedLines = splitLines.map(parts => {
        // Pad each part, but remove trailing spaces from the final column
        return parts.map((part, idx) => {
            // For last column, do not pad
            if (idx === parts.length - 1) {
                return part;
            }
            return part.trimEnd().padEnd(colWidths[idx]);
        }).join(regexStr);
    });

    return alignedLines;
}