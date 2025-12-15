import { Injectable } from '@nestjs/common';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EstudiantesService {

  constructor(
    @InjectRepository(Estudiante)
    private readonly repository: Repository<Estudiante>
  ) { }
  create(createEstudianteDto: CreateEstudianteDto) {
    const estudiante = this.repository.create(createEstudianteDto);
    return this.repository.save(estudiante);
  }

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  update(id: string, updateEstudianteDto: UpdateEstudianteDto) {
    return this.repository.update(id, updateEstudianteDto);
  }

  remove(id: string) {
    return this.repository.delete(id);
  }
}


