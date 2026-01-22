import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WorkForce } from 'src/models/workforce.model';
import { Repository } from 'typeorm';

@Injectable()
export class WorkforceService {
    constructor(@InjectRepository(WorkForce) private workforceRepository: Repository<WorkForce>){

    };

    async WFM(datos: any, ip: any, geo: []) {
        const server = datos[0].server;
        const crm = datos[0].crm;
        const cliente = datos[0].cliente;
        const llamadasFloat = parseFloat(datos[0].llamadas);
        const periodoFloat = parseFloat(datos[0].periodo);
        const reqslaFloat = parseFloat(datos[0].nivelSLA);
        const ahtFloat = parseFloat(datos[0].tiempoRespuesta);
        const tatFloat = parseFloat(datos[0].tiempoConversacion);
        
        
        if (llamadasFloat < 200000)
        {  
            //inserto detalle de la llamada a la API para control
            const sql = "insert into REQUEST_API (server, crm, cliente, ip, geo) select '" + server + "' ,'" + crm + "' ,'" + cliente + "' ,'" + ip + "' , '" + JSON.stringify(geo) + "'";
            
            await this.workforceRepository.query(sql);
            
            const resultado = await this.workforceRepository.query('exec wfm ' + llamadasFloat + ', ' + periodoFloat + ',' + reqslaFloat + ',' + ahtFloat + ',' + tatFloat + '');
            
            return resultado;
            
        }
        else
        {
            return {error: 'Mayor a 200000'}
        }
    }

    async findAll(): Promise<WorkForce[]>{
        return await this.workforceRepository.findBy({cliente: 'LINKSOLUTION'});
    }

    async findbyId(id: number): Promise<string>{
        await this.workforceRepository.findOneBy({id: id, cliente: 'LINKSOLUTION'});
        return 'ok';
    }

    async create(workforce: WorkForce): Promise<WorkForce>{
        return await this.workforceRepository.save({cliente: 'LINKSOLUTION'});
    }

    async update(workforce: WorkForce): Promise<WorkForce>{
        return await this.workforceRepository.save({cliente: 'LINKSOLUTION'});
    }

    async delete(id:number): Promise<string>{
        await this.workforceRepository.delete(id);
        return 'ok';
    }
}
