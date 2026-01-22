import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity('WorkForce')
export class WorkForce{
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    cliente:String;
    @Column()
    idaplicacion: string;
    @Column()
    llamadas: string;
    @Column()
    periodo: string;
    @Column()
    regsla: string;
    @Column()
    aht: string
    @Column()
    tat: string
    @Column()
    agen: string
    @Column()
    pw: string
    @Column()
    sla: string
    @Column()
    velocidadrespuesta: string
    @Column()
    llamadasrespondidas: string
    @Column()
    ocupacion: string
}