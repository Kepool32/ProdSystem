import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Query,
  Logger,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ProductsService } from '@/products/products.service';
import { CreateProductDto } from '@/products/dto/create-product.dto';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  private readonly logger = new Logger(ProductsController.name);

  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Добавить продукт' })
  @ApiResponse({ status: 201, description: 'Продукт успешно добавлен' })
  @ApiResponse({ status: 409, description: 'Продукт с таким названием уже существует' })
  create(@Body() createProductDto: CreateProductDto) {
    this.logger.log(`POST /products - Creating product: ${createProductDto.name}`);
    return this.productsService.create(createProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Получить все продукты' })
  @ApiQuery({ name: 'search', required: false, description: 'Поиск по названию продукта' })
  findAll(@Query('search') search?: string) {
    this.logger.log(`GET /products${search ? `?search=${search}` : ''}`);
    return this.productsService.findAll(search);
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Получить статистику' })
  getStatistics() {
    this.logger.log('GET /products/statistics');
    return this.productsService.getStatistics();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить продукт по ID' })
  findOne(@Param('id') id: string) {
    this.logger.log(`GET /products/${id}`);
    return this.productsService.findOne(+id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить продукт' })
  @ApiResponse({ status: 204, description: 'Продукт успешно удален' })
  @ApiResponse({ status: 404, description: 'Продукт не найден' })
  remove(@Param('id') id: string) {
    this.logger.log(`DELETE /products/${id}`);
    return this.productsService.remove(+id);
  }
}
