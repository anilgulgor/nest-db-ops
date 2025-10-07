import { Repository, DataSource } from 'typeorm';
import { OrderEntity, OrderItemEntity } from './entities/order.entity';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/order.dto';
import { QueryDto } from '../../common/dto/query.dto';
import { ProductsService } from '../products/products.service';
import { UserEntity } from '../users/entities/user.entity';
export declare class OrdersService {
    private readonly ordersRepo;
    private readonly orderItemsRepo;
    private readonly dataSource;
    private readonly productsService;
    constructor(ordersRepo: Repository<OrderEntity>, orderItemsRepo: Repository<OrderItemEntity>, dataSource: DataSource, productsService: ProductsService);
    createOrder(input: CreateOrderDto, user: UserEntity): Promise<OrderEntity>;
    findOrders(query: QueryDto): Promise<{
        data: OrderEntity[];
        meta: import("../../common/dto/query.dto").PaginationMeta;
    }>;
    findById(id: string): Promise<OrderEntity>;
    updateOrderStatus(id: string, input: UpdateOrderStatusDto): Promise<OrderEntity>;
    getMonthlyRevenue(from: Date, to: Date): Promise<Array<{
        month: string;
        revenue: number;
    }>>;
}
