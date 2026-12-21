import { Body, Controller, Header, HttpCode, Inject, NotFoundException, BadRequestException, Post, ServiceUnavailableException } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ApiExcludeController } from '@nestjs/swagger';
import { DraftDocumentaryService } from './draft-documentary.service';
import { publicReleaseEnabled, publicScenario, releasedAnswer } from './public-documentary.release';

@ApiExcludeController()
@Controller('ai/documentary')
export class PublicDocumentaryController {
  constructor(@Inject(DraftDocumentaryService) private readonly documentary: DraftDocumentaryService) {}

  @Post('answer')
  @HttpCode(200)
  @Header('Cache-Control','no-store')
  @Throttle({default:{limit:6,ttl:60000}})
  async answer(@Body() body: unknown) {
    if (!publicReleaseEnabled()) throw new NotFoundException();
    const scenario=publicScenario(body);
    if (!scenario) throw new BadRequestException('Unsupported guided scenario');
    try {
      return await releasedAnswer(this.documentary,scenario);
    } catch {
      throw new ServiceUnavailableException('Documentary resource unavailable');
    }
  }
}
