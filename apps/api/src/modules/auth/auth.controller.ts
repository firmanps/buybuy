import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Ip,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.OK)
  async register(@Body() dto: RegisterDto, @Ip() ip: string) {
    const result = await this.authService.register(dto, ip);

    return {
      message: 'Jika email dapat digunakan, kode verifikasi akan dikirim.',
      data: result,
    };
  }
}
