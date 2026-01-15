import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SystemInfo } from '@/system-info/entities/system-info.entity';

@Injectable()
export class SystemInfoService implements OnModuleInit {
  private readonly logger = new Logger(SystemInfoService.name);

  constructor(
    @InjectRepository(SystemInfo)
    private systemInfoRepository: Repository<SystemInfo>,
  ) {}

  async onModuleInit() {
    this.logger.log('Initializing system info');
    const existingInfo = await this.systemInfoRepository.findOne({
      where: { id: 1 },
    });

    if (!existingInfo) {
      this.logger.log('Creating initial system info record');
      const systemInfo = this.systemInfoRepository.create({
        startDate: new Date(),
      });
      await this.systemInfoRepository.save(systemInfo);
      this.logger.log('System info initialized');
    } else {
      this.logger.log('System info already exists');
    }
  }
}
