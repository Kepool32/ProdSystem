import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Product } from '@/products/entities/product.entity';

@Entity('boxes')
export class Box {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Product, (product) => product.box)
  products: Product[];

  @CreateDateColumn()
  createdAt: Date;
}
