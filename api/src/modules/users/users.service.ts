import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryDto } from '../../common/dto/query.dto';
import {
  applyFilters,
  applySearch,
  applySorting,
  buildAndPaginate,
} from '../../common/utils/query-builder';
import * as argon2 from 'argon2';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepo: Repository<UserEntity>,
  ) {}

  async createUser(input: CreateUserDto): Promise<UserEntity> {
    const exists = await this.usersRepo.exist({
      where: { email: input.email },
    });
    if (exists) throw new ConflictException('Email already registered');
    const passwordHash = await argon2.hash(input.password);
    const user = this.usersRepo.create({
      email: input.email,
      passwordHash,
      isActive: input.isActive ?? true,
      roles: [UserRole.USER],
    });
    return await this.usersRepo.save(user);
  }

  async findUsers(query: QueryDto) {
    const qb = this.usersRepo.createQueryBuilder('u');
    applySorting(qb, 'u', query.sort);
    applySearch(qb, 'u', query, { fields: ['email'] });
    applyFilters(qb, 'u', query.filters);
    return await buildAndPaginate(qb, 'u', query);
  }

  async findById(id: string): Promise<UserEntity> {
    const user = await this.usersRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateUser(id: string, input: UpdateUserDto): Promise<UserEntity> {
    const user = await this.findById(id);
    if (input.password) {
      user.passwordHash = await argon2.hash(input.password);
    }
    if (typeof input.isActive === 'boolean') {
      user.isActive = input.isActive;
    }
    return await this.usersRepo.save(user);
  }

  async softDelete(id: string): Promise<void> {
    await this.findById(id);
    await this.usersRepo.softDelete({ id });
  }

  async restore(id: string): Promise<void> {
    await this.usersRepo.restore({ id });
  }
}
