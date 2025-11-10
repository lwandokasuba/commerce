/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  Column,
  // CreateDateColumn,
  PrimaryGeneratedColumn,
  // UpdateDateColumn,
} from 'typeorm';

export class BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text', default: Date.now().toString() })
  createdDate: Date;

  @Column({ type: 'text', default: Date.now().toString() })
  updatedDate: Date;
}

export class Session {
  access_token: string;
  createdDate: Date;
  expiresIn: string;
}
