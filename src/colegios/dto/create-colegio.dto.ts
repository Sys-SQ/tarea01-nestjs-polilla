import { IsNumber, IsOptional, IsPositive, IsString, MinLength } from "class-validator";

export class CreateColegioDto {

    @IsString({ message: 'El nombre debe ser una cadena de texto' })
    @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
    nombre: string;

    @IsOptional()
    @IsString({ message: 'La dirección debe ser una cadena de texto' })
    direccion: string;

    @IsNumber({}, { message: 'La capacidad debe ser un número' })
    @IsPositive({ message: 'La capacidad debe ser un número positivo' })
    capacidad: number;
}
