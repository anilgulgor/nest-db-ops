import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { ProductEntity } from './entities/product.entity';
import {
  CreateProductDto,
  UpdateProductDto,
  BulkUpdateStockDto,
} from './dto/product.dto';
import { QueryDto } from '../../common/dto/query.dto';
import {
  applyFilters,
  applySearch,
  applySorting,
  buildAndPaginate,
} from '../../common/utils/query-builder';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productsRepo: Repository<ProductEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async createProduct(input: CreateProductDto): Promise<ProductEntity> {
    const exists = await this.productsRepo.exist({ where: { sku: input.sku } });
    if (exists) throw new ConflictException('SKU already exists');
    const product = this.productsRepo.create(input);
    return await this.productsRepo.save(product);
  }

  async findProducts(query: QueryDto) {
    const qb = this.productsRepo.createQueryBuilder('p');
    applySorting(qb, 'p', query.sort);
    applySearch(qb, 'p', query, { fields: ['name', 'description'] });
    applyFilters(qb, 'p', query.filters);
    return await buildAndPaginate(qb, 'p', query);
  }

  async findById(id: string): Promise<ProductEntity> {
    const product = await this.productsRepo.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async updateProduct(
    id: string,
    input: UpdateProductDto,
  ): Promise<ProductEntity> {
    const product = await this.findById(id);
    Object.assign(product, input);
    return await this.productsRepo.save(product);
  }

  async softDelete(id: string): Promise<void> {
    await this.findById(id);
    await this.productsRepo.softDelete({ id });
  }

  async restore(id: string): Promise<void> {
    await this.productsRepo.restore({ id });
  }

  async bulkUpdateStock(input: BulkUpdateStockDto): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      for (const update of input.updates) {
        await queryRunner.query(
          'UPDATE products SET stock = $1, "updatedAt" = NOW() WHERE id = $2',
          [update.stock, update.productId],
        );
      }
      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findTopProductsByRevenue(
    limit: number = 10,
  ): Promise<Array<{ productId: string; name: string; revenue: number }>> {
    const queryRunner = this.dataSource.createQueryRunner();
    try {
      const result = await queryRunner.query(
        `
        SELECT 
          p.id as "productId",
          p.name,
          COALESCE(SUM(oi.quantity * oi."unitPrice"), 0) as revenue
        FROM products p
        LEFT JOIN order_items oi ON p.id = oi."productId"
        LEFT JOIN orders o ON oi."orderId" = o.id AND o.status = 'PAID'
        WHERE p."deletedAt" IS NULL
        GROUP BY p.id, p.name
        ORDER BY revenue DESC
        LIMIT $1
      `,
        [limit],
      );
      return result;
    } finally {
      await queryRunner.release();
    }
  }

  async searchProducts(query: string): Promise<ProductEntity[]> {
    const queryRunner = this.dataSource.createQueryRunner();
    try {
      const result = await queryRunner.query(
        `
        SELECT * FROM products 
        WHERE "deletedAt" IS NULL 
        AND (
          to_tsvector('english', name || ' ' || COALESCE(description, '')) @@ plainto_tsquery('english', $1)
          OR name ILIKE $2
          OR description ILIKE $2
        )
        ORDER BY ts_rank(to_tsvector('english', name || ' ' || COALESCE(description, '')), plainto_tsquery('english', $1)) DESC
        LIMIT 20
      `,
        [query, `%${query}%`],
      );
      return result;
    } finally {
      await queryRunner.release();
    }
  }
}
