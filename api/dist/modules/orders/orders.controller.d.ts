import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/order.dto';
import { QueryDto } from '../../common/dto/query.dto';
import { UserEntity } from '../users/entities/user.entity';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(body: CreateOrderDto, user: UserEntity): Promise<import("./entities/order.entity").OrderEntity>;
    list(query: QueryDto): Promise<{
        data: import("./entities/order.entity").OrderEntity[];
        meta: import("../../common/dto/query.dto").PaginationMeta;
    }>;
    monthlyRevenue(from: string, to: string): Promise<{
        month: string;
        revenue: number;
    }[]>;
    get(id: string): Promise<import("./entities/order.entity").OrderEntity>;
    updateStatus(id: string, body: UpdateOrderStatusDto): Promise<import("./entities/order.entity").OrderEntity>;
}
