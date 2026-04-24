import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PaginationDto } from '../common/dtos/pagination/pagination.dto';
import {
  ApiAllResponse,
  ApiOneResponse,
} from './../common/interfaces/api-response.interface';
import { OrderEntity } from './entities/order.entity';
import { Repository, UpdateResult, DataSource } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ManagerError } from './../common/errors/manager.error';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly ordersRepository: Repository<OrderEntity>,
    private readonly dataSource: DataSource,
  ) {}
  async create(
    createOrderDto: CreateOrderDto,
  ): Promise<OrderEntity> {
    return await this.dataSource.transaction(async (manager) => {
      try {
        const order = manager.create(OrderEntity, createOrderDto);
        const savedOrder = await manager.save(order);

        if (!savedOrder) {
          throw new ManagerError({
            type: 'CONFLICT',
            message: 'Order not created!',
          });
        }

        return savedOrder;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    });
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<{ meta: any; data: OrderEntity[] }> {
    const { limit, page } = paginationDto;
    const skip = (page - 1) * limit;

    try {
      const [total, data] = await Promise.all([
        this.ordersRepository.count({ where: { isActive: true } }),
        this.ordersRepository
          .createQueryBuilder('order')
          .leftJoinAndSelect('order.customer', 'customer')
          .leftJoinAndSelect('order.employee', 'employee')
          .leftJoinAndSelect('order.shipper', 'shipper')
          .leftJoinAndSelect('order.orderDetails', 'orderDetails')
          .where({ isActive: true })
          .skip(skip)
          .take(limit)
          .getMany(),
      ]);
      const lastPage = Math.ceil(total / limit);
      return {
        meta: {
          page,
          lastPage,
          limit,
          total,
        },
        data,
      };
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async findOne(id: string): Promise<OrderEntity> {
    try {
      const order = await this.ordersRepository
        .createQueryBuilder('order')
        .leftJoinAndSelect('order.customer', 'customer')
        .leftJoinAndSelect('order.employee', 'employee')
        .leftJoinAndSelect('order.shipper', 'shipper')
        .leftJoinAndSelect('order.orderDetails', 'orderDetails')
        .where({ id, isActive: true })
        .getOne();

      if (!order) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Order not found!',
        });
      }

      return order;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async update(
    id: string,
    updateOrderDto: UpdateOrderDto,
  ): Promise<UpdateResult> {
    try {
      const order = await this.ordersRepository.update(
        { id, isActive: true },
        updateOrderDto,
      );
      if (order.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Order not found!',
        });
      }

      return order;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<UpdateResult> {
    try {
      const order = await this.ordersRepository.update(
        { id, isActive: true },
        { isActive: false },
      );
      if (order.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Order not found!',
        });
      }

      return order;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }
}
