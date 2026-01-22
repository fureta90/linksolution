import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Post,
  Req,
  Res, // <-- 1. Importar Res
} from '@nestjs/common';
import { Request, Response } from 'express'; // Importar Response de express
import * as geoip from 'geoip-lite';
import { WfmPdf } from 'src/models/wfmpdf.model';
import { WfmPdfService } from 'src/services/wfmpdf/wfmpdf.service';

@Controller('wfmpdf')
export class WfmPdfController {
  constructor(private WfmpdfServices: WfmPdfService) {}

  @Post()
  async post(
    @Body() datos: WfmPdf,
    @Req() request: Request,
    @Res() res: Response, // <-- 2. Inyectar el objeto Response
  ) {
    // Informacion de la llamada a la API con Geolocalizacion
    const headers = request.headers;
    const ip =
      headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
      request.socket?.remoteAddress ||
      request.ip;

    const geo = geoip.lookup(ip);

    try {
      // 3. Llamar al servicio y esperar el Buffer del PDF
      const pdfBuffer = await this.WfmpdfServices.GetCalculatorWfm(datos, ip, geo);

      // --- 4. CONFIGURACIÓN DE LA DESCARGA DEL PDF ---
      const filename = `reporte_wfm_${new Date().getTime()}.pdf`;

      // Establecer el tipo de contenido como PDF
      res.setHeader('Content-Type', 'application/pdf');

      // Forzar la descarga y dar un nombre al archivo
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      // Establecer la longitud del contenido
      res.setHeader('Content-Length', pdfBuffer.length);

      // Enviar el Buffer del PDF y terminar la respuesta
      res.status(HttpStatus.OK).end(pdfBuffer);
      
    } catch (error) {
      // Manejo de errores
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}