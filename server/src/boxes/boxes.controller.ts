import {
  Controller,
  Get,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BoxesService } from '@/boxes/boxes.service';

@ApiTags('boxes')
@Controller('boxes')
export class BoxesController {
  private readonly logger = new Logger(BoxesController.name);

  constructor(private readonly boxesService: BoxesService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все коробки' })
  findAll() {
    this.logger.log('GET /boxes');
    return this.boxesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить коробку по ID' })
  findOne(@Param('id') id: string) {
    this.logger.log(`GET /boxes/${id}`);
    return this.boxesService.findOne(+id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить коробку со всеми продуктами' })
  @ApiResponse({ status: 204, description: 'Коробка успешно удалена' })
  @ApiResponse({ status: 404, description: 'Коробка не найдена' })
  remove(@Param('id') id: string) {
    this.logger.log(`DELETE /boxes/${id}`);
    return this.boxesService.remove(+id);
  }
}
