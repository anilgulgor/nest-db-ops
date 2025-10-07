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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./entities/product.entity");
const query_builder_1 = require("../../common/utils/query-builder");
let ProductsService = class ProductsService {
    productsRepo;
    dataSource;
    constructor(productsRepo, dataSource) {
        this.productsRepo = productsRepo;
        this.dataSource = dataSource;
    }
    async createProduct(input) {
        const exists = await this.productsRepo.exist({ where: { sku: input.sku } });
        if (exists)
            throw new common_1.ConflictException('SKU already exists');
        const product = this.productsRepo.create(input);
        return await this.productsRepo.save(product);
    }
    async findProducts(query) {
        const qb = this.productsRepo.createQueryBuilder('p');
        (0, query_builder_1.applySorting)(qb, 'p', query.sort);
        (0, query_builder_1.applySearch)(qb, 'p', query, { fields: ['name', 'description'] });
        (0, query_builder_1.applyFilters)(qb, 'p', query.filters);
        return await (0, query_builder_1.buildAndPaginate)(qb, 'p', query);
    }
    async findById(id) {
        const product = await this.productsRepo.findOne({ where: { id } });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async updateProduct(id, input) {
        const product = await this.findById(id);
        Object.assign(product, input);
        return await this.productsRepo.save(product);
    }
    async softDelete(id) {
        await this.findById(id);
        await this.productsRepo.softDelete({ id });
    }
    async restore(id) {
        await this.productsRepo.restore({ id });
    }
    async bulkUpdateStock(input) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            for (const update of input.updates) {
                await queryRunner.query('UPDATE products SET stock = $1, "updatedAt" = NOW() WHERE id = $2', [update.stock, update.productId]);
            }
            await queryRunner.commitTransaction();
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async findTopProductsByRevenue(limit = 10) {
        const queryRunner = this.dataSource.createQueryRunner();
        try {
            const result = await queryRunner.query(`
        SELECT 
          p.id as "productId",
          p.name,
          COALESCE(SUM(oi.quantity * oi."unitPrice"), 0) as revenue
        FROM products p
        LEFT JOIN order_items oi ON p.id = oi."productId"
        LEFT JOIN orders o ON oi."orderId" = o.id AND o.status = 'PAID'
        WHERE p."deletedAt" IS NULL
        GROUP BY p.id, p.name
        ORDER BY revenue DESC
        LIMIT $1
      `, [limit]);
            return result;
        }
        finally {
            await queryRunner.release();
        }
    }
    async searchProducts(query) {
        const queryRunner = this.dataSource.createQueryRunner();
        try {
            const result = await queryRunner.query(`
        SELECT * FROM products 
        WHERE "deletedAt" IS NULL 
        AND (
          to_tsvector('english', name || ' ' || COALESCE(description, '')) @@ plainto_tsquery('english', $1)
          OR name ILIKE $2
          OR description ILIKE $2
        )
        ORDER BY ts_rank(to_tsvector('english', name || ' ' || COALESCE(description, '')), plainto_tsquery('english', $1)) DESC
        LIMIT 20
      `, [query, `%${query}%`]);
            return result;
        }
        finally {
            await queryRunner.release();
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.ProductEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], ProductsService);
//# sourceMappingURL=products.service.js.map