import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt'
import { ListUsersDto } from './dto/list-users.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) { }


  async createUser(dto: CreateUserDto): Promise<User> {

    const existing = await this.usersRepository.findOne({ where: { email: dto.email } })

    if (existing) {
      throw new ConflictException('El email ya se encuentra registrado')
    }

    const salt = await bcrypt.genSalt()
    const hashedPassword = await bcrypt.hash(dto.password ?? '**************', salt)

    const user = this.usersRepository.create({
      ...dto,
      password: String(hashedPassword)
    })

    return this.usersRepository.save(user)
  }


  async listUsers(dto: ListUsersDto) {

    const {
      page = 1,
      limit = 10,
      search,
      rol,
      estado,
      sortBy = 'createdAt',
      sortOrder = 'DESC'
    } = dto


    const qb = this.usersRepository.createQueryBuilder('u')

    if (search) {
      qb.andWhere('(u.name ILIKE :search OR u.email ILIKE :search)', {
        search: `%${search}%`,
      });
    }

    if (rol) {
      qb.andWhere('u.rol = :rol', { rol })
    }

    if (estado) {
      qb.andWhere('u.estado = :estado', { estado });
    }

    qb.orderBy(`u.${sortBy}`, sortOrder.toUpperCase() as 'ASC' | 'DESC');

    qb.skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount()

    return {
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      items,
    };
  }


  async findByEmail(email: string) {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }


  async findById(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id }
    });
    if (!user) {
      throw new NotFoundException('Usuario no encontrado')
    }

    return user
  }


  async updateUser(id: number, dto: UpdateUserDto): Promise<User> {
    if (dto.email) {
      const existing = await this.usersRepository.findOne({
        where: { email: dto.email }
      })

      if (existing && existing.id !== id) {
        throw new ConflictException('El email ya está en uso por otro usuario');
      }
    }

    let hashedPassword: string | undefined

    if (dto.password && dto.password.trim() !== '') {
      const salt = await bcrypt.genSalt()
      hashedPassword = await bcrypt.hash(dto.password, salt)
    }

    const entity = await this.usersRepository.preload({
      id,
      ...dto,
      ...(hashedPassword ? { password: hashedPassword } : {})
    })

    if (!entity) {
      throw new NotFoundException("Usuario no encontrado")
    }

    const saved = await this.usersRepository.save(entity)

    const { password, ...rest } = saved as any

    return rest as User
  }


  async toggleStatus(id: number): Promise<User> {

    const user = await this.usersRepository.findOne({ where: { id } })

    if (!user) {
      throw new NotFoundException("usuario no encontrado")
    }

    const actual = (user.estado || '').toLocaleLowerCase()
    user.estado = actual === 'activo' ? 'inactivo' : 'activo'

    const saved = await this.usersRepository.save(user)

    const { password, ...rest } = saved as any
    return rest as any
  }



}
