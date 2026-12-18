import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { map, Observable } from 'rxjs';

interface SuccessResponse<T> {
  message: string;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  SuccessResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<SuccessResponse<T>>,
  ): Observable<unknown> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    return next.handle().pipe(
      map((result) => ({
        success: true,
        statusCode: response.statusCode,
        message: result.message,
        data: result.data,
        errors: null,
        timestamp: new Date().toISOString(),
        path: request.path,
      })),
    );
  }
}
