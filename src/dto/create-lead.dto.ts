import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsNumber, IsDateString } from 'class-validator';

export class CreateLeadDto {
  @ApiPropertyOptional({ description: 'ID de ALAS', example: 12345 })
  @IsNumber()
  @IsOptional()
  idAlas?: number;

  @ApiPropertyOptional({ description: 'Fecha del registro', example: '2025-01-31' })
  @IsOptional()
  fecha?: string;

  @ApiPropertyOptional({ description: 'Nombre', example: 'Juan' })
  @IsString()
  @IsOptional()
  nombre?: string;

  @ApiPropertyOptional({ description: 'Apellido', example: 'Pérez' })
  @IsString()
  @IsOptional()
  apellido?: string;

  @ApiPropertyOptional({ description: 'Email', example: 'juan@email.com' })
  @IsString()
  @IsOptional()
  mail?: string;

  @ApiPropertyOptional({ description: 'Teléfono', example: '+5491112345678' })
  @IsString()
  @IsOptional()
  telefono?: string;

  @ApiPropertyOptional({ description: 'Canal', example: 'Web' })
  @IsString()
  @IsOptional()
  canal?: string;

  @ApiPropertyOptional({ description: 'Curso', example: 'Marketing Digital' })
  @IsString()
  @IsOptional()
  curso?: string;

  @ApiPropertyOptional({ description: 'Fuente', example: 'Facebook' })
  @IsString()
  @IsOptional()
  fuente?: string;

  @ApiPropertyOptional({ description: 'Medio', example: 'Orgánico' })
  @IsString()
  @IsOptional()
  medio?: string;

  @ApiPropertyOptional({ description: 'Campaña', example: 'Campaña Verano 2025' })
  @IsString()
  @IsOptional()
  campana?: string;

  @ApiPropertyOptional({ description: 'Extras', example: 'Información adicional' })
  @IsString()
  @IsOptional()
  extras?: string;

  @ApiProperty({ description: 'País (requerido)', example: 'Argentina' })
  @IsString()
  @IsNotEmpty()
  pais: string;
}