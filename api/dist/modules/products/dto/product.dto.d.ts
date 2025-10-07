export declare class CreateProductDto {
    sku: string;
    name: string;
    description?: string;
    price: number;
    tags?: string[];
    stock?: number;
    isPublished?: boolean;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    tags?: string[];
    stock?: number;
    isPublished?: boolean;
}
export declare class BulkUpdateStockItemDto {
    productId: string;
    stock: number;
}
export declare class BulkUpdateStockDto {
    updates: BulkUpdateStockItemDto[];
}
