import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GenerateUiModule } from './generate-ui/generate-ui.module';
import { AiModule } from './ai/ai.module';
import { AgentsModule } from './agents/agents.module';
import { SandboxRenderModule } from './sandbox-render/sandbox-render.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AiModule,
    AgentsModule,
    GenerateUiModule,
    SandboxRenderModule,
  ],
})
export class AppModule {}
