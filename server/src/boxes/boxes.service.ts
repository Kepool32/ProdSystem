import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Box } from '@/boxes/entities/box.entity';

@Injectable()
export class BoxesService {
  private readonly logger = new Logger(BoxesService.name);

  constructor(
    @InjectRepository(Box)
    private boxRepository: Repository<Box>,
  ) {}

  async findAll(): Promise<Box[]> {
    this.logger.log('Fetching all boxes');
    const boxes = await this.boxRepository.find({
      relations: ['products'],
      order: { id: 'ASC' },
    });
    this.logger.log(`Found ${boxes.length} boxes`);
    return boxes;
  }

  async findOne(id: number): Promise<Box> {
    this.logger.log(`Finding box with ID: ${id}`);
    const box = await this.boxRepository.findOne({
      where: { id },
      relations: ['products'],
    });

    if (!box) {
      this.logger.warn(`Box not found: ID ${id}`);
      throw new NotFoundException(`Коробка с ID ${id} не найдена`);
    }

    return box;
  }

  async remove(id: number): Promise<void> {
    this.logger.log(`Removing box with ID: ${id}`);
    const box = await this.findOne(id);
    await this.boxRepository.remove(box);
    this.logger.log(`Box removed successfully: ID ${id}`);
  }
}
