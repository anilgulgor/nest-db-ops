import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryDto } from '../../common/dto/query.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(body: CreateUserDto): Promise<import("./entities/user.entity").UserEntity>;
    list(query: QueryDto): Promise<{
        data: import("./entities/user.entity").UserEntity[];
        meta: import("../../common/dto/query.dto").PaginationMeta;
    }>;
    get(id: string): Promise<import("./entities/user.entity").UserEntity>;
    update(id: string, body: UpdateUserDto): Promise<import("./entities/user.entity").UserEntity>;
    remove(id: string): Promise<{
        readonly success: true;
    }>;
    restore(id: string): Promise<{
        readonly success: true;
    }>;
}
