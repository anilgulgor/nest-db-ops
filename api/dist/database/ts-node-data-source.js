"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const port = Number(process.env.DATABASE_PORT ?? 5432);
const ssl = /^true$/i.test(String(process.env.DATABASE_SSL))
    ? { rejectUnauthorized: false }
    : false;
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST ?? 'localhost',
    port,
    username: process.env.DATABASE_USER ?? 'postgres',
    password: process.env.DATABASE_PASSWORD ?? 'postgres',
    database: process.env.DATABASE_NAME ?? 'app',
    ssl,
    logging: process.env.NODE_ENV !== 'production',
    synchronize: false,
    entities: ['dist/**/*.entity.js'],
    migrations: ['dist/database/migrations/*.js'],
});
exports.default = exports.AppDataSource;
//# sourceMappingURL=ts-node-data-source.js.map