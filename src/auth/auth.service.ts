// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { Role } from './enum/roles.enum';
import { AuthDto } from './dto/request-auth.dto';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}

  async validateUser(dto: AuthDto) {
    const user = await this.users.findByEmail(dto.email); // debe traer: id, email, password, rol
    if (!user) return null;

    const ok = await bcrypt.compare(dto.password, user.password);
    if (!ok) return null;

    const { password, ...safe } = user; // safe: { id, email, rol, ... }
    return safe;
  }

  // ✅ Firma con 'rol' (no 'roles')
  signAccessToken(user: { id: number; email: string; rol: Role }) {
    return this.jwt.sign({
      sub: user.id,
      email: user.email,
      rol: user.rol,
    });
  }
}
