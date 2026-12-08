import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { SparePart } from '../parts/spare-part.entity';
import { Intervention } from './intervention.entity';

@Entity()
export class InterventionPart {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('int')
  quantity!: number;

  @ManyToOne(() => Intervention, (i) => i.parts, { nullable: false, onDelete: 'CASCADE' })
  intervention!: Intervention;

  @ManyToOne(() => SparePart, { nullable: false, onDelete: 'RESTRICT' })
  sparePart!: SparePart;
}