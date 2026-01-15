import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Box } from '@/boxes/entities/box.entity';
import { SystemInfo } from '@/system-info/entities/system-info.entity';

@Injectable()
export class ReportsService {
  private readonly logger = new Logger(ReportsService.name);

  constructor(
    @InjectRepository(Box)
    private boxRepository: Repository<Box>,
    @InjectRepository(SystemInfo)
    private systemInfoRepository: Repository<SystemInfo>,
  ) {}

  async generateReport() {
    this.logger.log('Generating report');
    
    let systemInfo = await this.systemInfoRepository.findOne({
      where: { id: 1 },
    });

    if (!systemInfo) {
      this.logger.log('Creating new system info record');
      systemInfo = this.systemInfoRepository.create({
        startDate: new Date(),
      });
      systemInfo = await this.systemInfoRepository.save(systemInfo);
    }

    systemInfo.endDate = new Date();
    await this.systemInfoRepository.save(systemInfo);

    const boxes = await this.boxRepository.find({
      relations: ['products'],
      order: { id: 'ASC' },
    });

    const formatDate = (date: Date) => {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');
      return `${day}.${month}.${year}, ${hours}:${minutes}:${seconds}`;
    };

    const report = {
      StartDate: formatDate(systemInfo.startDate),
      EndDate: formatDate(systemInfo.endDate),
      boxes: boxes.map((box) => ({
        name: box.name,
        products: (box.products || []).map((product) => product.name),
      })),
    };

    this.logger.log(`Report generated: ${boxes.length} boxes, ${report.boxes.reduce((acc, box) => acc + box.products.length, 0)} products`);
    return report;
  }
}
