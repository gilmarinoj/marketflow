import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, UpdateResult, DataSource } from 'typeorm';

import { CreateDiscountDto } from './dto/create-discount.dto';
import { DiscountEntity } from './entities/discount.entity';
import { ManagerError } from '../common/errors/manager.error';
import { PaginationDto } from '../common/dtos/pagination/pagination.dto';
import { UpdateDiscountDto } from './dto/update-discount.dto';

@Injectable()
export class DiscountsService {
  constructor(
    @InjectRepository(DiscountEntity)
    private readonly discountsRepository: Repository<DiscountEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async create(createDiscountDto: CreateDiscountDto): Promise<DiscountEntity> {
    return await this.dataSource.transaction(async (manager) => {
      try {
        const discount = manager.create(DiscountEntity, createDiscountDto);
        const savedDiscount = await manager.save(discount);
        if (!savedDiscount) {
          throw new ManagerError({
            type: 'CONFLICT',
            message: 'Discount not created!',
          });
        }
        return savedDiscount;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    });
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<{ meta: any; data: DiscountEntity[] }> {
    const { limit, page } = paginationDto;
    const skip = (page - 1) * limit;

    try {
      const [total, data] = await Promise.all([
        this.discountsRepository.count({ where: { isActive: true } }),
        this.discountsRepository
          .createQueryBuilder('discount')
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

  async findOne(id: string): Promise<DiscountEntity> {
    try {
      const discount = await this.discountsRepository
        .createQueryBuilder('discount')
        .where({ id, isActive: true })
        .getOne();

      if (!discount) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Discount not found!',
        });
      }

      return discount;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async update(
    id: string,
    updateDiscountDto: UpdateDiscountDto,
  ): Promise<UpdateResult> {
    try {
      const discount = await this.discountsRepository.update(
        { id, isActive: true },
        updateDiscountDto,
      );
      if (discount.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Discount not found!',
        });
      }

      return discount;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<UpdateResult> {
    try {
      const discount = await this.discountsRepository.update(
        { id, isActive: true },
        { isActive: false },
      );
      if (discount.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Discount not found!',
        });
      }

      return discount;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }
}
