import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ProductsModule } from '@/products/products.module';
import { BoxesModule } from '@/boxes/boxes.module';
import { ReportsModule } from '@/reports/reports.module';
import { Product } from '@/products/entities/product.entity';
import { Box } from '@/boxes/entities/box.entity';
import { SystemInfo } from '@/system-info/entities/system-info.entity';
import { SystemInfoModule } from '@/system-info/system-info.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_DATABASE || 'product_management',
      entities: [Product, Box, SystemInfo],
      synchronize: process.env.NODE_ENV !== 'production',
      migrations: ['dist/migrations/*.js'],
      migrationsRun: true,
      logging: false,
    }),
    ProductsModule,
    BoxesModule,
    ReportsModule,
    SystemInfoModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
