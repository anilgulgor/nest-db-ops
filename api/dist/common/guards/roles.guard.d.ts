import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class RolesGuard implements CanActivate {
    private readonly allowedRoles;
    constructor(allowedRoles?: ReadonlyArray<string>);
    canActivate(context: ExecutionContext): boolean;
}
