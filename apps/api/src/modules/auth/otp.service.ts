import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash, createHmac, randomInt } from 'node:crypto';
import { RedisService } from '../../infrastructure/redis/redis.service';
import { REGISTER_OTP } from './constants/auth.constant';
import type { PendingRegister } from './types/pending-register.type';

@Injectable()
export class OtpService {
  constructor(
    private readonly config: ConfigService,
    private readonly redis: RedisService,
  ) {}

  getRegisterKeys(email: string) {
    const hash = createHash('sha256')
      .update(email.trim().toLowerCase())
      .digest('hex');

    return {
      cooldown: `auth:register:cooldown:${hash}`,
      pending: `auth:register:pending:${hash}`,
      requests: `auth:register:requests:${hash}`,
    };
  }

  async acquireRegisterCooldown(
    email: string,
    ip: string,
    registrationId: string,
  ): Promise<boolean> {
    const { cooldown, requests } = this.getRegisterKeys(email);
    const ipHash = createHash('sha256').update(ip).digest('hex');

    // Count every attempt per IP, but only admitted requests per email.
    const result = await this.redis.getClient().eval(
      `
        local ipCount = redis.call('INCR', KEYS[1])
        if ipCount == 1 then redis.call('EXPIRE', KEYS[1], ARGV[2]) end
        if ipCount > tonumber(ARGV[1]) then return 0 end

        local emailCount = tonumber(redis.call('GET', KEYS[2]) or '0')
        if emailCount >= tonumber(ARGV[3]) then return 0 end
        if not redis.call('SET', KEYS[3], ARGV[5], 'EX', ARGV[6], 'NX') then
          return 0
        end
        if redis.call('INCR', KEYS[2]) == 1 then
          redis.call('EXPIRE', KEYS[2], ARGV[4])
        end
        return 1
      `,
      3,
      `auth:register:ip:${ipHash}`,
      requests,
      cooldown,
      REGISTER_OTP.IP_LIMIT,
      REGISTER_OTP.IP_WINDOW,
      REGISTER_OTP.EMAIL_LIMIT,
      REGISTER_OTP.EMAIL_WINDOW,
      registrationId,
      REGISTER_OTP.RESEND_COOLDOWN,
    );

    return result === 1;
  }

  async saveIfCurrent(data: PendingRegister): Promise<boolean> {
    const keys = this.getRegisterKeys(data.email);
    const result = await this.redis.getClient().eval(
      `
        if redis.call('GET', KEYS[1]) ~= ARGV[1] then return 0 end
        redis.call('SET', KEYS[2], ARGV[2], 'EX', ARGV[3])
        return 1
      `,
      2,
      keys.cooldown,
      keys.pending,
      data.registrationId,
      JSON.stringify(data),
      REGISTER_OTP.TTL,
    );

    return result === 1;
  }

  async deleteIfCurrent(email: string, registrationId: string): Promise<void> {
    const { pending } = this.getRegisterKeys(email);
    await this.redis.getClient().eval(
      `
        local raw = redis.call('GET', KEYS[1])
        if not raw or cjson.decode(raw).registrationId ~= ARGV[1] then
          return 0
        end
        return redis.call('DEL', KEYS[1])
      `,
      1,
      pending,
      registrationId,
    );
  }

  generate(): string {
    const length = REGISTER_OTP.LENGTH;

    return randomInt(0, 10 ** length)
      .toString()
      .padStart(length, '0');
  }

  hash(registrationId: string, otp: string): string {
    const secret = this.config.getOrThrow<string>('OTP_SECRET');

    return createHmac('sha256', secret)
      .update(`register:${registrationId}:${otp}`)
      .digest('hex');
  }
}
