import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { AuthTokenService } from './auth-token.service';
import { DatabaseModule } from '../../database/database.module';
@Module({ imports: [DatabaseModule, JwtModule.register({ secret: process.env.JWT_ACCESS_SECRET, signOptions: { expiresIn: '15m' } })], providers: [JwtAuthGuard, RolesGuard, AuthTokenService], exports: [JwtModule, JwtAuthGuard, RolesGuard, AuthTokenService] })
export class AuthModule {}
