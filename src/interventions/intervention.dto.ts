import { Type } from 'class-transformer';
import { ArrayNotEmpty, ArrayUnique, IsArray, IsInt, IsNotEmpty, IsString, Min, ValidateNested } from 'class-validator';

export class UsedPartDto {
  @IsInt()
  partId!: number;

  @IsInt() @Min(1)
  quantity!: number;
}

export class CreateInterventionDto {
  @IsString() @IsNotEmpty()
  description!: string;

  @IsInt()
  deviceId!: number;

  @IsArray() @ArrayNotEmpty() @ArrayUnique((p: UsedPartDto) => p.partId)
  @ValidateNested({ each: true })
  @Type(() => UsedPartDto)
  parts!: UsedPartDto[];
}