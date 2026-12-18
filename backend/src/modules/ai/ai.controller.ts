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
  @Get('guide')
  getGuide() {
    return {
      service: 'ecorose-ai',
      version: '0.1.0',
      mode: 'guided-navigation',
      medicalValidation: false,
      acceptsPatientData: false,
      generativeAiEnabled: false,
      options: [
        {
          id: 'information',
          label: "Comprendre les cancers",
          url: '/cancers.html',
        },
        {
          id: 'prevention',
          label: 'Prevention et depistage',
          url: '/prevention.html',
        },
        {
          id: 'orientation',
          label: 'Trouver des soins',
          url: '/orientation.html',
        },
        {
          id: 'consultation',
          label: 'Preparer ma consultation',
          url: '/preparer-consultation.html',
        },
        {
          id: 'support',
          label: 'Trouver du soutien',
          url: '/soutien.html',
        },
      ],
    };
  }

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