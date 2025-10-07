"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envSchema = void 0;
exports.validateEnv = validateEnv;
const zod_1 = require("zod");
exports.envSchema = zod_1.z.object({
    NODE_ENV: zod_1.z
        .enum(['development', 'test', 'production'])
        .default('development'),
    APP_PORT: zod_1.z.coerce.number().int().positive().default(3000),
    APP_VERSION: zod_1.z.string().default('0.1.0'),
    GIT_SHA: zod_1.z.string().optional(),
    LOG_LEVEL: zod_1.z
        .enum(['log', 'error', 'warn', 'debug', 'verbose'])
        .default('log'),
    DATABASE_HOST: zod_1.z.string().default('db'),
    DATABASE_PORT: zod_1.z.coerce.number().int().positive().default(5432),
    DATABASE_USER: zod_1.z.string().default('postgres'),
    DATABASE_PASSWORD: zod_1.z.string().default('postgres'),
    DATABASE_NAME: zod_1.z.string().default('app'),
    DATABASE_SSL: zod_1.z.coerce.boolean().optional().default(false),
    JWT_SECRET: zod_1.z.string().min(16),
    JWT_EXPIRES_IN: zod_1.z.string().default('1h'),
    RATE_LIMIT_TTL: zod_1.z.coerce.number().int().positive().default(60),
    RATE_LIMIT_LIMIT: zod_1.z.coerce.number().int().positive().default(100),
    ADMIN_EMAIL: zod_1.z.string().email().default('admin@example.com'),
    ADMIN_PASSWORD: zod_1.z.string().min(8).default('Admin1234!'),
    ENABLE_RUN_MIGRATIONS_ON_BOOT: zod_1.z.coerce.boolean().default(true),
});
function validateEnv(env) {
    const parsed = exports.envSchema.safeParse(env);
    if (!parsed.success) {
        const formatted = parsed.error.issues
            .map((e) => `${e.path.join('.')}: ${e.message}`)
            .join('\n');
        throw new Error(`Invalid environment variables:\n${formatted}`);
    }
    return parsed.data;
}
//# sourceMappingURL=schema.js.map