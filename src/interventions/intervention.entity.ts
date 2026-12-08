import { CreateDateColumn, Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Device } from '../devices/device.entity';
import { User } from '../users/user.entity';
import { InterventionPart } from './intervention-part.entity';

@Entity()
export class Intervention {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  date!: Date;

  @Column('text')
  description!: string;

  @ManyToOne(() => Device, (d) => d.interventions, { nullable: false, onDelete: 'CASCADE' })
  device!: Device;

  @ManyToOne(() => User, (u) => u.interventions, { nullable: false })
  technician!: User;

  @OneToMany(() => InterventionPart, (p) => p.intervention, { cascade: true })
  parts!: InterventionPart[];
}