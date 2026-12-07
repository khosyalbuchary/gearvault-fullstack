import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateGearDto {
  @IsString()
  @IsNotEmpty({ message: 'Nama gear tidak boleh kosong' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Kategori tidak boleh kosong' })
  category: string;

  @IsString()
  @IsNotEmpty({ message: 'Serial number wajib diisi' })
  serialNumber: string;

  @IsString()
  @IsNotEmpty({ message: 'Kondisi wajib diisi' })
  condition: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'Harga harus berupa angka' })
  @Min(0, { message: 'Harga tidak boleh negatif' })
  price: number;
}