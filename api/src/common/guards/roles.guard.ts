import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles?.length) return true;

    const { user } = context.switchToHttp().getRequest();
    if (!user) return false;

    const roleHierarchy: Record<Role, number> = {
      [Role.EDITOR]: 1,
      [Role.ADMIN]: 2,
      [Role.SUPER_ADMIN]: 3,
    };

    const userLevel = roleHierarchy[user.role as Role] ?? 0;
    return requiredRoles.some((role) => userLevel >= roleHierarchy[role]);
  }
}
