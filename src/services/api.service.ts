import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { API } from '../models/api.model';
import { CreateApiDto, UpdateApiDto } from '../dto';

@Injectable()
export class ApiService {
  constructor(
    @InjectRepository(API) 
    private apiRepository: Repository<API>
  ) {}

  // ============ GET - Obtener todos ============
  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [data, total] = await this.apiRepository.findAndCount({
      skip,
      take: limit,
      order: { id: 'DESC' },
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // ============ GET - Obtener uno por ID ============
  async findOne(id: number) {
    const record = await this.apiRepository.findOne({ where: { id } });

    if (!record) {
      throw new NotFoundException(`Registro con ID ${id} no encontrado`);
    }

    return record;
  }

  // ============ POST - Crear ============
  async create(createApiDto: CreateApiDto) {
    const newRecord = this.apiRepository.create(createApiDto);
    return this.apiRepository.save(newRecord);
  }

  // ============ PUT - Actualizar completo ============
  async update(id: number, updateApiDto: UpdateApiDto) {
    const record = await this.findOne(id);
    Object.assign(record, updateApiDto);
    return this.apiRepository.save(record);
  }

  // ============ PATCH - Actualizar parcial ============
  async partialUpdate(id: number, updateApiDto: UpdateApiDto) {
    const record = await this.findOne(id);
    const updatedRecord = this.apiRepository.merge(record, updateApiDto);
    return this.apiRepository.save(updatedRecord);
  }

  // ============ DELETE - Eliminar ============
  async remove(id: number) {
    const record = await this.findOne(id);
    await this.apiRepository.remove(record);
    return { deleted: true };
  }

  // ============ Test ============
  async test() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
