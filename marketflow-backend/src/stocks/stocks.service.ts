import { HttpStatus, Injectable } from '@nestjs/common';
import { Repository, UpdateResult, DataSource } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { StockEntity } from './entities/stock.entity';
import { ManagerError } from './../common/errors/manager.error';
import { PaginationDto } from '../common/dtos/pagination/pagination.dto';

@Injectable()
export class StocksService {
  constructor(
    @InjectRepository(StockEntity)
    private readonly stockRepository: Repository<StockEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async create(createStockDto: CreateStockDto): Promise<StockEntity> {
    return await this.dataSource.transaction(async (manager) => {
      try {
        const stock = manager.create(StockEntity, createStockDto);
        const savedStock = await manager.save(stock);
        if (!savedStock) {
          throw new ManagerError({
            type: 'CONFLICT',
            message: 'Stock not created!',
          });
        }
        return savedStock;
      } catch (error) {
        ManagerError.createSignatureError(error.message);
      }
    });
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<{ meta: any; data: StockEntity[] }> {
    const { limit, page } = paginationDto;
    const skip = (page - 1) * limit;

    try {
      const [total, data] = await Promise.all([
        this.stockRepository.count({ where: { isActive: true } }),
        this.stockRepository.find({
          where: { isActive: true },
          take: limit,
          skip: skip,
          relations: ['product', 'warehouse'],
        }),
      ]);

      const lastPage = Math.ceil(total / limit);

      return {
        meta: {
          page,
          limit,
          lastPage,
          total,
        },
        data,
      };
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async findOne(id: string): Promise<StockEntity> {
    try {
      const stock = await this.stockRepository.findOne({
        where: { id, isActive: true },
        relations: ['product', 'warehouse'],
      });
      if (!stock) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Stock not found',
        });
      }

      return stock;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async update(
    id: string,
    updateStockDto: UpdateStockDto,
  ): Promise<UpdateResult> {
    try {
      const stock = await this.stockRepository.update(
        { id, isActive: true },
        updateStockDto,
      );
      if (stock.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Stock not found',
        });
      }

      return stock;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<UpdateResult> {
    try {
      const stock = await this.stockRepository.update(
        { id, isActive: true },
        { isActive: false },
      );
      if (stock.affected === 0) {
        throw new ManagerError({
          type: 'NOT_FOUND',
          message: 'Stock not found',
        });
      }

      return stock;
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }
}
