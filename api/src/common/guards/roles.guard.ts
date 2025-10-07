import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly allowedRoles: ReadonlyArray<string> = []) {}

  canActivate(context: ExecutionContext): boolean {
    if (this.allowedRoles.length === 0) {
      return true;
    }
    const request = context.switchToHttp().getRequest<{ user?: { roles?: string[] } }>();
    const user = request.user;
    const roles = user?.roles ?? [];
    const hasRole = this.allowedRoles.some((r) => roles.includes(r));
    if (!hasRole) {
      throw new ForbiddenException('Insufficient role');
    }
    return true;
  }
}
