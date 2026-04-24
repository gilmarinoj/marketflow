import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, UpdateResult, DataSource } from 'typeorm';

import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { ManagerError } from '../common/errors/manager.error';
import { PaginationDto } from '../common/dtos/pagination/pagination.dto';
import { PurchaseEntity } from './entities/purchase.entity';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';

@Injectable()
export class PurchasesService {
  constructor(
    @InjectRepository(PurchaseEntity)
    private readonly purchasesRepository: Repository<PurchaseEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async create(
    createPurchaseDto: CreatePurchaseDto,
  ): Promise<PurchaseEntity> {
    return await this.dataSource.transaction(async (manager) => {
      try {
        const purchase = manager.create(PurchaseEntity, createPurchaseDto);
        const savedPurchase = await manager.save(purchase);
        
        if (!savedPurchase) {
          throw new ManagerError({
            type: 'CONFLICT',
            message: 'Purchase not created!',
          });
        }
        return savedPurchase;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    });
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<{ meta: any; data: PurchaseEntity[] }> {
    const { limit, page } = paginationDto;
    const skip = (page - 1) * limit;

    try {
      const [total, data] = await Promise.all([
        this.purchasesRepository.count({ where: { isActive: true } }),
        this.purchasesRepository
          .createQueryBuilder('purchase')
          .where({ isActive: true })
          .leftJoinAndSelect('purchase.customer', 'customer')
          .leftJoinAndSelect('purchase.paymentMethod', 'paymentMethod')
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

  async findOne(id: string): Promise<PurchaseEntity> {
    try {
      const purchase = await this.purchasesRepository
        .createQueryBuilder('purchase')
        .where({ id, isActive: true })
        .leftJoinAndSelect('purchase.customer', 'customer')
        .leftJoinAndSelect('purchase.paymentMethod', 'paymentMethod')
        .getOne();
      if (!purchase) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Purchase not found!',
        });
      }

      return purchase;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async update(
    id: string,
    updatePurchaseDto: UpdatePurchaseDto,
  ): Promise<UpdateResult> {
    try {
      const purchase = await this.purchasesRepository.update(
        { id, isActive: true },
        updatePurchaseDto,
      );
      if (purchase.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Purchase not found!',
        });
      }

      return purchase;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<UpdateResult> {
    try {
      const purchase = await this.purchasesRepository.update(
        { id, isActive: true },
        { isActive: false },
      );
      if (purchase.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Purchase not found!',
        });
      }

      return purchase;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }
}
