import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BoxesService } from '@/boxes/boxes.service';
import { BoxesController } from '@/boxes/boxes.controller';
import { Box } from '@/boxes/entities/box.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Box])],
  controllers: [BoxesController],
  providers: [BoxesService],
  exports: [BoxesService],
})
export class BoxesModule {}
