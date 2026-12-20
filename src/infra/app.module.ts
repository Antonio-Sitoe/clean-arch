import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { CreateAccountController } from './http/controllers/create-account.controller';
import { AuthenticateController } from './http/controllers/authenticate.controller';
import { CreateQuestionController } from './http/controllers/create-question.controller';
import { FetchRecentQuestionsController } from './http/controllers/fetch-recent-question.controller';
import { DatabaseModule } from './database/database.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    DatabaseModule,
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'clean-arch',
    }),
  ],
  controllers: [
    CreateAccountController,
    AuthenticateController,
    CreateQuestionController,
    FetchRecentQuestionsController,
  ],
  providers: [],
})
export class AppModule {}
