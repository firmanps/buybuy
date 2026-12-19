import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PinoLogger } from 'nestjs-pino';
import { Resend } from 'resend';
import { registerOtpTemplate } from './templates/register-otp.template';

@Injectable()
export class EmailService {
  private readonly resend: Resend;
  private readonly from: string;

  constructor(
    private readonly config: ConfigService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(EmailService.name);

    this.resend = new Resend(this.config.getOrThrow<string>('RESEND_API_KEY'));

    this.from = this.config.getOrThrow<string>('RESEND_FROM');
  }

  async sendRegisterOtp(
    email: string,
    otp: string,
    expiresInMinutes: number,
  ): Promise<void> {
    const { data, error } = await this.resend.emails.send({
      from: this.from,
      to: [email],
      subject: 'Kode Verifikasi Akun Buybuy',
      html: registerOtpTemplate(otp, expiresInMinutes),
      text: `Kode verifikasi Buybuy Anda adalah ${otp}. Berlaku selama ${expiresInMinutes} menit.`,
    });

    if (error) {
      this.logger.error(
        {
          event: 'email.register_otp.failed',
          errorName: error.name,
        },
        'Failed to send registration OTP',
      );

      throw new Error('Failed to send registration OTP');
    }

    this.logger.info(
      {
        event: 'email.register_otp.accepted',
        emailId: data.id,
      },
      'Registration OTP accepted by Resend',
    );
  }
}
