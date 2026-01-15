import { DataSource } from 'typeorm';
import { Product } from '@/products/entities/product.entity';
import { Box } from '@/boxes/entities/box.entity';
import { SystemInfo } from '@/system-info/entities/system-info.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'product_management',
  entities: [Product, Box, SystemInfo],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
