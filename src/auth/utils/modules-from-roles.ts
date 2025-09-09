// src/auth/utils/modules-from-roles.ts
import { Role } from '../enum/roles.enum';
import { AppModuleName } from '../enum/modules.enum';
import { ROLE_MODULES } from './role-modules.map';

export function modulesFromRoles(roles: Role[]): AppModuleName[] {
  const out = new Set<AppModuleName>();
  for (const r of roles) {
    const set = ROLE_MODULES[r];
    if (set) for (const m of set) out.add(m);
  }
  return [...out];
}
