import { Body, Controller, Header, HttpCode, NotFoundException, BadRequestException, Post, ServiceUnavailableException } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ApiExcludeController } from '@nestjs/swagger';
import { enabled, parseQuery, searchReviewed } from './reviewed-public.release';

@ApiExcludeController()
@Controller('ai/documentary')
export class ReviewedPublicController {
  @Post('search')
  @HttpCode(200)
  @Header('Cache-Control','no-store')
  @Throttle({default:{limit:12,ttl:60000}})
  async search(@Body() body:unknown) {
    if(!enabled()) throw new NotFoundException();
    const q=parseQuery(body);
    if(!q) throw new BadRequestException('Unsupported guided request');
    try { return await searchReviewed(q); }
    catch { throw new ServiceUnavailableException('Documentary resource unavailable'); }
  }
}
