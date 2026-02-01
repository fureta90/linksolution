import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
  ApiSecurity,
} from '@nestjs/swagger';
import { LeadService } from '../services/lead.service';
import { CreateLeadDto } from '../dto/create-lead.dto';

@ApiTags('Leads')
@ApiBearerAuth('access-token')
@ApiSecurity('api-key')
@Controller('leads')
export class LeadController {
  constructor(private readonly leadService: LeadService) {}

  // ============ POST - Recibir lead desde Apps Script ============
  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Crear un nuevo lead desde Google Sheets' })
  @ApiBody({ type: CreateLeadDto })
  @ApiResponse({ status: 200, description: 'Lead creado exitosamente, retorna OK' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() createLeadDto: CreateLeadDto) {
    await this.leadService.create(createLeadDto);
    return { status: 'OK' };
  }

  // ============ GET - Obtener todos los leads ============
  @Get()
  @ApiOperation({ summary: 'Obtener todos los leads' })
  @ApiResponse({ status: 200, description: 'Lista de leads' })
  async findAll() {
    return this.leadService.findAll();
  }

  // ============ GET - Obtener un lead por ID ============
  @Get(':id')
  @ApiOperation({ summary: 'Obtener un lead por ID' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del lead' })
  @ApiResponse({ status: 200, description: 'Lead encontrado' })
  @ApiResponse({ status: 404, description: 'Lead no encontrado' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.leadService.findOne(id);
  }
}
