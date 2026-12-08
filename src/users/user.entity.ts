import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Intervention } from '../interventions/intervention.entity';

export enum Role {
  ADMIN = 'ADMIN',
  TECH = 'TECH',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column({ select: false }) // jamais renvoyé par défaut
  password!: string;

  @Column()
  username!: string;

  @Column({ type: 'enum', enum: Role, default: Role.TECH })
  role!: Role;

  @OneToMany(() => Intervention, (i) => i.technician)
  interventions!: Intervention[];
}