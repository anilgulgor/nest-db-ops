import { OrderStatus } from '../entities/order.entity';
export declare class CreateOrderItemDto {
    productId: string;
    quantity: number;
}
export declare class CreateOrderDto {
    items: CreateOrderItemDto[];
}
export declare class UpdateOrderStatusDto {
    status: OrderStatus;
}
