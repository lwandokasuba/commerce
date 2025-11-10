/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Inject, Injectable, Logger, Scope } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';
import { User } from '../users/entities/users.entity';

@Injectable({ scope: Scope.REQUEST })
export class ProductService {
  private readonly logger = new Logger(ProductService.name, {
    timestamp: true,
  });

  constructor(
    @Inject(REQUEST) private request: Request & { user: User },
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(CreateProductDto: CreateProductDto) {
    // const user_id = this.request.user?.id;
    // if (!user_id) {
    //   throw new Error('User is required');
    // }
    this.logger.log(
      `Creating a new product with data: ${JSON.stringify(CreateProductDto)}`,
    );
    return await this.productsRepository
      .save({ ...CreateProductDto })
      .catch((error: any) => {
        const message = `Error creating product: ${error?.detail ?? error?.message}`;
        this.logger.error(message, JSON.stringify(error));
        throw new Error(message);
      });
  }

  async findAll() {
    this.logger.log('Fetching all products');
    return await this.productsRepository.find().catch((error: any) => {
      const message = `Error fetching products: ${error?.detail ?? error?.message}`;
      this.logger.error(message, JSON.stringify(error));
      throw new Error(message);
    });
  }

  async findOne(id: string) {
    this.logger.log(`Fetching product with ID: ${id}`);
    return await this.productsRepository
      .findOne({ where: { id } })
      .catch((error: any) => {
        const message = `Error fetching product with ID ${id}: ${error?.detail ?? error?.message}`;
        this.logger.error(message, JSON.stringify(error));
        throw new Error(message);
      });
  }

  async update(id: string, UpdateProductDto: UpdateProductDto) {
    this.logger.log(
      `Updating product with ID ${id} with data: ${JSON.stringify(UpdateProductDto)}`,
    );
    return await this.productsRepository
      .update(id, UpdateProductDto)
      .then(async (result) => {
        if (result?.affected === 0) {
          throw new Error('No changes made.');
        }
        this.logger.log(
          `product with ID ${id} updated successfully, ${result.affected} affected`,
        );
        return await this.findOne(id);
      })
      .catch((error: any) => {
        const message = `Error updating product with ID ${id}: ${error?.detail ?? error?.message}`;
        this.logger.error(message, JSON.stringify(error));
        throw new Error(message);
      });
  }

  async remove(id: string) {
    this.logger.log(`Removing product with ID: ${id}`);
    return await this.productsRepository
      .delete(id)
      .then((result) => {
        if (result?.affected === 0) {
          throw new Error('No changes made.');
        }
        this.logger.log(
          `product with ID ${id} removed successfully, ${result?.affected} affected`,
        );
      })
      .catch((error: any) => {
        const message = `Error removing product with ID ${id}: ${error?.detail ?? error?.message}`;
        this.logger.error(message, JSON.stringify(error));
        throw new Error(message);
      });
  }
}
