import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../types';
import { Product } from '../../product/entities/product.entity';

@Entity()
export class Order extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  customerName: string;

  @Column({ type: 'text' })
  customerAddress: string;

  @Column({ type: 'decimal' })
  totalAmount: number;

  @Column({ type: 'text' })
  status: string;

  @Column('jsonb')
  products: Product[];
}
