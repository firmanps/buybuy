import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PinoLogger } from 'nestjs-pino';
import * as request from 'supertest';
import type { App } from 'supertest/types';
import { ResponseInterceptor } from '../src/common/interceptors/response.interceptor';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter';
import { AuthController } from '../src/modules/auth/auth.controller';
import { AuthService } from '../src/modules/auth/auth.service';
import { OtpService } from '../src/modules/auth/otp.service';
import { PrismaService } from '../src/infrastructure/prisma/prisma.service';
import { EmailService } from '../src/infrastructure/email/email.service';

jest.mock('../src/infrastructure/prisma/prisma.service', () => ({
  PrismaService: class {},
}));
jest.mock('../src/infrastructure/email/email.service', () => ({
  EmailService: class {},
}));
jest.mock('../src/modules/auth/otp.service', () => ({
  OtpService: class {},
}));

interface RegisterResponse {
  message: string;
  data: Awaited<ReturnType<AuthService['register']>>;
}

describe('POST /auth/register', () => {
  let app: INestApplication<App>;
  const findUnique = jest.fn();
  const sendRegisterOtp = jest.fn();
  const otp = {
    acquireRegisterCooldown: jest.fn<
      Promise<boolean>,
      [string, string, string]
    >(),
    generate: () => '001234',
    hash: () => 'otp-digest',
    saveIfCurrent: jest.fn(),
    deleteIfCurrent: jest.fn(),
  };
  const input = {
    name: '  Muhammad Fian ',
    email: '  FIAN@example.com ',
    password: 'Example123!',
  };
  const register = () =>
    request(app.getHttpServer()).post('/auth/register').send(input);

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        AuthService,
        {
          provide: PinoLogger,
          useValue: { setContext: jest.fn(), error: jest.fn() },
        },
        { provide: PrismaService, useValue: { user: { findUnique } } },
        { provide: EmailService, useValue: { sendRegisterOtp } },
        { provide: OtpService, useValue: otp },
      ],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );
    app.useGlobalInterceptors(new ResponseInterceptor());
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  });

  beforeEach(() => {
    jest.clearAllMocks();
    otp.acquireRegisterCooldown.mockResolvedValue(true);
    otp.saveIfCurrent.mockResolvedValue(true);
    findUnique.mockResolvedValue(null);
  });

  afterAll(async () => {
    await app.close();
  });

  it('normalizes the input and returns only registration metadata', async () => {
    const response = await register().expect(200);
    expect(response.body).toMatchObject({ success: true, statusCode: 200 });
    const { data } = response.body as RegisterResponse;
    expect(data).toEqual({
      registrationId: expect.any(String) as unknown,
      expiresIn: 300,
      resendAfter: 60,
    });
    expect(otp.acquireRegisterCooldown).toHaveBeenCalledWith(
      'fian@example.com',
      expect.any(String),
      data.registrationId,
    );
    expect(otp.saveIfCurrent).toHaveBeenCalledWith({
      name: 'Muhammad Fian',
      email: 'fian@example.com',
      registrationId: data.registrationId,
      passwordHash: expect.stringMatching(/^\$argon2id\$/) as unknown,
      otpHash: 'otp-digest',
      attempts: 0,
    });
    expect(sendRegisterOtp).toHaveBeenCalledWith(
      'fian@example.com',
      '001234',
      5,
    );
  });

  it('rejects unsupported fields before consuming quota', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ ...input, role: 'OWNER' })
      .expect(400);
    expect(otp.acquireRegisterCooldown).not.toHaveBeenCalled();
  });

  it('stops before lookup when throttled', async () => {
    otp.acquireRegisterCooldown.mockResolvedValueOnce(false);
    await register().expect(429);
    expect(findUnique).not.toHaveBeenCalled();
    expect(sendRegisterOtp).not.toHaveBeenCalled();
  });

  it('keeps the same public response for existing accounts without sending OTP', async () => {
    const fresh = (await register().expect(200)).body as RegisterResponse;
    jest.clearAllMocks();
    findUnique.mockResolvedValueOnce({ id: 'existing' });
    const existing = (await register().expect(200)).body as RegisterResponse;
    expect(existing.message).toEqual(fresh.message);
    expect(existing.data).toEqual({
      ...fresh.data,
      registrationId: expect.any(String) as unknown,
    });
    expect(otp.saveIfCurrent).not.toHaveBeenCalled();
    expect(sendRegisterOtp).not.toHaveBeenCalled();
  });

  it('skips delivery if the request lost its cooldown', async () => {
    otp.saveIfCurrent.mockResolvedValueOnce(false);
    await register().expect(409);
    expect(sendRegisterOtp).not.toHaveBeenCalled();
  });

  it('returns 503 even if cleanup fails after a delivery error', async () => {
    sendRegisterOtp.mockRejectedValueOnce(new Error('delivery'));
    otp.deleteIfCurrent.mockRejectedValueOnce(new Error('redis'));
    await register().expect(503);
    expect(otp.deleteIfCurrent).toHaveBeenCalledWith(
      'fian@example.com',
      otp.acquireRegisterCooldown.mock.calls[0][2],
    );
  });
});
