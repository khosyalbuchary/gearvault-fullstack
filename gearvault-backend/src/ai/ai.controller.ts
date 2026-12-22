import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AiService } from './ai.service';
import { ParseGearDto } from './dto/parse-gear.dto';

@Controller('ai')
@UseGuards(AuthGuard('jwt'))
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-gear')
  parseGear(@Body() dto: ParseGearDto) {
    return this.aiService.parseGearFromPrompt(dto.prompt);
  }
}
