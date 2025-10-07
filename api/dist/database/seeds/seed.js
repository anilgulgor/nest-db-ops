"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const ts_node_data_source_1 = require("../ts-node-data-source");
const user_entity_1 = require("../../modules/users/entities/user.entity");
const product_entity_1 = require("../../modules/products/entities/product.entity");
const order_entity_1 = require("../../modules/orders/entities/order.entity");
const argon2 = require("argon2");
async function seed() {
    await ts_node_data_source_1.AppDataSource.initialize();
    console.log('Database connected');
    const userRepo = ts_node_data_source_1.AppDataSource.getRepository(user_entity_1.UserEntity);
    const productRepo = ts_node_data_source_1.AppDataSource.getRepository(product_entity_1.ProductEntity);
    const orderRepo = ts_node_data_source_1.AppDataSource.getRepository(order_entity_1.OrderEntity);
    const orderItemRepo = ts_node_data_source_1.AppDataSource.getRepository(order_entity_1.OrderItemEntity);
    const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD ?? 'Admin1234!';
    let admin = await userRepo.findOne({ where: { email: adminEmail } });
    if (!admin) {
        admin = userRepo.create({
            email: adminEmail,
            passwordHash: await argon2.hash(adminPassword),
            roles: [user_entity_1.UserRole.ADMIN],
            isActive: true,
        });
        await userRepo.save(admin);
        console.log('Admin user created');
    }
    const users = [];
    for (let i = 1; i <= 20; i++) {
        const email = `user${i}@example.com`;
        let user = await userRepo.findOne({ where: { email } });
        if (!user) {
            user = userRepo.create({
                email,
                passwordHash: await argon2.hash('password123'),
                roles: [user_entity_1.UserRole.USER],
                isActive: true,
            });
            await userRepo.save(user);
            users.push(user);
        }
        else {
            users.push(user);
        }
    }
    console.log(`${users.length} users created/found`);
    const products = [];
    const productData = [
        { sku: 'LAPTOP-001', name: 'Gaming Laptop', description: 'High-performance gaming laptop', price: 1299.99, tags: ['electronics', 'gaming'], stock: 50 },
        { sku: 'PHONE-001', name: 'Smartphone', description: 'Latest smartphone model', price: 699.99, tags: ['electronics', 'mobile'], stock: 100 },
        { sku: 'BOOK-001', name: 'Programming Book', description: 'Learn TypeScript programming', price: 49.99, tags: ['books', 'programming'], stock: 200 },
        { sku: 'SHIRT-001', name: 'Cotton T-Shirt', description: 'Comfortable cotton t-shirt', price: 19.99, tags: ['clothing', 'casual'], stock: 500 },
        { sku: 'HEADPHONE-001', name: 'Wireless Headphones', description: 'Noise-cancelling wireless headphones', price: 199.99, tags: ['electronics', 'audio'], stock: 75 },
        { sku: 'MOUSE-001', name: 'Gaming Mouse', description: 'Precision gaming mouse', price: 79.99, tags: ['electronics', 'gaming'], stock: 150 },
        { sku: 'KEYBOARD-001', name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard', price: 149.99, tags: ['electronics', 'gaming'], stock: 80 },
        { sku: 'MONITOR-001', name: '4K Monitor', description: '27-inch 4K display', price: 399.99, tags: ['electronics', 'display'], stock: 30 },
        { sku: 'TABLET-001', name: 'Drawing Tablet', description: 'Digital drawing tablet', price: 299.99, tags: ['electronics', 'creative'], stock: 40 },
        { sku: 'CAMERA-001', name: 'DSLR Camera', description: 'Professional DSLR camera', price: 899.99, tags: ['electronics', 'photography'], stock: 25 },
    ];
    for (const data of productData) {
        let product = await productRepo.findOne({ where: { sku: data.sku } });
        if (!product) {
            product = productRepo.create({
                ...data,
                isPublished: true,
            });
            await productRepo.save(product);
            products.push(product);
        }
        else {
            products.push(product);
        }
    }
    console.log(`${products.length} products created/found`);
    const orders = [];
    for (let i = 0; i < 10; i++) {
        const user = users[Math.floor(Math.random() * users.length)];
        const numItems = Math.floor(Math.random() * 3) + 1;
        const selectedProducts = products.sort(() => 0.5 - Math.random()).slice(0, numItems);
        let total = 0;
        const orderItems = [];
        for (const product of selectedProducts) {
            const quantity = Math.floor(Math.random() * 3) + 1;
            const itemTotal = product.price * quantity;
            total += itemTotal;
            orderItems.push({
                productId: product.id,
                quantity,
                unitPrice: product.price,
            });
        }
        const order = orderRepo.create({
            userId: user.id,
            status: i < 7 ? order_entity_1.OrderStatus.PAID : order_entity_1.OrderStatus.PENDING,
            total,
        });
        const savedOrder = await orderRepo.save(order);
        for (const item of orderItems) {
            const orderItem = orderItemRepo.create({
                orderId: savedOrder.id,
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
            });
            await orderItemRepo.save(orderItem);
        }
        orders.push(savedOrder);
    }
    console.log(`${orders.length} orders created`);
    console.log('Seeding completed successfully');
    await ts_node_data_source_1.AppDataSource.destroy();
}
seed().catch(console.error);
//# sourceMappingURL=seed.js.map