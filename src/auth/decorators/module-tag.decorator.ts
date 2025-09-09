// auth/decorators/module-tag.decorator.ts
import { SetMetadata } from '@nestjs/common';
import { AppModuleName } from '../enum/modules.enum';

export const APP_MODULE_KEY = 'app_module';
export const ModuleTag = (mod: AppModuleName) => SetMetadata(APP_MODULE_KEY, mod);
