import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
  ApiBearerAuth,
  ApiSecurity,
} from '@nestjs/swagger';
import { ApiService } from '../services/api.service';
import { CreateApiDto, UpdateApiDto } from '../dto';

@ApiTags('API')
@ApiBearerAuth('access-token')
@ApiSecurity('api-key')
@Controller('api')
export class ApiController {
  constructor(private readonly apiService: ApiService) {}

  // ============ GET - Obtener todos ============
  @Get()
  @ApiOperation({ summary: 'Obtener todos los registros' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número de página' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Límite por página' })
  @ApiResponse({ status: 200, description: 'Lista de registros obtenida exitosamente' })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.apiService.findAll(page, limit);
  }

  // ============ GET - Obtener uno por ID ============
  @Get(':id')
  @ApiOperation({ summary: 'Obtener un registro por ID' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del registro' })
  @ApiResponse({ status: 200, description: 'Registro encontrado' })
  @ApiResponse({ status: 404, description: 'Registro no encontrado' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.apiService.findOne(id);
  }

  // ============ POST - Crear ============
  @Post()
  @ApiOperation({ summary: 'Crear un nuevo registro' })
  @ApiBody({ type: CreateApiDto })
  @ApiResponse({ status: 201, description: 'Registro creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() createApiDto: CreateApiDto) {
    return this.apiService.create(createApiDto);
  }

  // ============ PUT - Actualizar completo ============
  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un registro completo' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del registro' })
  @ApiBody({ type: UpdateApiDto })
  @ApiResponse({ status: 200, description: 'Registro actualizado exitosamente' })
  @ApiResponse({ status: 404, description: 'Registro no encontrado' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateApiDto: UpdateApiDto,
  ) {
    return this.apiService.update(id, updateApiDto);
  }

  // ============ PATCH - Actualizar parcial ============
  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un registro' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del registro' })
  @ApiBody({ type: UpdateApiDto })
  @ApiResponse({ status: 200, description: 'Registro actualizado parcialmente' })
  @ApiResponse({ status: 404, description: 'Registro no encontrado' })
  async partialUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateApiDto: UpdateApiDto,
  ) {
    return this.apiService.partialUpdate(id, updateApiDto);
  }

  // ============ DELETE - Eliminar ============
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un registro' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del registro' })
  @ApiResponse({ status: 204, description: 'Registro eliminado exitosamente' })
  @ApiResponse({ status: 404, description: 'Registro no encontrado' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.apiService.remove(id);
  }

  // ============ GET - Health check ============
  @Get('health/check')
  @ApiOperation({ summary: 'Verificar estado del servicio' })
  @ApiResponse({ status: 200, description: 'Servicio funcionando correctamente' })
  async test() {
    return this.apiService.test();
  }
}
