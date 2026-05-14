import { IsNotEmpty, IsString, IsOptional, IsNumber, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GenerateUiDto {
  @ApiProperty({
    description: 'User prompt describing the desired UI',
    example: 'Create a landing page for an AI course for entrepreneurs',
  })
  @IsNotEmpty()
  @IsString()
  prompt: string;

  @ApiPropertyOptional({
    description: 'Optional style preference',
    example: 'modern dark',
  })
  @IsOptional()
  @IsString()
  style?: string;

  @ApiPropertyOptional({
    description: 'Temperature for AI generation (0-2)',
    example: 0.7,
    minimum: 0,
    maximum: 2,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(2)
  temperature?: number;
}

export class RegenerateUiDto {
  @ApiProperty({
    description: 'Original prompt to regenerate',
    example: 'Create a landing page for an AI course for entrepreneurs',
  })
  @IsNotEmpty()
  @IsString()
  prompt: string;

  @ApiPropertyOptional({
    description: 'Additional instructions for variation',
    example: 'Make it more minimalist',
  })
  @IsOptional()
  @IsString()
  variationHint?: string;
}
