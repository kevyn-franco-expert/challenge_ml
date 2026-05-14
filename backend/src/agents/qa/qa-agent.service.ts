import { Injectable, Logger } from '@nestjs/common';
import { AgentResult } from '../../common/types/generated-ui.types';

@Injectable()
export class QaAgentService {
  private readonly logger = new Logger(QaAgentService.name);

  async validateAndFix(code: string, prompt: string): Promise<AgentResult> {
    this.logger.log('QAAgent: Validating generated code...');

    const errors: string[] = [];
    const warnings: string[] = [];

    // Check 1: Must have a default export (function, const, or named export)
    const hasDefaultExport = 
      code.includes('export default function') ||
      code.includes('export default const') ||
      code.includes('export default') && /export\s+default\s+\w+/.test(code);
    
    if (!hasDefaultExport) {
      errors.push('Missing default export');
    }

    // Check 2: Must define a React component (function or arrow function)
    const hasFunctionComponent = 
      /function\s+\w+\s*\(/.test(code) ||
      /const\s+\w+\s*=\s*(?:\([^)]*\)|\(\))\s*=>/.test(code);
    
    if (!hasFunctionComponent) {
      warnings.push('No function component detected');
    }

    // Check 3: Must return JSX (allow return with parenthesis or without)
    const hasReturn = /return\s*[\(\<]/.test(code);
    if (!hasReturn) {
      errors.push('Component does not return JSX');
    }

    // Check 4: Dangerous patterns
    const dangerousPatterns = [
      'eval(',
      'Function(',
      'setTimeout(',
      'setInterval(',
      'fetch(',
      'XMLHttpRequest',
      'WebSocket',
      'localStorage',
      'sessionStorage',
      'document.write',
      'innerHTML',
    ];

    for (const pattern of dangerousPatterns) {
      if (code.includes(pattern)) {
        warnings.push(`Potentially unsafe pattern detected: ${pattern}`);
      }
    }

    // Check 5: External imports (should be limited)
    const importMatches = code.match(/import\s+.*?\s+from\s+['"]([^'"]+)['"];?/g);
    if (importMatches) {
      for (const imp of importMatches) {
        const match = imp.match(/from\s+['"]([^'"]+)['"];?/);
        if (match) {
          const moduleName = match[1];
          const allowedImports = ['react', 'lucide-react'];
          if (!allowedImports.includes(moduleName) && !moduleName.startsWith('.')) {
            warnings.push(`External import detected: ${moduleName}`);
          }
        }
      }
    }

    const success = errors.length === 0;

    if (!success) {
      this.logger.error('QAAgent: Code validation failed', errors);
    } else {
      this.logger.log('QAAgent: Code validation passed');
    }

    return {
      agentName: 'qa-agent',
      success,
      output: code,
      errors: errors.length > 0 ? errors : undefined,
      warnings: warnings.length > 0 ? warnings : undefined,
    };
  }
}
