import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class SandboxRenderService {
  private readonly logger = new Logger(SandboxRenderService.name);

  compileToHtml(code: string): string {
    this.logger.log('Compiling TSX code to sandbox HTML...');

    try {
      // Extract JSX body from the component
      const returnMatch = code.match(/return\s*\((.*)\);?/s);
      let body = '';

      if (returnMatch) {
        body = returnMatch[1].trim();
      } else {
        // Fallback: wrap the whole code
        body = `<pre>${this.escapeHtml(code)}</pre>`;
      }

      // Transform JSX-like syntax to HTML
      body = this.transformJsxToHtml(body);

      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sandbox Preview</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    * { box-sizing: border-box; }
  </style>
</head>
<body>
  ${body}
</body>
</html>`;

      this.logger.log('Compilation successful');
      return html;
    } catch (error) {
      this.logger.error('Compilation failed', error);
      return this.getErrorHtml(error.message);
    }
  }

  private transformJsxToHtml(jsx: string): string {
    let html = jsx;

    // className -> class
    html = html.replace(/className=/g, 'class=');

    // JSX expressions - remove simple ones
    html = html.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
    html = html.replace(/\{\"(.*?)\"\}/g, '$1');
    html = html.replace(/\{'(.*?)'\}/g, '$1');

    // Self-closing tags that are not void elements
    html = html.replace(/<(\w+)([^/>]*)\/>/g, '<$1$2></$1>');

    return html;
  }

  private escapeHtml(unsafe: string): string {
    return unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  private getErrorHtml(message: string): string {
    return `<!DOCTYPE html>
<html>
<head><style>body{font-family:sans-serif;padding:2rem;color:#dc2626}</style></head>
<body>
  <h1>Render Error</h1>
  <p>${this.escapeHtml(message)}</p>
</body>
</html>`;
  }
}
