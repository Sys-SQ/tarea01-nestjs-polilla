import { IsDate, IsDateString, IsOptional, IsString, MinLength } from "class-validator";

export class CreateEstudianteDto {


    @IsString({ message: 'El nombre debe ser una cadena de texto' })
    @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
    nombre: string;

    @IsString({ message: 'El apellido debe ser una cadena de texto' })
    @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
    apellido: string;

    @IsOptional()
    @IsDateString()
    fechaNacimiento: Date;

}
