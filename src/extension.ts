// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { alignLines } from './align';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	const align = vscode.commands.registerCommand('smart-align.align', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

		// Get last used regex from globalState, default to '&'
        const lastRegex = context.globalState.get<string>('smart-align.lastRegex') || '&';

        // Prompt user for regex
        const regexStr = await vscode.window.showInputBox({
            prompt: 'Enter regex to align on (e.g. &, =, \\s{2,})',
            value: lastRegex
        });
        if (!regexStr) {
            return;
        }

        // Prompt user for equi-width option
        const equiWidthAnswer = await vscode.window.showQuickPick(['No', 'Yes'], {
            placeHolder: 'Make all columns equi-width?'
        });
        if (!equiWidthAnswer) {
            return;
        }
        const equiWidth = equiWidthAnswer === 'Yes';

        let regex: RegExp;
        try {
            regex = new RegExp(regexStr, 'g');
        } catch (e) {
            vscode.window.showErrorMessage('Invalid regex: ' + regexStr);
            return;
        }

        // Save regex for next time
        context.globalState.update('smart-align.lastRegex', regexStr);

        const selections = editor.selections;
        editor.edit(editBuilder => {
            selections.forEach(selection => {
                const lines: string[] = [];
                for (let i = selection.start.line; i <= selection.end.line; i++) {
                    lines.push(editor.document.lineAt(i).text);
                }

                const alignedLines = alignLines(lines, regexStr, equiWidth);

                // Replace lines in editor
                const range = new vscode.Range(
                    new vscode.Position(selection.start.line, 0),
                    new vscode.Position(selection.end.line, editor.document.lineAt(selection.end.line).text.length)
                );
                editBuilder.replace(range, alignedLines.join('\n'));
            });
        });
    });

    context.subscriptions.push(align);
}

// This method is called when your extension is deactivated
export function deactivate() {}
