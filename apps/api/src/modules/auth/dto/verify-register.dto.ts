import { IsNotEmpty, IsString, IsUUID, Matches } from 'class-validator';

export class VerifyRegisterDto {
  @IsUUID('4', {
    message: 'ID registrasi tidak valid',
  })
  registrationId: string;

  @IsString()
  @IsNotEmpty({
    message: 'Kode OTP wajib diisi',
  })
  @Matches(/^\d{6}$/, {
    message: 'Kode OTP harus terdiri dari 6 angka',
  })
  otp: string;
}
