import { Module } from '@nestjs/common';
import { EmailModule } from 'src/infrastructure/email/email.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { OtpService } from './otp.service';

@Module({
  imports: [EmailModule],
  controllers: [AuthController],
  providers: [AuthService, OtpService],
})
export class AuthModule {}
