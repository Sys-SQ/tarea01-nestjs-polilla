import { Injectable } from '@nestjs/common';
import { CreateColegioDto } from './dto/create-colegio.dto';
import { UpdateColegioDto } from './dto/update-colegio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Colegio } from './entities/colegio.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ColegiosService {

  constructor(
    @InjectRepository(Colegio)
    private colegioRepository: Repository<Colegio>,
  ) { }
  create(createColegioDto: CreateColegioDto) {
    const colegio = this.colegioRepository.create(createColegioDto);
    return this.colegioRepository.save(colegio);
  }

  async findAll() {
    return await this.colegioRepository.find();
  }

  async findOne(id: string) {
    return await this.colegioRepository.findOneBy({ id });
  }

  async update(id: string, updateColegioDto: UpdateColegioDto) {
    return await this.colegioRepository.update(id, updateColegioDto);
  }

  async remove(id: string) {
    return await this.colegioRepository.delete(id);
  }
}
