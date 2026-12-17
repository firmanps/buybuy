import type { ConfigService } from '@nestjs/config';
import type { Params } from 'nestjs-pino';
import { randomUUID } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

export function loggerConfig(config: ConfigService): Params {
  const environment = config.get<string>('NODE_ENV', 'development');
  const isDevelopment = environment === 'development';

  return {
    pinoHttp: {
      level: config.get<string>('LOG_LEVEL', isDevelopment ? 'debug' : 'info'),

      base: {
        service: config.get<string>('APP_NAME', 'api'),
        environment,
      },

      genReqId: (_req, res) => {
        const requestId = randomUUID();

        res.setHeader('X-Request-Id', requestId);

        return requestId;
      },

      customAttributeKeys: {
        reqId: 'requestId',
      },

      quietReqLogger: true,
      quietResLogger: false,
      wrapSerializers: false,

      serializers: {
        req: (req: IncomingMessage) => ({
          method: req.method,
          url: req.url?.split('?')[0],
        }),

        res: (res: ServerResponse) => ({
          statusCode: res.statusCode,
        }),
      },

      redact: {
        paths: [
          'req.headers.authorization',
          'req.headers.cookie',
          'password',
          'accessToken',
          'refreshToken',
          'otp',
          '*.password',
          '*.accessToken',
          '*.refreshToken',
          '*.otp',
        ],
        censor: '[REDACTED]',
      },

      customLogLevel: (_req, res, error) => {
        if (error || res.statusCode >= 500) return 'error';
        if (res.statusCode >= 400) return 'warn';

        return 'info';
      },

      transport: isDevelopment
        ? {
            target: 'pino-pretty',
            options: {
              colorize: true,
              translateTime: 'SYS:standard',
              ignore: 'pid,hostname',
            },
          }
        : undefined,
    },
  };
}
