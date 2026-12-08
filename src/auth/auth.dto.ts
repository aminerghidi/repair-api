import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { Role } from '../users/user.entity';

export class RegisterDto {
  @IsEmail()
  email!: string;

  @IsString() @MinLength(6) @MaxLength(72)
  password!: string;

  @IsString() @IsNotEmpty()
  username!: string;

  @IsOptional() @IsEnum(Role)
  role?: Role;
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString() @IsNotEmpty()
  password!: string;
}