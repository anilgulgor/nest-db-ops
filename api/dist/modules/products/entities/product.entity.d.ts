export declare class ProductEntity {
    id: string;
    sku: string;
    name: string;
    description?: string;
    price: number;
    tags: string[];
    stock: number;
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date | null;
}
