import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateDeliveryOrderDto } from './dto/create-delivery-order.dto';
import { UpdateDeliveryOrderDto } from './dto/update-delivery-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DeliveryOrderEntity } from './entities/delivery-order.entity';
import { Repository, UpdateResult, DataSource } from 'typeorm';
import { PaginationDto } from '../common/dtos/pagination/pagination.dto';
import { ManagerError } from './../common/errors/manager.error';

@Injectable()
export class DeliveryOrdersService {
  constructor(
    @InjectRepository(DeliveryOrderEntity)
    private readonly deliveryOrdersRepository: Repository<DeliveryOrderEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async create(
    createDeliveryOrderDto: CreateDeliveryOrderDto,
  ): Promise<DeliveryOrderEntity> {
    return await this.dataSource.transaction(async (manager) => {
      try {
        const delivery = manager.create(DeliveryOrderEntity, createDeliveryOrderDto);
        const savedDelivery = await manager.save(delivery);
        if (!savedDelivery) {
          throw new ManagerError({
            type: 'CONFLICT',
            message: 'Delivery order not created!',
          });
        }
        return savedDelivery;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    });
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<{ meta: any; data: DeliveryOrderEntity[] }> {
    const { limit, page } = paginationDto;
    const skip = (page - 1) * limit;

    try {
      const [total, data] = await Promise.all([
        this.deliveryOrdersRepository.count({ where: { isActive: true } }),
        this.deliveryOrdersRepository
          .createQueryBuilder('deliveryOrder')
          .leftJoinAndSelect('deliveryOrder.order', 'order')
          .leftJoinAndSelect('deliveryOrder.delivery', 'delivery')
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

  async findOne(id: string): Promise<DeliveryOrderEntity> {
    try {
      const delivery = await this.deliveryOrdersRepository
        .createQueryBuilder('deliveryOrder')
        .leftJoinAndSelect('deliveryOrder.order', 'shipper')
        .leftJoinAndSelect('deliveryOrder.delivery', 'delivery')
        .where({ id, isActive: true })
        .getOne();

      if (!delivery) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Delivery order not found!',
        });
      }

      return delivery;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async update(
    id: string,
    updateDeliveryOrderDto: UpdateDeliveryOrderDto,
  ): Promise<UpdateResult> {
    try {
      const delivery = await this.deliveryOrdersRepository.update(
        { id, isActive: true },
        updateDeliveryOrderDto,
      );
      if (delivery.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Delivery not found!',
        });
      }

      return delivery;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<UpdateResult> {
    try {
      const delivery = await this.deliveryOrdersRepository.update(
        { id, isActive: true },
        { isActive: false },
      );
      if (delivery.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Delivery order not found!',
        });
      }

      return delivery;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }
}
