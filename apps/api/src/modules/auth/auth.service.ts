import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import { PinoLogger } from 'nestjs-pino';
import { randomUUID } from 'node:crypto';
import { EmailService } from 'src/infrastructure/email/email.service';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { REGISTER_OTP } from './constants/auth.constant';
import { RegisterDto } from './dto/register.dto';
import { OtpService } from './otp.service';
import { PendingRegister } from './types/pending-register.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly emailService: EmailService,
    private readonly otpService: OtpService,
  ) {
    this.logger.setContext(AuthService.name);
  }

  async register(dto: RegisterDto, ip: string) {
    const { name, email, password } = dto;

    const registrationId = randomUUID();
    const allowed = await this.otpService.acquireRegisterCooldown(
      email,
      ip,
      registrationId,
    );

    if (!allowed) {
      throw new HttpException(
        'Tunggu sebelum meminta kode verifikasi baru',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const result = {
      registrationId,
      expiresIn: REGISTER_OTP.TTL,
      resendAfter: REGISTER_OTP.RESEND_COOLDOWN,
    };
    const [existingUser, passwordHash] = await Promise.all([
      this.prisma.user.findUnique({ where: { email }, select: { id: true } }),
      argon2.hash(password, { type: argon2.argon2id }),
    ]);

    // Keep the public response identical without issuing an OTP for an existing account.
    if (existingUser) return result;

    const otp = this.otpService.generate();

    const otpHash = this.otpService.hash(registrationId, otp);

    const pendingRegister: PendingRegister = {
      registrationId,
      name,
      email,
      passwordHash,
      otpHash,
      attempts: 0,
    };

    const saved = await this.otpService.saveIfCurrent(pendingRegister);
    if (!saved) {
      throw new ConflictException(
        'Permintaan registrasi ini sudah tidak berlaku',
      );
    }

    try {
      await this.emailService.sendRegisterOtp(
        email,
        otp,
        REGISTER_OTP.TTL / 60,
      );
    } catch {
      try {
        await this.otpService.deleteIfCurrent(email, registrationId);
      } catch {
        this.logger.error(
          { event: 'user.register.cleanup_failed' },
          'Failed to remove pending registration',
        );
      }

      throw new ServiceUnavailableException(
        'Gagal mengirim kode verifikasi. Silakan coba kembali',
      );
    }

    return result;
  }

  async verifyRegister() {}

  async resendOtp() {}
}
