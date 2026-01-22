import { Body, Controller, HttpException, HttpStatus, Post, Req } from '@nestjs/common';
import { WFMCampaignServices } from 'src/services/wfmcampaign/wfmcampaign.service';
import * as geoip from 'geoip-lite';
import { Request } from 'express';

@Controller('wfmcampaign')
export class WfmcampaignController {
    constructor(private WFMCampaignServices: WFMCampaignServices){

    }
    @Post()
    post(@Body() JSON: [], @Req() request: Request){
        // Informacion de la llamada a la API con Geolocalizacion
        const headers = request.headers;
        
        const ip =
            headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
            request.socket?.remoteAddress ||
            request.ip;

        const geo = geoip.lookup(ip);

        return this.WFMCampaignServices.WFMCampaign(JSON, ip, geo).then((res) => {
                return { success: true, data: res };
              })
              .catch((error) => {
                throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
              });
    }
}
