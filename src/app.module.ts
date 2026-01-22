
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeormService } from './services/typeorm/typeorm.service';
import { WorkforceService } from './services/workforce/workforce.service';
import { WorkforceController } from './controller/workforce/workforce.controller';
import { WorkForce } from './models/workforce.model';
import { WFMCampaignServices } from './services/wfmcampaign/wfmcampaign.service';
import { WfmcampaignController } from './controller/wfmcampaign/wfmcampaign.controller';
import { WFMCampaign } from './models/wfmcampaign.model';
import { WfmPdfService } from './services/wfmpdf/wfmpdf.service';
import { WfmPdfController } from './controller/wfmpdf/wfmpdf.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { WfmPdf } from './models/wfmpdf.model';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({useClass: TypeormService}),
    TypeOrmModule.forFeature([WorkForce, WFMCampaign, WfmPdf])
  ],
  controllers: [AppController, WorkforceController, WfmcampaignController, WfmPdfController],
  providers: [AppService, TypeormService, WorkforceService, WFMCampaignServices, WfmPdfService],
})
export class AppModule {}
