import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../types';

@Entity()
export class Product extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal' })
  price: number;

  @Column({ type: 'text' })
  imageUrl: string;
}
