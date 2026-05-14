import { Module } from '@nestjs/common';
import { AiModule } from '../ai/ai.module';
import { FrontendAgentService } from './frontend/frontend-agent.service';
import { BackendAgentService } from './backend/backend-agent.service';
import { QaAgentService } from './qa/qa-agent.service';
import { SandboxAgentService } from './sandbox/sandbox-agent.service';
import { AgentOrchestratorService } from './agent-orchestrator.service';

@Module({
  imports: [AiModule],
  providers: [
    FrontendAgentService,
    BackendAgentService,
    QaAgentService,
    SandboxAgentService,
    AgentOrchestratorService,
  ],
  exports: [AgentOrchestratorService],
})
export class AgentsModule {}
