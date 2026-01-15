import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SystemInfo } from '@/system-info/entities/system-info.entity';
import { SystemInfoService } from '@/system-info/system-info.service';

@Module({
  imports: [TypeOrmModule.forFeature([SystemInfo])],
  providers: [SystemInfoService],
  exports: [SystemInfoService],
})
export class SystemInfoModule {}
