import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserEntity, UserRole } from './entities/user.entity';
import { Repository } from 'typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import * as argon2 from 'argon2';

describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<UserEntity>;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
    exist: jest.fn(),
    createQueryBuilder: jest.fn(),
    softDelete: jest.fn(),
    restore: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get<Repository<UserEntity>>(
      getRepositoryToken(UserEntity),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createUser', () => {
    it('should create a user successfully', async () => {
      const createUserDto = {
        email: 'test@example.com',
        password: 'password123',
        isActive: true,
      };

      mockRepository.exist.mockResolvedValue(false);
      mockRepository.create.mockReturnValue({
        email: createUserDto.email,
        passwordHash: 'hashed-password',
        isActive: true,
        roles: [UserRole.USER],
      });
      mockRepository.save.mockResolvedValue({
        id: 'uuid',
        ...createUserDto,
        passwordHash: 'hashed-password',
        roles: [UserRole.USER],
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const result = await service.createUser(createUserDto);

      expect(mockRepository.exist).toHaveBeenCalledWith({
        where: { email: createUserDto.email },
      });
      expect(mockRepository.create).toHaveBeenCalled();
      expect(mockRepository.save).toHaveBeenCalled();
      expect(result.email).toBe(createUserDto.email);
    });

    it('should throw ConflictException if email already exists', async () => {
      const createUserDto = {
        email: 'existing@example.com',
        password: 'password123',
      };

      mockRepository.exist.mockResolvedValue(true);

      await expect(service.createUser(createUserDto)).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('findById', () => {
    it('should return user if found', async () => {
      const userId = 'uuid';
      const user = { id: userId, email: 'test@example.com' };

      mockRepository.findOne.mockResolvedValue(user);

      const result = await service.findById(userId);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(result).toBe(user);
    });

    it('should throw NotFoundException if user not found', async () => {
      const userId = 'uuid';

      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findById(userId)).rejects.toThrow(NotFoundException);
    });
  });

  describe('softDelete', () => {
    it('should soft delete user', async () => {
      const userId = 'uuid';
      const user = { id: userId, email: 'test@example.com' };

      mockRepository.findOne.mockResolvedValue(user);
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.softDelete(userId);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(mockRepository.softDelete).toHaveBeenCalledWith({ id: userId });
    });
  });
});
