import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedsService } from './seeds.service';

import { CategoryEntity } from '../../categories/entities/category.entity';
import { ProductEntity } from '../../products/entities/product.entity';
import { SupplierEntity } from '../../suppliers/entities/supplier.entity';
import { UserEntity } from '../../users/entities/user.entity';
import { StockEntity } from '../../stocks/entities/stock.entity';
import { WarehouseEntity } from '../../warehouses/entities/warehouse.entity';
import { CustomerEntity } from '../../customers/entities/customer.entity';
import { PurchaseEntity } from '../../purchases/entities/purchase.entity';
import { PaymentMethodEntity } from '../../payment-methods/entities/payment-method.entity';
import { EmployeeEntity } from '../../employees/entities/employee.entity';
import { ShipperEntity } from '../../shippers/entities/shipper.entity';
import { OrderEntity } from '../../orders/entities/order.entity';
import { DeliveryEntity } from '../../deliveries/entities/delivery.entity';
import { DeliveryOrderEntity } from '../../delivery-orders/entities/delivery-order.entity';
import { OrderDetailEntity } from '../../order-details/entities/order-detail.entity';
import { DiscountEntity } from '../../discounts/entities/discount.entity';
import { DiscountProductEntity } from '../../discount-products/entities/discount-product.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CategoryEntity,
      ProductEntity,
      SupplierEntity,
      UserEntity,
      StockEntity,
      WarehouseEntity,
      CustomerEntity,
      PurchaseEntity,
      PaymentMethodEntity,
      EmployeeEntity,
      ShipperEntity,
      OrderEntity,
      DeliveryEntity,
      DeliveryOrderEntity,
      OrderDetailEntity,
      DiscountEntity,
      DiscountProductEntity,
    ]),
  ],
  providers: [SeedsService],
  exports: [SeedsService],
})
export class SeedsModule {}
