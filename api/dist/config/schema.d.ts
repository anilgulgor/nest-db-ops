import { z } from 'zod';
export declare const envSchema: z.ZodObject<{
    NODE_ENV: z.ZodDefault<z.ZodEnum<{
        development: "development";
        test: "test";
        production: "production";
    }>>;
    APP_PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    APP_VERSION: z.ZodDefault<z.ZodString>;
    GIT_SHA: z.ZodOptional<z.ZodString>;
    LOG_LEVEL: z.ZodDefault<z.ZodEnum<{
        error: "error";
        log: "log";
        warn: "warn";
        debug: "debug";
        verbose: "verbose";
    }>>;
    DATABASE_HOST: z.ZodDefault<z.ZodString>;
    DATABASE_PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    DATABASE_USER: z.ZodDefault<z.ZodString>;
    DATABASE_PASSWORD: z.ZodDefault<z.ZodString>;
    DATABASE_NAME: z.ZodDefault<z.ZodString>;
    DATABASE_SSL: z.ZodDefault<z.ZodOptional<z.ZodCoercedBoolean<unknown>>>;
    JWT_SECRET: z.ZodString;
    JWT_EXPIRES_IN: z.ZodDefault<z.ZodString>;
    RATE_LIMIT_TTL: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    RATE_LIMIT_LIMIT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    ADMIN_EMAIL: z.ZodDefault<z.ZodString>;
    ADMIN_PASSWORD: z.ZodDefault<z.ZodString>;
    ENABLE_RUN_MIGRATIONS_ON_BOOT: z.ZodDefault<z.ZodCoercedBoolean<unknown>>;
}, z.core.$strip>;
export type Env = z.infer<typeof envSchema>;
export declare function validateEnv(env: NodeJS.ProcessEnv): Env;
