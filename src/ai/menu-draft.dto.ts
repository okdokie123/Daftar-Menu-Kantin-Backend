import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class MenuDraftDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'teks harus berupa teks' })
  @IsNotEmpty({ message: 'teks tidak boleh kosong' })
  @MaxLength(200, { message: 'teks maksimal 200 karakter' })
  teks: string;
}