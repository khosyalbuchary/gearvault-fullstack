import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateGearDto } from './dto/create-gear.dto';
import { UpdateGearDto } from './dto/update-gear.dto';
import { Gear } from './entities/gear.entity';

@Injectable()
export class GearService {
  private gears: Gear[] = [
    {
      id: 1,
      name: 'Sony A7 IV',
      category: 'Camera',
      serialNumber: 'SN-A7IV-001',
      condition: 'Mint',
      price: 34000000,
    },
    {
      id: 2,
      name: 'DJI Ronin RS3',
      category: 'Stabilizer',
      serialNumber: 'SN-RS3-002',
      condition: 'Good',
      price: 7500000,
    },
  ];
  private nextId = 3;

  create(createGearDto: CreateGearDto): Gear {
    const isDuplicate = this.gears.some(
      (g) =>
        g.serialNumber.toLowerCase() ===
        createGearDto.serialNumber.toLowerCase(),
    );
    if (isDuplicate) {
      throw new ConflictException(
        `Serial number ${createGearDto.serialNumber} sudah terdaftar`,
      );
    }

    const newGear: Gear = {
      id: this.nextId++,
      ...createGearDto,
    };
    this.gears.push(newGear);
    return newGear;
  }

  findAll(): Gear[] {
    return this.gears;
  }

  findOne(id: number): Gear {
    const gear = this.gears.find((g) => g.id === id);
    if (!gear) {
      throw new NotFoundException(`Gear dengan ID ${id} tidak ditemukan`);
    }
    return gear;
  }

  update(id: number, updateGearDto: UpdateGearDto): Gear {
    const gear = this.findOne(id);

    if (updateGearDto.serialNumber) {
      const isDuplicate = this.gears.some(
        (g) =>
          g.id !== id &&
          g.serialNumber.toLowerCase() ===
            updateGearDto.serialNumber!.toLowerCase(),
      );
      if (isDuplicate) {
        throw new ConflictException(
          `Serial number ${updateGearDto.serialNumber} sudah digunakan gear lain`,
        );
      }
    }

    Object.assign(gear, updateGearDto);
    return gear;
  }

  remove(id: number) {
    const index = this.gears.findIndex((g) => g.id === id);
    if (index === -1) {
      throw new NotFoundException(`Gear dengan ID ${id} tidak ditemukan`);
    }
    const deleted = this.gears.splice(index, 1);
    return { message: 'Gear berhasil dihapus', data: deleted[0] };
  }
}