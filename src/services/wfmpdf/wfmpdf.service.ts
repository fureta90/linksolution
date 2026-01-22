import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WfmPdf } from 'src/models/wfmpdf.model';
import { Repository } from 'typeorm';
import * as puppeteer from 'puppeteer';
import * as fs from 'fs/promises'; // Importar el módulo fs de Node.js (con promises)
import * as path from 'path'; // Para manejar rutas de archivos
import * as handlebars from 'handlebars'; // Importar Handlebars



@Injectable()
export class WfmPdfService {
    constructor(@InjectRepository(WfmPdf) private WfmPdfRepository: Repository<WfmPdf>) { };

    async GetCalculatorWfm(datos: WfmPdf, ip: any, geo: []) {
        try {
            
            // Asegúrate de que 'datos' sea un array y tomas el primer elemento
            const dataToSave = datos[0];
            
            // Insert Logs llamada API Clientes
            const entityToSave = this.WfmPdfRepository.create(dataToSave);
            const response = await this.InsertDetailsLogsClients(entityToSave);
            
            const llamadasFloat = parseFloat(datos[0].llamadas);
            const periodoFloat = parseFloat(datos[0].periodo);
            const reqslaFloat = parseFloat(datos[0].SLA);
            const ahtFloat = parseFloat(datos[0].tiempoRespuesta);
            const tatFloat = parseFloat(datos[0].tiempoConversacion);
            
            const resultado = await this.WfmPdfRepository.query('exec wfm ' + llamadasFloat + ', ' + periodoFloat + ',' + reqslaFloat + ',' + ahtFloat + ',' + tatFloat + '');
            
            const ResultadoCliente = resultado.map(item => ({...item,...datos}))
            console.log(ResultadoCliente);
            const pdf = await this.generateAuditPdf(ResultadoCliente);
            
            return pdf;
        } catch (error) {
            // Capturamos cualquier error en el proceso
            console.error('Error en GetCalculatorWfm:', error);
            throw new InternalServerErrorException('No se pudo procesar la solicitud.');
        }
    };



    // Creo el PDF
    async generateAuditPdf(datos): Promise<Buffer> {
        
        // 2. 🔑 Cargar la plantilla HTML desde el archivo
        const templatePath = path.join(__dirname, '..', '..', 'templates', 'audit-report.hbs');
        const templateSource = await fs.readFile(templatePath, 'utf8');
        
        // 3. Compilar la plantilla con Handlebars
        const template = handlebars.compile(templateSource);
        
        
        // 4. Generar el HTML final inyectando los datos
        let htmlContent = "";
         datos.forEach((item, index) => {
            htmlContent += `
                <div style="width: 100%; page-break-after: ${index !== datos.length - 1 ? 'always' : 'auto'};">
                    ${template(item)}
                </div>
            `;
        });

        // 5. Configurar y Ejecutar Puppeteer
            let browser: any; 
    
            try {
                browser = await puppeteer.launch({
                    executablePath: '/usr/bin/google-chrome-stable',
                    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
                });
            const page = await browser.newPage();
            
            // Carga el contenido HTML
            await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

            // Genera el PDF
            const pdfBuffer = await page.pdf({
                format: 'A4',
                printBackground: true, 
                margin: { top: '1cm', right: '1cm', bottom: '1cm', left: '1cm' },
                scale: 1,
            });
            
            return pdfBuffer;

        } catch (error) {
            console.error("Error al generar PDF con Puppeteer:", error);
            throw new InternalServerErrorException("Fallo al generar el PDF de auditoría.");
        } finally {
            if (browser) {
                await browser.close();
            }
        }
    }

    // Logs llamadas clientes a la API
    async InsertDetailsLogsClients(data: WfmPdf[]): Promise<WfmPdf> {
        try {
            // Utilizamos 'await' para esperar a que la operación de la base de datos termine
            const insertedEntity = await this.WfmPdfRepository.save(data);
            return insertedEntity[0]; // Retornamos la entidad guardada
        } catch (error) {
            console.error('Error en InsertDetailsLogsClients:', error);
            throw new InternalServerErrorException('Error al guardar el registro en la base de datos.');
        }
    }
}