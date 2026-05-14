import { Injectable, Logger } from '@nestjs/common';
import { AgentResult } from '../../common/types/generated-ui.types';

@Injectable()
export class BackendAgentService {
  private readonly logger = new Logger(BackendAgentService.name);

  async enhanceWithBackendLogic(prompt: string, currentCode: string): Promise<AgentResult> {
    this.logger.log('BackendAgent: Analyzing backend requirements...');

    // For landing pages, typically no backend logic is needed.
    // This agent can be extended to generate API contracts, forms with validation schemas, etc.
    const needsBackend = prompt.toLowerCase().includes('form') || 
                         prompt.toLowerCase().includes('api') ||
                         prompt.toLowerCase().includes('login') ||
                         prompt.toLowerCase().includes('auth');

    if (!needsBackend) {
      this.logger.log('BackendAgent: No backend logic required for this prompt');
      return {
        agentName: 'backend-agent',
        success: true,
        output: currentCode,
        warnings: ['No backend enhancement needed'],
      };
    }

    // Future: generate API contracts, validation schemas, mock handlers
    return {
      agentName: 'backend-agent',
      success: true,
      output: currentCode,
      warnings: ['Backend logic detection is basic - extend as needed'],
    };
  }
}
