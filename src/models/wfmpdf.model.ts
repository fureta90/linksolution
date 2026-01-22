import { PrimaryGeneratedColumn, Column, Entity } from "typeorm";



@Entity('WfmPdf')
export class WfmPdf{
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    nombre:string;
    @Column()
    empresa: string;
    @Column()
    telefono: string;
    @Column()
    mail: string;
    @Column()
    llamadas: string
    @Column()
    periodo: string
    @Column()
    SLA: string
    @Column()
    tiempoConversacion: string
    @Column()
    tiempoRespuesta: string
    
}