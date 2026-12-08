import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreatePartDto {
  @IsString() @IsNotEmpty()
  name!: string;

  @IsInt() @Min(0)
  stock!: number;

  @IsNumber() @Min(0)
  price!: number;
}

export class UpdatePartDto extends PartialType(CreatePartDto) {}