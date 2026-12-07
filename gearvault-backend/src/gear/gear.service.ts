import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGearDto } from './dto/create-gear.dto';
import { UpdateGearDto } from './dto/update-gear.dto';

@Injectable()
export class GearService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createGearDto: CreateGearDto) {
    const existing = await this.prisma.gear.findUnique({
      where: { serialNumber: createGearDto.serialNumber },
    });

    if (existing) {
      throw new ConflictException(
        `Serial number ${createGearDto.serialNumber} sudah terdaftar`,
      );
    }

    return this.prisma.gear.create({
      data: createGearDto,
    });
  }

  async findAll() {
    return this.prisma.gear.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    const gear = await this.prisma.gear.findUnique({
      where: { id },
    });

    if (!gear) {
      throw new NotFoundException(`Gear dengan ID ${id} tidak ditemukan`);
    }

    return gear;
  }

  async update(id: number, updateGearDto: UpdateGearDto) {
    await this.findOne(id);

    if (updateGearDto.serialNumber) {
      const duplicate = await this.prisma.gear.findFirst({
        where: {
          serialNumber: updateGearDto.serialNumber,
          NOT: { id },
        },
      });

      if (duplicate) {
        throw new ConflictException(
          `Serial number ${updateGearDto.serialNumber} sudah digunakan gear lain`,
        );
      }
    }

    return this.prisma.gear.update({
      where: { id },
      data: updateGearDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    const deleted = await this.prisma.gear.delete({
      where: { id },
    });

    return {
      message: 'Gear berhasil dihapus dari database',
      data: deleted,
    };
  }
}