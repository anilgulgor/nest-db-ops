import { UserEntity } from '../../users/entities/user.entity';
import { ProductEntity } from '../../products/entities/product.entity';
export declare enum OrderStatus {
    PENDING = "PENDING",
    PAID = "PAID",
    SHIPPED = "SHIPPED",
    CANCELED = "CANCELED"
}
export declare class OrderEntity {
    id: string;
    userId: string;
    user?: UserEntity;
    status: OrderStatus;
    total: number;
    createdAt: Date;
    updatedAt: Date;
    items?: OrderItemEntity[];
}
export declare class OrderItemEntity {
    id: string;
    orderId: string;
    order?: OrderEntity;
    productId: string;
    product?: ProductEntity;
    quantity: number;
    unitPrice: number;
}
