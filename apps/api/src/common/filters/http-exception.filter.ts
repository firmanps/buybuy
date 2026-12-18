import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = 'Internal server error';
    let errors: string[] | null = null;

    if (status >= 500) {
      this.logger.error(
        `${request.method} ${request.path} - ${status}`,
        exception instanceof Error ? exception.stack : undefined,
      );
    } else if (exception instanceof HttpException) {
      const body = exception.getResponse();
      const detail =
        typeof body === 'string'
          ? body
          : 'message' in body
            ? body.message
            : null;

      message = typeof detail === 'string' ? detail : exception.message;
      if (
        status === 400 &&
        Array.isArray(detail) &&
        detail.every((item) => typeof item === 'string')
      ) {
        message = 'Validasi gagal';
        errors = detail;
      }
    }

    response.status(status).json({
      success: false,
      statusCode: status,
      message,
      data: null,
      errors,
      timestamp: new Date().toISOString(),
      path: request.path,
    });
  }
}
