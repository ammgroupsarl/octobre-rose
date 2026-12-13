import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

import { timingSafeEqual } from 'node:crypto';

import {
  AI_INTERNAL_CONFIG,
  AiInternalConfig,
} from './ai-internal.config';

@Injectable()
export class AiInternalGuard implements CanActivate {
  constructor(
    @Inject(AI_INTERNAL_CONFIG)
    private readonly config: AiInternalConfig,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    if (!this.config.enabled) {
      throw new NotFoundException();
    }

    const request = context.switchToHttp().getRequest();

    if (
      !['127.0.0.1', '::1', '::ffff:127.0.0.1']
        .includes(request.socket?.remoteAddress)
    ) {
      throw new NotFoundException();
    }

    const authorization = request.headers.authorization;

    if (
      typeof authorization !== 'string' ||
      !/^Bearer [a-f0-9]{64}$/.test(authorization)
    ) {
      throw new UnauthorizedException();
    }

    const supplied = Buffer.from(authorization.slice(7), 'hex');
    const expected = Buffer.from(this.config.token, 'hex');

    if (
      supplied.length !== expected.length ||
      !timingSafeEqual(supplied, expected)
    ) {
      throw new UnauthorizedException();
    }

    return true;
  }
}
