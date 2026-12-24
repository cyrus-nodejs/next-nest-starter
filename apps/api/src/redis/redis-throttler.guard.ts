import { CanActivate, ExecutionContext, Injectable, TooManyRequestsException } from '@nestjs/common';
import { RedisService } from './redis.service';

/** Fixed-window distributed limiter. Lua keeps increment + expiry atomic across API replicas. */
@Injectable()
export class RedisThrottlerGuard implements CanActivate {
  constructor(private readonly redis: RedisService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<{ ip?: string; route?: { path?: string }; method?: string }>();
    const limit = Number(process.env.RATE_LIMIT_MAX ?? 120);
    const ttl = Number(process.env.RATE_LIMIT_TTL_MS ?? 60_000);
    const bucket = Math.floor(Date.now() / ttl);
    const key = `rate:${req.ip ?? 'unknown'}:${req.method ?? 'GET'}:${req.route?.path ?? 'global'}:${bucket}`;
    const count = Number(await this.redis.raw.eval(
      "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('PEXPIRE',KEYS[1],ARGV[1]) end; return n",
      1, key, ttl,
    ));
    if (count > limit) throw new TooManyRequestsException({ statusCode: 429, message: 'Rate limit exceeded', retryAfterMs: ttl - (Date.now() % ttl) });
    return true;
  }
}
