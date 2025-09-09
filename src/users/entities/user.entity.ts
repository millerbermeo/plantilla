import { Role } from 'src/auth/enum/roles.enum';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Account } from './accounts.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 150, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, select: false })
  password: string;

  @Column({ type: 'enum', enum: Role, default: Role.COMERCIO })
  rol: Role

  @Column({ name: 'estado', default: 'activo' })
  estado: string

  @Column({ name: 'telefono', nullable: true, length: 15 })
  telefono?: string

  @Column({ name: 'direccion', nullable: true, length: 255 })
  direccion?: string

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;


  //REACIONES

  @OneToMany(() => Account, account => account.user)
  accounts: Account[];




}
