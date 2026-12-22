import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { HttpModule } from './http/http.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    HttpModule,
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'clean-arch',
    }),
  ],
})
export class AppModule {}
