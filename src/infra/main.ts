import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import { ConfigService } from '@nestjs/config';
import type { Env } from './env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  const configService = app.get<ConfigService<Env>>(ConfigService);
  const port = configService.get<number>('PORT', { infer: true });

  await app.listen(port);
}
void bootstrap();
