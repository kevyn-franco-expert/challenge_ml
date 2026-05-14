import { Injectable, Logger } from '@nestjs/common';
import { AgentResult } from '../../common/types/generated-ui.types';

@Injectable()
export class SandboxAgentService {
  private readonly logger = new Logger(SandboxAgentService.name);

  async prepareForSandbox(code: string): Promise<AgentResult> {
    this.logger.log('SandboxAgent: Preparing code for sandbox rendering...');

    try {
      // Convert React/TSX code to standalone HTML for iframe rendering
      const html = this.convertTsxToHtml(code);

      this.logger.log('SandboxAgent: Code prepared successfully');

      return {
        agentName: 'sandbox-agent',
        success: true,
        output: html,
        warnings: [],
      };
    } catch (error) {
      this.logger.error('SandboxAgent: Failed to prepare code', error);
      return {
        agentName: 'sandbox-agent',
        success: false,
        output: code,
        errors: [error.message],
      };
    }
  }

  private convertTsxToHtml(tsxCode: string): string {
    // Extract the JSX body from the component
    const returnMatch = tsxCode.match(/return\s*\((.*)\);?/s);
    if (!returnMatch) {
      throw new Error('Could not extract JSX from component');
    }

    let jsxBody = returnMatch[1].trim();

    // Basic JSX to HTML transformations
    // Replace className with class
    jsxBody = jsxBody.replace(/className=/g, 'class=');

    // Replace JSX comments
    jsxBody = jsxBody.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

    // Replace simple JSX expressions like {"text"} with text
    jsxBody = jsxBody.replace(/\{\"(.*?)\"\}/g, '$1');
    jsxBody = jsxBody.replace(/\{'(.*?)'\}/g, '$1');

    // Handle map functions - simplified approach
    // This is a basic conversion; for production, a proper Babel transform would be better
    jsxBody = this.simplifyMapExpressions(jsxBody);

    // Wrap in a basic HTML document with Tailwind CDN
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { margin: 0; padding: 0; }
  </style>
</head>
<body>
  ${jsxBody}
</body>
</html>`;

    return html;
  }

  private simplifyMapExpressions(jsx: string): string {
    // Simple regex to replace basic {array.map(...)} patterns
    // Note: This is a simplified approach. A real solution would use AST parsing.
    const mapRegex = /\{(\w+)\.map\s*\(\s*(?:\()?\s*(\w+)\s*(?:\))?\s*=>\s*\((.*?)\)\s*\)\}/gs;
    
    let result = jsx;
    let match;
    while ((match = mapRegex.exec(jsx)) !== null) {
      const [fullMatch, arrayName, itemName, itemJsx] = match;
      // For demo purposes, we render a placeholder. In production, you'd evaluate the array.
      const replacement = itemJsx.replace(new RegExp(itemName, 'g'), arrayName + '_item');
      result = result.replace(fullMatch, replacement);
    }

    return result;
  }
}
