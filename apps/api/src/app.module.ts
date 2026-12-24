import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { HealthModule } from './modules/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { RedisModule } from './redis/redis.module';
import { DatabaseModule } from './database/database.module';
import { RedisThrottlerGuard } from './redis/redis-throttler.guard';
@Module({ imports: [ConfigModule.forRoot({ isGlobal: true }), RedisModule, DatabaseModule, AuthModule, HealthModule], providers: [{ provide: APP_GUARD, useClass: RedisThrottlerGuard }] })
export class AppModule {}
