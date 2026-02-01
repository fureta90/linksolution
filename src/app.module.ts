import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { ApiModule } from './modules/api.module';
import { LeadModule } from './modules/lead.module';
import { AuthModule } from './modules/auth.module';
import { API } from './models/api.model';
import { Lead } from './models/lead.model';
import { HomeController } from './controllers/home.controller';
import { AuthGuard } from './guards/auth.guard';
import { FirewallGuard } from './guards/firewall.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mssql',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: parseInt(configService.get<string>('DB_PORT', '1433'), 10),
        username: configService.get<string>('DB_USER', 'sa'),
        password: configService.get<string>('DB_PASSWORD', 'password'),
        database: configService.get<string>('DB_NAME', 'api_db'),
        entities: [API, Lead],
        synchronize: false,
        autoLoadEntities: true,
        options: {
          encrypt: false,
          trustServerCertificate: true,
        },
      }),
    }),
    ApiModule,
    LeadModule,
    AuthModule,
  ],
  controllers: [HomeController],
  providers: [
    // Firewall primero (verifica IP antes de todo)
    {
      provide: APP_GUARD,
      useClass: FirewallGuard,
    },
    // Auth después (verifica token)
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
