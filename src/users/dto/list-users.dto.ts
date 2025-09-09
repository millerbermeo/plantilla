// users/dto/list-users.dto.ts
import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';
import { Role } from 'src/auth/enum/roles.enum';

export class ListUsersDto {
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  page: number = 1;

  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  limit: number = 10;

  @IsOptional()
  @IsString()
  search?: string; // buscar por nombre o email

  @IsOptional()
  @IsIn(Object.values(Role))
  rol?: Role;

  @IsOptional()
  @IsString()
  estado?: string; // "activo" | "inactivo" etc.

  @IsOptional()
  @IsIn(['id', 'name', 'email', 'rol', 'estado', 'createdAt'])
  sortBy?: 'id' | 'name' | 'email' | 'rol' | 'estado' | 'createdAt' = 'createdAt';

  @IsOptional()
  @IsIn(['ASC', 'DESC', 'asc', 'desc'])
  sortOrder?: 'ASC' | 'DESC' | 'asc' | 'desc' = 'DESC';
}
