"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const query_builder_1 = require("../../common/utils/query-builder");
const products_service_1 = require("../products/products.service");
let OrdersService = class OrdersService {
    ordersRepo;
    orderItemsRepo;
    dataSource;
    productsService;
    constructor(ordersRepo, orderItemsRepo, dataSource, productsService) {
        this.ordersRepo = ordersRepo;
        this.orderItemsRepo = orderItemsRepo;
        this.dataSource = dataSource;
        this.productsService = productsService;
    }
    async createOrder(input, user) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            let total = 0;
            const orderItems = [];
            for (const item of input.items) {
                const product = await this.productsService.findById(item.productId);
                if (product.stock < item.quantity) {
                    throw new common_1.BadRequestException(`Insufficient stock for product ${product.name}`);
                }
                const itemTotal = product.price * item.quantity;
                total += itemTotal;
                orderItems.push({
                    productId: item.productId,
                    quantity: item.quantity,
                    unitPrice: product.price,
                });
            }
            const order = queryRunner.manager.create(order_entity_1.OrderEntity, {
                userId: user.id,
                status: order_entity_1.OrderStatus.PENDING,
                total,
            });
            const savedOrder = await queryRunner.manager.save(order);
            for (const item of orderItems) {
                const orderItem = queryRunner.manager.create(order_entity_1.OrderItemEntity, {
                    orderId: savedOrder.id,
                    productId: item.productId,
                    quantity: item.quantity,
                    unitPrice: item.unitPrice,
                });
                await queryRunner.manager.save(orderItem);
                await queryRunner.query('UPDATE products SET stock = stock - $1, "updatedAt" = NOW() WHERE id = $2', [item.quantity, item.productId]);
            }
            await queryRunner.commitTransaction();
            return await this.findById(savedOrder.id);
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async findOrders(query) {
        const qb = this.ordersRepo
            .createQueryBuilder('o')
            .leftJoinAndSelect('o.user', 'user')
            .leftJoinAndSelect('o.items', 'items')
            .leftJoinAndSelect('items.product', 'product');
        (0, query_builder_1.applySorting)(qb, 'o', query.sort);
        (0, query_builder_1.applySearch)(qb, 'o', query, { fields: [] });
        (0, query_builder_1.applyFilters)(qb, 'o', query.filters);
        return await (0, query_builder_1.buildAndPaginate)(qb, 'o', query);
    }
    async findById(id) {
        const order = await this.ordersRepo.findOne({
            where: { id },
            relations: ['user', 'items', 'items.product'],
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        return order;
    }
    async updateOrderStatus(id, input) {
        const order = await this.findById(id);
        order.status = input.status;
        return await this.ordersRepo.save(order);
    }
    async getMonthlyRevenue(from, to) {
        const queryRunner = this.dataSource.createQueryRunner();
        try {
            const result = await queryRunner.query(`
        SELECT 
          DATE_TRUNC('month', o."createdAt")::text as month,
          COALESCE(SUM(o.total), 0) as revenue
        FROM orders o
        WHERE o.status = 'PAID'
          AND o."createdAt" >= $1
          AND o."createdAt" <= $2
        GROUP BY DATE_TRUNC('month', o."createdAt")
        ORDER BY month ASC
      `, [from, to]);
            return result;
        }
        finally {
            await queryRunner.release();
        }
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.OrderEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.OrderItemEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource,
        products_service_1.ProductsService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map