import { LabRagService } from './lab-rag.service';
import {
  Body,
  Controller,
  Get,
  Post,
  Header,
  HttpCode,
  UseGuards,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';

import { ApiExcludeController } from '@nestjs/swagger';

import {
  IsDefined,
  IsString,
  IsIn,
} from 'class-validator';

import { Throttle } from '@nestjs/throttler';

import { AiInternalGuard } from '../ai-internal.guard';

import {
  LabRetrievalClient,
} from './lab-retrieval.client';

const SCENARIOS = [
  'Q01', 'Q02', 'Q03',
  'Q04', 'Q05', 'Q06',
];

export class RetrievalSearchDto {
  @IsDefined()
  @IsString()
  @IsIn(SCENARIOS)
  scenario!: string;
}

@ApiExcludeController()
@Controller('ai/retrieval')
@UseGuards(AiInternalGuard)
@Throttle({
  default: {
    limit: 12,
    ttl: 60000,
  },
})
export class LabRetrievalController {

  private getClient(): LabRetrievalClient {

    if (
      process.env.AI_RETRIEVAL_LAB_ENABLED !== 'true' ||
      !['development', 'test'].includes(
        process.env.NODE_ENV ?? '',
      )
    ) {
      throw new NotFoundException();
    }

    const token =
      process.env.ECOROSE_RETRIEVAL_TOKEN ?? '';

    if (!/^[a-f0-9]{64}$/.test(token)) {
      throw new ServiceUnavailableException(
        'Retrieval unavailable.',
      );
    }

    return new LabRetrievalClient(token);
  }

  @Get('health')
  @Header('Cache-Control', 'no-store')
  async health() {

    const client = this.getClient();

    try {

      if (!(await client.health())) {
        throw new Error('Invalid retrieval health');
      }

      return {
        success: true,
        service: 'ecorose-retrieval',
        mode: 'synthetic-lab',
        status: 'ok',
        dimension: 384,
        activeRagAllowed: false,
        medicalValidation: false,
      };

    } catch {
      throw new ServiceUnavailableException(
        'Retrieval unavailable.',
      );
    }
  }

  @Post('context')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  async prepareContext(
    @Body() body: RetrievalSearchDto,
  ) {
    const client = this.getClient();

    const service = new LabRagService(client);

    return service.prepare(body.scenario);
  }

  @Post('search')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  async search(
    @Body() body: RetrievalSearchDto,
  ) {

    const client = this.getClient();

    try {
      return await client.search(body.scenario);

    } catch {
      throw new ServiceUnavailableException(
        'Retrieval unavailable.',
      );
    }
  }
}
