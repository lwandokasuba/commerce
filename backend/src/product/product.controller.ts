import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { TransformInterceptor } from '../utils/interceptors';
import { BodyNotEmptyPipe } from '../utils/body-not-empty.pipe';

@ApiBearerAuth()
@ApiTags('Product')
@Controller('product')
@UseInterceptors(TransformInterceptor)
export class ProductController {
  constructor(private readonly ProductService: ProductService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiResponse({
    status: 200,
    description: 'The product has been successfully created.',
  })
  async create(@Body() CreateProductDto: CreateProductDto) {
    return await this.ProductService.create(CreateProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all products' })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved all products.',
  })
  async findAll() {
    return await this.ProductService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a product by ID' })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved the product.',
  })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.ProductService.findOne(id);
  }

  @Get(':id/loans')
  @ApiOperation({ summary: 'Retrieve a product by ID with their loans' })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved the product with their loans.',
  })
  async findOneWithLoans(@Param('id', ParseUUIDPipe) id: string) {
    return await this.ProductService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a product by ID' })
  @ApiResponse({
    status: 200,
    description: 'The product has been successfully updated.',
  })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(BodyNotEmptyPipe) UpdateProductDto: UpdateProductDto,
  ) {
    return await this.ProductService.update(id, UpdateProductDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product by ID' })
  @ApiResponse({
    status: 200,
    description: 'The product has been successfully deleted.',
  })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.ProductService.remove(id);
  }
}
