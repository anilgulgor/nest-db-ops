import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryDto } from '../../common/dto/query.dto';
export declare class UsersService {
    private readonly usersRepo;
    constructor(usersRepo: Repository<UserEntity>);
    createUser(input: CreateUserDto): Promise<UserEntity>;
    findUsers(query: QueryDto): Promise<{
        data: UserEntity[];
        meta: import("../../common/dto/query.dto").PaginationMeta;
    }>;
    findById(id: string): Promise<UserEntity>;
    updateUser(id: string, input: UpdateUserDto): Promise<UserEntity>;
    softDelete(id: string): Promise<void>;
    restore(id: string): Promise<void>;
}
