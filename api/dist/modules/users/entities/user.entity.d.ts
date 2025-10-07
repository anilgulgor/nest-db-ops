export declare enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN"
}
export declare class UserEntity {
    id: string;
    email: string;
    passwordHash: string;
    roles: UserRole[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date | null;
}
