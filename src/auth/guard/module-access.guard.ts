// src/auth/guards/module-access.guard.ts
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { APP_MODULE_KEY } from '../decorators/module-tag.decorator';
import { AppModuleName } from '../enum/modules.enum';
import { ROLE_MODULES } from '../utils/role-modules.map';
import { Role } from '../enum/roles.enum';

@Injectable()
export class ModuleAccessGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    // 1) Rutas públicas no requieren token ni rol
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (isPublic) return true;

    // 2) Módulo etiquetado en la ruta/clase
    const mod = this.reflector.getAllAndOverride<AppModuleName>(APP_MODULE_KEY, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);

    // 3) Si la ruta no tiene módulo, deja pasar (allow-by-default)
    //    Cambia a "return false" si prefieres deny-by-default y etiquetas TODO.
    if (!mod) return true;

    // 4) Un solo rol en req.user.rol
    const req = ctx.switchToHttp().getRequest();
    const user = req.user as { rol?: Role };

    if (!user?.rol) {
      throw new ForbiddenException('Sin rol asignado');
    }

    // 5) Verifica acceso del rol al módulo
    const allowed = ROLE_MODULES[user.rol]?.has(mod) ?? false;
    if (!allowed) {
      throw new ForbiddenException(`No autorizado para el módulo: ${mod}`);
    }

    return true;
  }
}
