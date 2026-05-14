import { Injectable, Logger } from '@nestjs/common';
import { FrontendAgentService } from './frontend/frontend-agent.service';
import { BackendAgentService } from './backend/backend-agent.service';
import { QaAgentService } from './qa/qa-agent.service';
import { SandboxAgentService } from './sandbox/sandbox-agent.service';
import { AgentResult, GenerationMetadata } from '../common/types/generated-ui.types';

export interface OrchestratorResult {
  code: string;
  compiledHtml?: string;
  metadata: GenerationMetadata;
  agentResults: AgentResult[];
}

@Injectable()
export class AgentOrchestratorService {
  private readonly logger = new Logger(AgentOrchestratorService.name);

  constructor(
    private readonly frontendAgent: FrontendAgentService,
    private readonly backendAgent: BackendAgentService,
    private readonly qaAgent: QaAgentService,
    private readonly sandboxAgent: SandboxAgentService,
  ) {}

  async generateLandingPage(prompt: string, style?: string): Promise<OrchestratorResult> {
    const startTime = Date.now();
    const agentResults: AgentResult[] = [];
    const agentChain: string[] = [];

    this.logger.log(`Starting agent orchestration for prompt: "${prompt}" | style: ${style || 'default'}`);

    // Step 1: Frontend Agent generates the UI code
    this.logger.log('Step 1: Running Frontend Agent...');
    const frontendResult = await this.frontendAgent.generateUiCode(prompt, style);
    agentResults.push(frontendResult);
    agentChain.push(frontendResult.agentName);

    if (!frontendResult.success) {
      throw new Error(`Frontend agent failed: ${frontendResult.errors?.join(', ')}`);
    }

    let currentCode = frontendResult.output;

    // Step 2: Backend Agent (optional enhancement - generates API contract if needed)
    this.logger.log('Step 2: Running Backend Agent...');
    const backendResult = await this.backendAgent.enhanceWithBackendLogic(prompt, currentCode);
    agentResults.push(backendResult);
    agentChain.push(backendResult.agentName);

    // Step 3: QA Agent validates and fixes the code
    this.logger.log('Step 3: Running QA Agent...');
    const qaResult = await this.qaAgent.validateAndFix(currentCode, prompt);
    agentResults.push(qaResult);
    agentChain.push(qaResult.agentName);

    if (qaResult.success && qaResult.output) {
      currentCode = qaResult.output;
    }

    // Step 4: Sandbox Agent prepares the code for safe rendering
    this.logger.log('Step 4: Running Sandbox Agent...');
    const sandboxResult = await this.sandboxAgent.prepareForSandbox(currentCode);
    agentResults.push(sandboxResult);
    agentChain.push(sandboxResult.agentName);

    const generationTimeMs = Date.now() - startTime;

    // Extract metadata from frontend agent (it has the AI response)
    const frontendMetadata = (frontendResult as any).metadata || {};

    const metadata: GenerationMetadata = {
      model: frontendMetadata.model || 'unknown',
      provider: frontendMetadata.provider || 'unknown',
      agentChain,
      tokensUsed: frontendMetadata.tokensUsed,
      generationTimeMs,
    };

    return {
      code: currentCode,
      compiledHtml: sandboxResult.output,
      metadata,
      agentResults,
    };
  }
}
