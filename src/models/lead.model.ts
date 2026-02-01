import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('LEADS_ALAS')
export class Lead {
  @ApiProperty({ description: 'ID único del registro (autoincremental)', example: 1 })
  @PrimaryGeneratedColumn({ name: 'ID' })
  id: number;

  @ApiPropertyOptional({ description: 'ID de ALAS', example: 12345 })
  @Column({ name: 'ID_ALAS', type: 'int', nullable: true })
  idAlas: number;

  @ApiPropertyOptional({ description: 'Fecha del registro', example: '2025-01-31' })
  @Column({ name: 'FECHA', type: 'date', nullable: true })
  fecha: Date;

  @ApiPropertyOptional({ description: 'Nombre', example: 'Juan' })
  @Column({ name: 'NOMBRE', type: 'varchar', nullable: true })
  nombre: string;

  @ApiPropertyOptional({ description: 'Apellido', example: 'Pérez' })
  @Column({ name: 'APELLIDO', type: 'varchar', nullable: true })
  apellido: string;

  @ApiPropertyOptional({ description: 'Email', example: 'juan@email.com' })
  @Column({ name: 'MAIL', type: 'varchar', nullable: true })
  mail: string;

  @ApiPropertyOptional({ description: 'Teléfono', example: '+5491112345678' })
  @Column({ name: 'TELEFONO', type: 'varchar', nullable: true })
  telefono: string;

  @ApiPropertyOptional({ description: 'Canal', example: 'Web' })
  @Column({ name: 'CANAL', type: 'varchar', nullable: true })
  canal: string;

  @ApiPropertyOptional({ description: 'Curso', example: 'Marketing Digital' })
  @Column({ name: 'CURSO', type: 'varchar', nullable: true })
  curso: string;

  @ApiPropertyOptional({ description: 'Fecha de inserción (default automático)' })
  @Column({ name: 'FECHAINSERCION', type: 'datetime', nullable: true, default: () => 'GETDATE()' })
  fechaInsercion: Date;

  @ApiPropertyOptional({ description: 'Fuente', example: 'Facebook' })
  @Column({ name: 'FUENTE', type: 'varchar', nullable: true })
  fuente: string;

  @ApiPropertyOptional({ description: 'Medio', example: 'Orgánico' })
  @Column({ name: 'MEDIO', type: 'varchar', nullable: true })
  medio: string;

  @ApiPropertyOptional({ description: 'Campaña', example: 'Campaña Verano 2025' })
  @Column({ name: 'CAMPANA', type: 'varchar', nullable: true })
  campana: string;

  @ApiPropertyOptional({ description: 'Extras', example: 'Información adicional' })
  @Column({ name: 'EXTRAS', type: 'varchar', nullable: true })
  extras: string;

  @ApiProperty({ description: 'País (requerido)', example: 'Argentina' })
  @Column({ name: 'PAIS', type: 'varchar', length: 10, nullable: false })
  pais: string;

  @ApiPropertyOptional({ description: 'Fecha de actualización (null por defecto)' })
  @Column({ name: 'FECHAACTUALIZACION', type: 'datetime', nullable: true, default: null })
  fechaActualizacion: Date;
}