import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateMenuDto {
  @IsString()
  nama: string;

  @IsInt()
  @Min(1)
  harga: number;

  @IsString()
  kategori: string;

  @IsOptional()
  @IsString()
  deskripsi?: string;
}

export class UpdateMenuDto {
  @IsOptional()
  @IsString()
  nama?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  harga?: number;

  @IsOptional()
  @IsString()
  kategori?: string;

  @IsOptional()
  @IsString()
  deskripsi?: string;
}
