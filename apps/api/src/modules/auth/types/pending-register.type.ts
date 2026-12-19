export interface PendingRegister {
  registrationId: string;
  name: string;
  email: string;
  passwordHash: string;
  otpHash: string;
  attempts: number;
}
