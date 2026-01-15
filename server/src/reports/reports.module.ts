import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsService } from '@/reports/reports.service';
import { ReportsController } from '@/reports/reports.controller';
import { Box } from '@/boxes/entities/box.entity';
import { SystemInfo } from '@/system-info/entities/system-info.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Box, SystemInfo])],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
