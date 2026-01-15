import {
  Injectable,
  ConflictException,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { Product } from '@/products/entities/product.entity';
import { Box } from '@/boxes/entities/box.entity';
import { CreateProductDto } from '@/products/dto/create-product.dto';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Box)
    private boxRepository: Repository<Box>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    this.logger.log(`Creating product: ${createProductDto.name}`);
    
    const existingProduct = await this.productRepository.findOne({
      where: { name: createProductDto.name },
    });

    if (existingProduct) {
      this.logger.warn(`Product already exists: ${createProductDto.name}`);
      throw new ConflictException(
        `Продукт с названием "${createProductDto.name}" уже существует`,
      );
    }

    let currentBox = await this.boxRepository
      .createQueryBuilder('box')
      .leftJoinAndSelect('box.products', 'products')
      .orderBy('box.id', 'DESC')
      .getOne();
    if (!currentBox || (currentBox.products && currentBox.products.length >= 5)) {
      const boxCount = await this.boxRepository.count();
      currentBox = this.boxRepository.create({
        name: `Коробка #${boxCount + 1}`,
      });
      currentBox = await this.boxRepository.save(currentBox);
      currentBox.products = [];
      this.logger.log(`Created new box: ${currentBox.name}`);
    }

    const product = this.productRepository.create({
      name: createProductDto.name,
      boxId: currentBox.id,
    });

    try {
      const savedProduct = await this.productRepository.save(product);
      this.logger.log(`Product created successfully: ${savedProduct.name} (ID: ${savedProduct.id})`);
      return savedProduct;
    } catch (error) {
      if (error instanceof QueryFailedError && (error as any).code === '23505') {
        this.logger.warn(`Product already exists (DB constraint): ${createProductDto.name}`);
        throw new ConflictException(
          `Продукт с названием "${createProductDto.name}" уже существует`,
        );
      }
      throw error;
    }
  }

  async findAll(search?: string): Promise<Product[]> {
    if (search) {
      this.logger.log(`Searching products with query: ${search}`);
    } else {
      this.logger.log('Fetching all products');
    }

    const queryBuilder = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.box', 'box')
      .orderBy('product.createdAt', 'DESC');

    if (search && search.trim()) {
      queryBuilder.where('LOWER(product.name) LIKE LOWER(:search)', {
        search: `%${search.trim()}%`,
      });
    }

    const products = await queryBuilder.getMany();
    this.logger.log(`Found ${products.length} products`);
    return products;
  }

  async findOne(id: number): Promise<Product> {
    this.logger.log(`Finding product with ID: ${id}`);
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['box'],
    });

    if (!product) {
      this.logger.warn(`Product not found: ID ${id}`);
      throw new NotFoundException(`Продукт с ID ${id} не найден`);
    }

    return product;
  }

  async remove(id: number): Promise<void> {
    this.logger.log(`Removing product with ID: ${id}`);
    const product = await this.findOne(id);
    await this.productRepository.remove(product);
    this.logger.log(`Product removed successfully: ID ${id}`);
  }

  async getStatistics() {
    this.logger.log('Fetching statistics');
    const uniqueProductsCount = await this.productRepository.count();
    const boxesCount = await this.boxRepository.count();

    const currentBox = await this.boxRepository
      .createQueryBuilder('box')
      .leftJoinAndSelect('box.products', 'products')
      .orderBy('box.id', 'DESC')
      .getOne();

    const currentBoxProductsCount = currentBox?.products?.length || 0;

    const stats = {
      uniqueProducts: uniqueProductsCount,
      boxes: boxesCount,
      currentBoxProducts: currentBoxProductsCount,
    };
    
    this.logger.log(`Statistics: ${JSON.stringify(stats)}`);
    return stats;
  }
}
