import {
  Body,
  Controller,
  HttpCode,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, timingSafeEqual } from 'node:crypto';
import { LoginDto } from './auth.dto.js';

// perbandingan waktu-konstan supaya tidak bocor lewat selisih waktu respons
function samaAman(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto) {
    const userBenar = this.config.getOrThrow<string>('ADMIN_USERNAME');
    const passBenar = this.config.getOrThrow<string>('ADMIN_PASSWORD');

    if (!samaAman(dto.username, userBenar) || !samaAman(dto.password, passBenar)) {
      throw new UnauthorizedException('Username atau password salah');
    }

    const accessToken = await this.jwt.signAsync({ sub: dto.username });
    return { access_token: accessToken };
  }
}