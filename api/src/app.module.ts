import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import appConfig from './config';
import { validateEnv } from './config/schema';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthModule } from './health/health.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { ProductsModule } from './modules/products/products.module';
import { OrdersModule } from './modules/orders/orders.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
      validate: validateEnv,
      expandVariables: true,
      cache: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.DATABASE_HOST,
        port: Number(process.env.DATABASE_PORT),
        username: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_NAME,
        synchronize: true, // Geçici olarak true - production'da false olmalı
        autoLoadEntities: true,
        logging: process.env.NODE_ENV !== 'production',
        ssl: /^true$/i.test(String(process.env.DATABASE_SSL))
          ? { rejectUnauthorized: false }
          : false,
        migrations: ['dist/database/migrations/*.js'],
        migrationsRun: /^true$/i.test(
          String(process.env.ENABLE_RUN_MIGRATIONS_ON_BOOT),
        ),
      }),
    }),
    HealthModule,
    UsersModule,
    AuthModule,
    ProductsModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
