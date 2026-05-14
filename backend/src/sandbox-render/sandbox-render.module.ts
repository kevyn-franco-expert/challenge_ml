import { Module } from '@nestjs/common';
import { SandboxRenderController } from './sandbox-render.controller';
import { SandboxRenderService } from './sandbox-render.service';

@Module({
  controllers: [SandboxRenderController],
  providers: [SandboxRenderService],
})
export class SandboxRenderModule {}
