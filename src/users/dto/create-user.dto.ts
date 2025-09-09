import { IsEmail, IsOptional, IsString, MinLength } from "class-validator";
import { Role } from "src/auth/enum/roles.enum";

export class CreateUserDto {

    @IsString()
    readonly name: string

    @IsEmail()
    readonly email: string

    @IsString()
    @MinLength(6)
    readonly password: string | null

    @IsOptional()
    @IsString()
    readonly rol?: Role

    @IsOptional()
    readonly estado?: string

    @IsOptional()
    @IsString()
    readonly telefono?: string

    @IsOptional()
    @IsString()
    readonly direccion?: string

    @IsOptional()
    @IsString()
    readonly avatar?: string | null

}
