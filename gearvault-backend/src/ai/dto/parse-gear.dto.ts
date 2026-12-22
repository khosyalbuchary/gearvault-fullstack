import { IsString, MaxLength, MinLength } from 'class-validator';

export class ParseGearDto {
  @IsString()
  @MinLength(5, { message: 'Deskripsi gear minimal 5 karakter.' })
  @MaxLength(600, { message: 'Deskripsi gear maksimal 600 karakter.' })
  prompt!: string;
}
