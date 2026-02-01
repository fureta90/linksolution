import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('api')
export class API {
  @ApiProperty({ description: 'ID único del registro', example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Nombre del registro', example: 'Mi registro' })
  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @ApiProperty({ description: 'Descripción del registro', example: 'Descripción de ejemplo' })
  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @ApiProperty({ description: 'Estado activo', example: true })
  @Column({ type: 'bit', default: 1 })
  activo: boolean;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn()
  updatedAt: Date;
}
