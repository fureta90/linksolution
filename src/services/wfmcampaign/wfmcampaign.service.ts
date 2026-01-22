import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WFMCampaign } from 'src/models/wfmcampaign.model';
import { Repository } from 'typeorm';

@Injectable()
export class WFMCampaignServices {
    constructor(@InjectRepository(WFMCampaign) private WFMCampaignRepository: Repository<WFMCampaign>){

    }
    async WFMCampaign(JSONWFM: [], ip: any, geo: []){
        console.log('entra');
        //inserto detalle de la llamada a la API para control
        const sql = "insert into REQUEST_API (ip, geo) select '" + ip + "' , '" + JSON.stringify(geo) + "'";
        await this.WFMCampaignRepository.query(sql);
        
        
        
        //devuelvo informacion
        const exec = "exec WFMCampaign '" + JSON.stringify(JSONWFM) + "'";
        console.log(exec);
        const resultado = await this.WFMCampaignRepository.query(exec);

        return resultado;
       
    }
}
