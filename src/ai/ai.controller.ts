import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { MenuDraftDto } from './menu-draft.dto.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('menu-draft')
  @HttpCode(200)
  buatDraf(@Body() dto: MenuDraftDto) {
    return this.aiService.buatDrafMenu(dto.teks);
  }
}