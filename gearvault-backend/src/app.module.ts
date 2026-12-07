import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GearModule } from './gear/gear.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, GearModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}