import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import type { Job } from 'bullmq';
import { EMAIL_JOBS, EMAIL_QUEUE } from './email.constants';
import { WelcomeEmailJob } from './email.type';

@Processor(EMAIL_QUEUE)
export class EmailProcessor extends WorkerHost {
  private readonly logger = new Logger(EmailProcessor.name);

  async process(job: Job<WelcomeEmailJob>): Promise<void> {
    switch (job.name) {
      case EMAIL_JOBS.WELCOME:
        await this.sendWelcomeEmail(job.data);
        break;

      default:
        throw new Error(`Unknown job: ${job.name}`);
    }
  }

  private async sendWelcomeEmail(data: WelcomeEmailJob): Promise<void> {
    this.logger.log(`Memproses welcome email user ${data.userId}`);

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 3000);
    });

    this.logger.log(`Welcome email selesai untuk user ${data.userId}`);
  }
}
