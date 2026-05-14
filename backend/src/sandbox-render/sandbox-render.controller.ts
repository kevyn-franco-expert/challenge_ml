import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SandboxRenderService } from './sandbox-render.service';

export class RenderSandboxDto {
  code: string;
  containerId?: string;
}

@ApiTags('sandbox')
@Controller('api/sandbox')
export class SandboxRenderController {
  constructor(private readonly sandboxService: SandboxRenderService) {}

  @Post('render')
  @ApiOperation({ summary: 'Render code in sandbox and return HTML payload' })
  async render(@Body() dto: RenderSandboxDto) {
    const html = this.sandboxService.compileToHtml(dto.code);
    return {
      html,
      containerId: dto.containerId || 'sandbox-container',
    };
  }
}
