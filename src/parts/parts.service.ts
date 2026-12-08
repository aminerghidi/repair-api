import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePartDto, UpdatePartDto } from './part.dto';
import { SparePart } from './spare-part.entity';

@Injectable()
export class PartsService {
  constructor(@InjectRepository(SparePart) private parts: Repository<SparePart>) {}

  findAll() {
    return this.parts.find();
  }

  create(dto: CreatePartDto) {
    return this.parts.save({ ...dto });
  }

  async findOne(id: number) {
    const part = await this.parts.findOneBy({ id });
    if (!part) throw new NotFoundException('Pièce introuvable');
    return part;
  }

  async update(id: number, dto: UpdatePartDto) {
    const part = await this.findOne(id);
    return this.parts.save(Object.assign(part, dto));
  }

  async remove(id: number) {
    const part = await this.findOne(id);
    await this.parts.remove(part).catch(() => {
      throw new ConflictException('Pièce utilisée dans une intervention');
    });
    return { message: 'Pièce supprimée' };
  }
}