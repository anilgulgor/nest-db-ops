import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        user: import("../users/entities/user.entity").UserEntity;
    }>;
    test(): Promise<{
        message: string;
    }>;
}
