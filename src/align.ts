export function alignLines(
    lines: string[],
    regexStr: string,
    equiWidth: boolean
): string[] {
    const regex = new RegExp(regexStr, 'g');

    // Split each line by regex and trim
    const splitLines = lines.map(line => line.split(regex).map(part => part.trim()));

    // Find max width for each column
    const colWidths: number[] = [];
    splitLines.forEach(parts => {
        parts.forEach((part, idx) => {
            colWidths[idx] = Math.max(colWidths[idx] || 0, part.length);
        });
    });

    // If equi-width, set all columns to the max width
    if (equiWidth && colWidths.length > 0) {
        const maxWidth = Math.max(...colWidths);
        colWidths.fill(maxWidth);
    }

    // Build aligned lines
    const alignedLines = splitLines.map(parts => {
        // Pad each part, but remove trailing spaces from the final column
        return parts.map((part, idx) => {
            // For last column, do not pad
            if (idx === parts.length - 1) {
                return part;
            }
            return part.padEnd(colWidths[idx]);
        }).join(' ' + regexStr + ' ');
    });

    return alignedLines;
}