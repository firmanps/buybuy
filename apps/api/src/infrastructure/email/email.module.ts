import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { EMAIL_QUEUE } from './email.constants';
import { EmailProcessor } from './email.processor';
import { EmailProducer } from './email.producer';
import { EmailService } from './email.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: EMAIL_QUEUE,
    }),
  ],
  providers: [EmailProducer, EmailProcessor, EmailService],
  exports: [EmailProducer, EmailService],
})
export class EmailModule {}
