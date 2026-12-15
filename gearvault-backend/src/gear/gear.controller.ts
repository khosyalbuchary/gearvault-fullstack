import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateGearDto } from './dto/create-gear.dto';
import { UpdateGearDto } from './dto/update-gear.dto';
import { GearService } from './gear.service';

@UseGuards(JwtAuthGuard)
@Controller('gear')
export class GearController {
  constructor(private readonly gearService: GearService) {}

  @Get()
  findAll() {
    return this.gearService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.gearService.findOne(id);
  }

  @Post()
  create(@Body() createGearDto: CreateGearDto) {
    return this.gearService.create(createGearDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGearDto: UpdateGearDto,
  ) {
    return this.gearService.update(id, updateGearDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.gearService.remove(id);
  }
}
