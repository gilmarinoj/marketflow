import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './../../common/config/base.entity';
import { OrderEntity } from './../../orders/entities/order.entity';
import { ProductEntity } from './../../products/entities/product.entity';

@Entity('order_details')
@Index(['order'])
@Index(['product'])
@Index(['isActive'])
export class OrderDetailEntity extends BaseEntity {
  @Column({ type: 'int', default: 0 })
  quantity?: number = 0;

  @ManyToOne(() => OrderEntity, (order) => order.orderDetails)
  @JoinColumn({ name: 'order_id' })
  order: OrderEntity | string;

  @ManyToOne(() => ProductEntity, (product) => product.orderDetails)
  @JoinColumn({ name: 'product_id' })
  product: ProductEntity | string;
}
