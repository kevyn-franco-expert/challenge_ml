import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  HttpCode,
  HttpStatus,
  UseFilters,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GenerateUiService } from './generate-ui.service';
import { GenerateUiDto, RegenerateUiDto } from './dto/generate-ui.dto';
import { GeneratedUiResponse } from '../common/types/generated-ui.types';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';

@ApiTags('generate-ui')
@Controller('api/generate-ui')
@UseFilters(HttpExceptionFilter)
export class GenerateUiController {
  constructor(private readonly generateUiService: GenerateUiService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Generate UI from prompt using multi-agent pipeline' })
  @ApiResponse({
    status: 201,
    description: 'UI generated successfully',
    schema: {
      example: {
        id: '550e8400-e29b-41d4-a716-446655440000',
        prompt: 'Create a landing page for an AI course',
        code: 'export default function GeneratedPage() { ... }',
        compiledHtml: '<!DOCTYPE html>...',
        metadata: {
          model: 'gpt-4o-mini',
          provider: 'openai',
          agentChain: ['frontend-agent', 'backend-agent', 'qa-agent', 'sandbox-agent'],
          generationTimeMs: 3420,
        },
        createdAt: '2026-05-13T16:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Invalid request' })
  @ApiResponse({ status: 500, description: 'Generation failed' })
  async generate(@Body() dto: GenerateUiDto): Promise<GeneratedUiResponse> {
    return this.generateUiService.generate(dto);
  }

  @Post('regenerate')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Regenerate UI with optional variation' })
  async regenerate(@Body() dto: RegenerateUiDto): Promise<GeneratedUiResponse> {
    return this.generateUiService.regenerate(dto);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get generation history' })
  async getHistory(): Promise<GeneratedUiResponse[]> {
    return this.generateUiService.getHistory();
  }

  @Get('history/:id')
  @ApiOperation({ summary: 'Get a specific generation by ID' })
  async getById(@Param('id') id: string): Promise<GeneratedUiResponse | null> {
    return this.generateUiService.getById(id);
  }
}
