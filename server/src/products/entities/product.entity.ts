import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Box } from '@/boxes/entities/box.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  boxId: number;

  @ManyToOne(() => Box, (box) => box.products, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'boxId' })
  box: Box;

  @CreateDateColumn()
  createdAt: Date;
}
