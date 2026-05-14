import { Module } from '@nestjs/common';
import { GenerateUiController } from './generate-ui.controller';
import { GenerateUiService } from './generate-ui.service';
import { AgentsModule } from '../agents/agents.module';

@Module({
  imports: [AgentsModule],
  controllers: [GenerateUiController],
  providers: [GenerateUiService],
  exports: [GenerateUiService],
})
export class GenerateUiModule {}
