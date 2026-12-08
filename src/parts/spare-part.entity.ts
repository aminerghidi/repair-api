import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class SparePart {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: 'int', default: 0 })
  stock!: number;

  @Column({
    type: 'decimal', precision: 10, scale: 2,
    transformer: { to: (v: number) => v, from: (v: string) => Number(v) },
  })
  price!: number;
}