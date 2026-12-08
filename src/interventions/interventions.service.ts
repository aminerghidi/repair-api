import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Device, DeviceStatus } from '../devices/device.entity';
import { SparePart } from '../parts/spare-part.entity';
import { InterventionPart } from './intervention-part.entity';
import { CreateInterventionDto } from './intervention.dto';
import { Intervention } from './intervention.entity';

@Injectable()
export class InterventionsService {
  constructor(private dataSource: DataSource) {}

  // Tout réussit ou tout est annulé
  create(dto: CreateInterventionDto, technicianId: number) {
    return this.dataSource.transaction(async (manager) => {
      const device = await manager.findOneBy(Device, { id: dto.deviceId });
      if (!device) throw new NotFoundException('Appareil introuvable');

      const usedParts: InterventionPart[] = [];
      for (const { partId, quantity } of dto.parts) {
        // verrou : empêche deux techniciens de prendre la même dernière pièce
        const part = await manager.findOne(SparePart, {
          where: { id: partId },
          lock: { mode: 'pessimistic_write' },
        });
        if (!part || part.stock < quantity) {
          throw new BadRequestException(`Stock insuffisant pour la pièce ${partId}`);
        }
        part.stock -= quantity;
        await manager.save(part);
        usedParts.push(manager.create(InterventionPart, { sparePart: part, quantity }));
      }

      device.status = DeviceStatus.REPAIRING;
      await manager.save(device);

      const intervention = manager.create(Intervention, {
        description: dto.description,
        device,
        technician: { id: technicianId },
        parts: usedParts,
      });
      return manager.save(intervention);
    });
  }
}