import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import {
  OrderEntity,
  OrderItemEntity,
  OrderStatus,
} from './entities/order.entity';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/order.dto';
import { QueryDto } from '../../common/dto/query.dto';
import {
  applyFilters,
  applySearch,
  applySorting,
  buildAndPaginate,
} from '../../common/utils/query-builder';
import { ProductsService } from '../products/products.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserEntity } from '../users/entities/user.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly ordersRepo: Repository<OrderEntity>,
    @InjectRepository(OrderItemEntity)
    private readonly orderItemsRepo: Repository<OrderItemEntity>,
    private readonly dataSource: DataSource,
    private readonly productsService: ProductsService,
  ) {}

  async createOrder(
    input: CreateOrderDto,
    user: UserEntity,
  ): Promise<OrderEntity> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Validate products and calculate total
      let total = 0;
      const orderItems: Array<{
        productId: string;
        quantity: number;
        unitPrice: number;
      }> = [];

      for (const item of input.items) {
        const product = await this.productsService.findById(item.productId);
        if (product.stock < item.quantity) {
          throw new BadRequestException(
            `Insufficient stock for product ${product.name}`,
          );
        }
        const itemTotal = product.price * item.quantity;
        total += itemTotal;
        orderItems.push({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: product.price,
        });
      }

      // Create order
      const order = queryRunner.manager.create(OrderEntity, {
        userId: user.id,
        status: OrderStatus.PENDING,
        total,
      });
      const savedOrder = await queryRunner.manager.save(order);

      // Create order items and update stock
      for (const item of orderItems) {
        const orderItem = queryRunner.manager.create(OrderItemEntity, {
          orderId: savedOrder.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        });
        await queryRunner.manager.save(orderItem);

        // Update product stock
        await queryRunner.query(
          'UPDATE products SET stock = stock - $1, "updatedAt" = NOW() WHERE id = $2',
          [item.quantity, item.productId],
        );
      }

      await queryRunner.commitTransaction();
      return await this.findById(savedOrder.id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findOrders(query: QueryDto) {
    const qb = this.ordersRepo
      .createQueryBuilder('o')
      .leftJoinAndSelect('o.user', 'user')
      .leftJoinAndSelect('o.items', 'items')
      .leftJoinAndSelect('items.product', 'product');

    applySorting(qb, 'o', query.sort);
    applySearch(qb, 'o', query, { fields: [] });
    applyFilters(qb, 'o', query.filters);
    return await buildAndPaginate(qb, 'o', query);
  }

  async findById(id: string): Promise<OrderEntity> {
    const order = await this.ordersRepo.findOne({
      where: { id },
      relations: ['user', 'items', 'items.product'],
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async updateOrderStatus(
    id: string,
    input: UpdateOrderStatusDto,
  ): Promise<OrderEntity> {
    const order = await this.findById(id);
    order.status = input.status;
    return await this.ordersRepo.save(order);
  }

  async getMonthlyRevenue(
    from: Date,
    to: Date,
  ): Promise<Array<{ month: string; revenue: number }>> {
    const queryRunner = this.dataSource.createQueryRunner();
    try {
      const result = await queryRunner.query(
        `
        SELECT 
          DATE_TRUNC('month', o."createdAt")::text as month,
          COALESCE(SUM(o.total), 0) as revenue
        FROM orders o
        WHERE o.status = 'PAID'
          AND o."createdAt" >= $1
          AND o."createdAt" <= $2
        GROUP BY DATE_TRUNC('month', o."createdAt")
        ORDER BY month ASC
      `,
        [from, to],
      );
      return result;
    } finally {
      await queryRunner.release();
    }
  }
}
