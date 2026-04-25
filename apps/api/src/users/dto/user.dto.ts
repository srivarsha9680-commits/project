import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';

enum Role {
  ADMIN = 'admin',
  CLEANER = 'cleaner',
}

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsEnum(Role)
  @IsOptional()
  role?: Role = Role.CLEANER;
}

export class UserResponseDto {
  id: string;
  email: string;
  role: string;
  tenantId: string;
  createdAt: Date;
}