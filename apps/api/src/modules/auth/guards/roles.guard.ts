import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { AuthenticatedUser, RoleType } from '@experiencestays/types';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<RoleType[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const { user }: { user: AuthenticatedUser } = context.switchToHttp().getRequest();

    if (!user || !user.roles) {
      throw new ForbiddenException('Access denied: insufficient privileges');
    }

    const hasRole = requiredRoles.some((role) => user.roles.includes(role));
    const isSubAdmin =
      requiredRoles.includes(RoleType.SUPER_ADMIN) &&
      Array.isArray((user as any).adminPermissions) &&
      (user as any).adminPermissions.length > 0;

    if (!hasRole && !isSubAdmin) {
      throw new ForbiddenException(`Access denied: requires one of [${requiredRoles.join(', ')}] role`);
    }

    return true;
  }
}
