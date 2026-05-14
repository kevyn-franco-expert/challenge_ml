import { Injectable, Logger, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { GenerateUiDto, RegenerateUiDto } from './dto/generate-ui.dto';
import { GeneratedUiResponse } from '../common/types/generated-ui.types';
import { AgentOrchestratorService } from '../agents/agent-orchestrator.service';

@Injectable()
export class GenerateUiService {
  private readonly logger = new Logger(GenerateUiService.name);
  private history: GeneratedUiResponse[] = [];

  constructor(private readonly orchestrator: AgentOrchestratorService) {}

  async generate(dto: GenerateUiDto): Promise<GeneratedUiResponse> {
    if (!dto.prompt || dto.prompt.trim().length === 0) {
      throw new BadRequestException('Prompt cannot be empty');
    }

    this.logger.log(`Generating UI for prompt: "${dto.prompt}"`);

    try {
      const enhancedPrompt = dto.style 
        ? `${dto.prompt}. Style: ${dto.style}.`
        : dto.prompt;

      const result = await this.orchestrator.generateLandingPage(dto.prompt, dto.style);

      const response: GeneratedUiResponse = {
        id: uuidv4(),
        prompt: dto.prompt,
        code: result.code,
        compiledHtml: result.compiledHtml,
        metadata: result.metadata,
        createdAt: new Date().toISOString(),
      };

      // Store in history
      this.history.unshift(response);
      
      // Keep only last 50 items
      if (this.history.length > 50) {
        this.history = this.history.slice(0, 50);
      }

      this.logger.log(`UI generated successfully: ${response.id}`);
      return response;
    } catch (error) {
      this.logger.error('Failed to generate UI', error);
      throw new InternalServerErrorException(`UI generation failed: ${error.message}`);
    }
  }

  async regenerate(dto: RegenerateUiDto): Promise<GeneratedUiResponse> {
    if (!dto.prompt || dto.prompt.trim().length === 0) {
      throw new BadRequestException('Prompt cannot be empty');
    }

    const enhancedPrompt = dto.variationHint
      ? `${dto.prompt}. Variation: ${dto.variationHint}.`
      : `${dto.prompt}. Generate a different variation.`;

    this.logger.log(`Regenerating UI with variation: "${enhancedPrompt}"`);

    return this.generate({
      prompt: enhancedPrompt,
    });
  }

  async getHistory(): Promise<GeneratedUiResponse[]> {
    return this.history;
  }

  async getById(id: string): Promise<GeneratedUiResponse | null> {
    return this.history.find((item) => item.id === id) || null;
  }
}
