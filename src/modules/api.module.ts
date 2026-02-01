import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { API } from '../models/api.model';
import { ApiService } from '../services/api.service';
import { ApiController } from '../controllers/api.controller';

@Module({
  imports: [TypeOrmModule.forFeature([API])],
  controllers: [ApiController],
  providers: [ApiService],
  exports: [ApiService],
})
export class ApiModule {}
