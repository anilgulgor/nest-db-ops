import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto, BulkUpdateStockDto } from './dto/product.dto';
import { QueryDto } from '../../common/dto/query.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(body: CreateProductDto): Promise<import("./entities/product.entity").ProductEntity>;
    list(query: QueryDto): Promise<{
        data: import("./entities/product.entity").ProductEntity[];
        meta: import("../../common/dto/query.dto").PaginationMeta;
    }>;
    topByRevenue(limit?: string): Promise<{
        productId: string;
        name: string;
        revenue: number;
    }[]>;
    search(query: string): Promise<import("./entities/product.entity").ProductEntity[]>;
    get(id: string): Promise<import("./entities/product.entity").ProductEntity>;
    update(id: string, body: UpdateProductDto): Promise<import("./entities/product.entity").ProductEntity>;
    remove(id: string): Promise<{
        success: boolean;
    }>;
    restore(id: string): Promise<{
        success: boolean;
    }>;
    bulkUpdateStock(body: BulkUpdateStockDto): Promise<{
        success: boolean;
    }>;
}
