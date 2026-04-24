import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { validateEnv } from './common/config/env.validation';

import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { UsersModule } from './users/users.module';
import { DataSourceConfig } from './common/config/data.source';
import { StocksModule } from './stocks/stocks.module';
import { WarehousesModule } from './warehouses/warehouses.module';
import { AuthModule } from './auth/auth.module';
import { CustomersModule } from './customers/customers.module';
import { PurchasesModule } from './purchases/purchases.module';
import { PaymentMethodsModule } from './payment-methods/payment-methods.module';
import { EmployeesModule } from './employees/employees.module';
import { ShippersModule } from './shippers/shippers.module';
import { OrdersModule } from './orders/orders.module';
import { DeliveriesModule } from './deliveries/deliveries.module';
import { DeliveryOrdersModule } from './delivery-orders/delivery-orders.module';
import { OrderDetailsModule } from './order-details/order-details.module';
import { DiscountsModule } from './discounts/discounts.module';
import { DiscountProductsModule } from './discount-products/discount-products.module';
import { HealthModule } from './health/health.module';
import { SeedsModule } from './common/seeds/seeds.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.env.${process.env.NODE_ENV?.trim() || 'development'}`,
      isGlobal: true,
      validate: validateEnv,
    }),
    ThrottlerModule.forRoot([{
      ttl: 60000, // 1 minute
      limit: 100, // 100 requests per minute
    }]),
    TypeOrmModule.forRoot(DataSourceConfig),
    ProductsModule,
    CategoriesModule,
    SuppliersModule,
    UsersModule,
    StocksModule,
    WarehousesModule,
    AuthModule,
    CustomersModule,
    PurchasesModule,
    PaymentMethodsModule,
    EmployeesModule,
    ShippersModule,
    OrdersModule,
    DeliveriesModule,
    DeliveryOrdersModule,
    OrderDetailsModule,
    DiscountsModule,
    DiscountProductsModule,
    HealthModule,
    SeedsModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule { }
