import { Controller, Get } from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiResponse,
} from '@nestjs/swagger';

import { AiStatusDto } from './ai-status.dto';

import {
  ApiErrorDto,
} from '../../common/swagger/api-error.dto';

@ApiTags('AI')
@Controller('ai')
export class AiController {
  @Get('status')
  @ApiOperation({
    summary: 'Check AI availability',
    description:
      'Reports AI configuration without exposing secrets.',
  })
  @ApiOkResponse({
    type: AiStatusDto,
  })
  @ApiResponse({
    status: 429,
    description: 'Too many requests',
    type: ApiErrorDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal error',
    type: ApiErrorDto,
  })
  getStatus(): AiStatusDto {
    return {
      service: 'ecorose-ai',
      version: '0.1.0',
      status: 'disabled',
      provider: null,
      rag: false,
      medicalValidation: false,
      acceptsPatientData: false,
    };
  }
}