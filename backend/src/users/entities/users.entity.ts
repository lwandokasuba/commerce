/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { OmitType } from '@nestjs/swagger';
import { BaseEntity } from '../../types';
import { Column, Entity } from 'typeorm';
// import { Product } from '../../remove_product/entities/product.entity';

export enum UserRole {
  ADMIN = 'admin',
  GUEST = 'guest',
  STAFF = 'staff',
}

@Entity('users')
export class AuthUser extends BaseEntity {
  @Column({ type: 'varchar', length: 100, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 255 })
  passwordHash: string;

  @Column({ type: 'text', default: UserRole.STAFF })
  role: UserRole;

  // @OneToMany(() => Product, (product) => product.user)
  // products?: Product[];
}

export class User extends OmitType(AuthUser, [
  'passwordHash' as const,
  'createdDate' as const,
  'updatedDate' as const,
]) {}
