import { Repository, DataSource } from 'typeorm';
import { ProductEntity } from './entities/product.entity';
import { CreateProductDto, UpdateProductDto, BulkUpdateStockDto } from './dto/product.dto';
import { QueryDto } from '../../common/dto/query.dto';
export declare class ProductsService {
    private readonly productsRepo;
    private readonly dataSource;
    constructor(productsRepo: Repository<ProductEntity>, dataSource: DataSource);
    createProduct(input: CreateProductDto): Promise<ProductEntity>;
    findProducts(query: QueryDto): Promise<{
        data: ProductEntity[];
        meta: import("../../common/dto/query.dto").PaginationMeta;
    }>;
    findById(id: string): Promise<ProductEntity>;
    updateProduct(id: string, input: UpdateProductDto): Promise<ProductEntity>;
    softDelete(id: string): Promise<void>;
    restore(id: string): Promise<void>;
    bulkUpdateStock(input: BulkUpdateStockDto): Promise<void>;
    findTopProductsByRevenue(limit?: number): Promise<Array<{
        productId: string;
        name: string;
        revenue: number;
    }>>;
    searchProducts(query: string): Promise<ProductEntity[]>;
}
