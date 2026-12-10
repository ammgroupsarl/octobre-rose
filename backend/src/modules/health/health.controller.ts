import { Controller, Get } from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiResponse,
} from '@nestjs/swagger';

import {
  HealthResponseDto,
} from './health-response.dto';

import {
  ApiErrorDto,
} from '../../common/swagger/api-error.dto';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({
    summary: 'Check backend availability',
    description:
      'Returns the current operational status of the API.',
  })
  @ApiOkResponse({
    type: HealthResponseDto,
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
  getHealth(): HealthResponseDto {
    return {
      status: 'ok',
      service: 'ecorose-backend',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
    };
  }
}