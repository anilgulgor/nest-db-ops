"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const helmet_1 = require("helmet");
const swagger_1 = require("@nestjs/swagger");
const express_1 = require("express");
const crypto_1 = require("crypto");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { bufferLogs: true });
    const logger = new common_1.Logger('Bootstrap');
    app.enableCors();
    app.use((0, helmet_1.default)());
    app.use((0, express_1.json)({ limit: '10mb' }));
    app.use((0, express_1.urlencoded)({ extended: true }));
    app.use((req, res, next) => {
        const start = Date.now();
        const requestId = req.headers['x-request-id'] ?? (0, crypto_1.randomUUID)();
        res.setHeader('x-request-id', requestId);
        res.on('finish', () => {
            const duration = Date.now() - start;
            const method = req.method;
            const path = req.originalUrl ?? req.url;
            const status = res.statusCode;
            logger.log(`${requestId} ${method} ${path} ${status} ${duration}ms`);
        });
        next();
    });
    app.useGlobalPipes(new common_2.ValidationPipe({
        transform: true,
        whitelist: true,
        forbidUnknownValues: true,
        forbidNonWhitelisted: true,
        validationError: { target: false, value: true },
    }));
    app.enableVersioning({ type: common_1.VersioningType.URI });
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('API')
        .setDescription('REST API docs')
        .setVersion(process.env.APP_VERSION ?? '0.1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('docs', app, document);
    const port = Number(process.env.APP_PORT ?? 3000);
    await app.listen(port);
}
bootstrap().catch((error) => {
    console.error('Failed to start application:', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map