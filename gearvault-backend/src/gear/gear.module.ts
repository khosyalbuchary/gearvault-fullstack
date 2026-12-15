import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GearController } from './gear.controller';
import { GearService } from './gear.service';

@Module({
  controllers: [GearController],
  providers: [GearService, PrismaService],
})
export class GearModule {}
