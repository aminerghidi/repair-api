import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDeviceDto, UpdateDeviceDto } from './device.dto';
import { Device } from './device.entity';

@Injectable()
export class DevicesService {
  constructor(@InjectRepository(Device) private devices: Repository<Device>) {}

  findAll() {
    return this.devices.find();
  }

  async create(dto: CreateDeviceDto) {
    if (await this.devices.findOneBy({ serialNumber: dto.serialNumber })) {
      throw new ConflictException('Numéro de série déjà enregistré');
    }
    return this.devices.save({ ...dto });
  }

  async findOne(id: number) {
    const device = await this.devices.findOneBy({ id });
    if (!device) throw new NotFoundException('Appareil introuvable');
    return device;
  }

  async update(id: number, dto: UpdateDeviceDto) {
    const device = await this.findOne(id);
    return this.devices.save(Object.assign(device, dto));
  }

  async remove(id: number) {
    await this.devices.remove(await this.findOne(id));
    return { message: 'Appareil supprimé' };
  }
}