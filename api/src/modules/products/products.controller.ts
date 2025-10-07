import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import {
  CreateProductDto,
  UpdateProductDto,
  BulkUpdateStockDto,
} from './dto/product.dto';
import { QueryDto } from '../../common/dto/query.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('products')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  async create(@Body() body: CreateProductDto) {
    return await this.productsService.createProduct(body);
  }

  @Get()
  @ApiOperation({ summary: 'List products with filtering and pagination' })
  async list(@Query() query: QueryDto) {
    return await this.productsService.findProducts(query);
  }

  @Get('top-by-revenue')
  @ApiOperation({ 
    summary: 'Get top products by revenue (raw SQL)',
    description: 'Returns top selling products by revenue using raw SQL aggregation'
  })
  @ApiPropertyOptional({ 
    name: 'limit',
    description: 'Number of top products to return',
    example: 5,
    default: 10
  })
  async topByRevenue(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return await this.productsService.findTopProductsByRevenue(limitNum);
  }

  @Get('search')
  @ApiOperation({ 
    summary: 'Full-text search products (tsvector)',
    description: 'Search products using PostgreSQL full-text search with tsvector'
  })
  @ApiPropertyOptional({ 
    name: 'query',
    description: 'Search query string',
    example: 'gaming laptop',
    examples: {
      'single_word': { value: 'gaming', description: 'Search for "gaming"' },
      'multiple_words': { value: 'gaming laptop', description: 'Search for "gaming laptop"' },
      'partial': { value: 'wireless', description: 'Search for "wireless"' }
    }
  })
  async search(@Query('query') query: string) {
    return await this.productsService.searchProducts(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  async get(@Param('id') id: string) {
    return await this.productsService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update product' })
  async update(@Param('id') id: string, @Body() body: UpdateProductDto) {
    return await this.productsService.updateProduct(id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete product' })
  async remove(@Param('id') id: string) {
    await this.productsService.softDelete(id);
    return { success: true };
  }

  @Post(':id/restore')
  @ApiOperation({ summary: 'Restore soft-deleted product' })
  async restore(@Param('id') id: string) {
    await this.productsService.restore(id);
    return { success: true };
  }

  @Post('bulk-update-stock')
  @ApiOperation({ summary: 'Bulk update product stock' })
  async bulkUpdateStock(@Body() body: BulkUpdateStockDto) {
    await this.productsService.bulkUpdateStock(body);
    return { success: true };
  }
}
