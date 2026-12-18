import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { EMAIL_JOBS, EMAIL_QUEUE } from './email.constants';
import { WelcomeEmailJob } from './email.type';

@Injectable()
export class EmailProducer {
  constructor(
    @InjectQueue(EMAIL_QUEUE)
    private readonly emailQueue: Queue<WelcomeEmailJob>,
  ) {}

  async sendWelcomeEmail(userId: string) {
    return this.emailQueue.add(
      EMAIL_JOBS.WELCOME,
      {
        userId,
      },
      {
        jobId: `welcome-${userId}`,
      },
    );
  }
}
