import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';

import type { Response } from 'express';

import {
  normalizeStatus,
  sendHttpError,
} from '../http/error-response';

@Catch()
export class GlobalHttpExceptionFilter
  implements ExceptionFilter
{
  catch(
    exception: unknown,
    host: ArgumentsHost,
  ): void {
    const response = host
      .switchToHttp()
      .getResponse<Response>();

    if (response.headersSent) {
      if (!response.writableEnded) {
        response.destroy();
      }

      return;
    }

    const statusCode =
      exception instanceof HttpException
        ? normalizeStatus(exception.getStatus())
        : 500;

    // Do not return or log raw exception messages.
    // They may contain personal or medical information.

    sendHttpError(response, statusCode);
  }
}