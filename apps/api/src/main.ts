import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.useLogger(app.get(Logger));

  const configservice = app.get(ConfigService);
  const port = Number(configservice.get<number>('PORT') ?? 3000);

  app.enableShutdownHooks();

  await app.listen(port);
}
bootstrap().catch((error: unknown) => {
  console.error('Gagal menjalankan API', error);
  process.exitCode = 1;
});
