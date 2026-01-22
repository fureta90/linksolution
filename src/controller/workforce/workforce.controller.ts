import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  PreconditionFailedException,
  Query,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { WorkForce } from 'src/models/workforce.model';
import { WorkforceService } from 'src/services/workforce/workforce.service';
import * as geoip from 'geoip-lite';

@Controller('workforce')
export class WorkforceController {
  constructor(private WorkForceServices: WorkforceService) {}
  @Post()
  post(
    @Body() datos: any,
    @Req() request: Request
  ) {
    // Informacion de la llamada a la API con Geolocalizacion
    const headers = request.headers;

    const ip =
      headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
      request.socket?.remoteAddress ||
      request.ip;

    const geo = geoip.lookup(ip);

    return this.WorkForceServices.WFM(datos, ip, geo)
      .then((res) => {
        
        return { success: true, data: res };
      })
      .catch((error) => {
        throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
      });
  }

  @Post()
  save(@Body() workforce: WorkForce) {
    return this.WorkForceServices.create(workforce)
      .then((res) => {
        return { success: true, data: res };
      })
      .catch((error) => {
        throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
      });
  }

  @Post('/update')
  update(@Body() workforce: WorkForce) {
    return this.WorkForceServices.update(workforce)
      .then((res) => {
        return { success: true, data: res };
      })
      .catch((error) => {
        throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
      });
  }

  @Post('/delete/:id')
  delete(@Param('id') id) {
    return this.WorkForceServices.delete(id)
      .then((res) => {
        return { success: true, data: res };
      })
      .catch((error) => {
        throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
      });
  }
}
