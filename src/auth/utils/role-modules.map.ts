// auth/role-modules.map.ts
import { Role } from '../enum/roles.enum';
import { AppModuleName } from '../enum/modules.enum';

export const ADMIN_MODULES: AppModuleName[] = [
  AppModuleName.DASHBOARD,
  AppModuleName.USERS,
  AppModuleName.PRODUCTS,
  AppModuleName.ORDERS,
  AppModuleName.REPORTS,
];

export const COMERCIO_MODULES: AppModuleName[] = [
  AppModuleName.DASHBOARD,
  AppModuleName.PRODUCTS,
  AppModuleName.ORDERS,
];

// Versión en Set (más rápida para contains):
export const ROLE_MODULES: Record<Role, ReadonlySet<AppModuleName>> = {
  [Role.ADMIN]: new Set<AppModuleName>(ADMIN_MODULES),
  [Role.COMERCIO]: new Set<AppModuleName>(COMERCIO_MODULES),
};
