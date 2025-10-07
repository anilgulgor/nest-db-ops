import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { UserEntity } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly usersRepo;
    private readonly jwtService;
    constructor(usersRepo: Repository<UserEntity>, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<UserEntity | null>;
    login(input: LoginDto): Promise<{
        accessToken: string;
        user: UserEntity;
    }>;
}
