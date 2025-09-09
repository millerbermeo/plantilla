// src/auth/auth.controller.ts
import { Controller, Get, Post, Req, Res, UseGuards, HttpCode } from '@nestjs/common';
import type { Response, Request } from 'express';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local.guard';
import { JwtAuthGuard } from './guards/jwt.guard';
import { Public } from './decorators/public.decorator';
import { Role } from './enum/roles.enum';
import { modulesFromRoles } from './utils/modules-from-roles';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  // ======= LOCAL =======
  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(200)
  async login(@Req() req: Request, @Res() res: Response) {
    const safeUser = req.user as { id: number; email: string; rol: Role };

    const token = this.auth.signAccessToken(safeUser);
    res.cookie('access_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000, // 15 min
      path: '/',
    });

    const rol = safeUser.rol;
    const modules = modulesFromRoles([rol]);

    return res.send({
      ok: true,
      user: { id: safeUser.id, email: safeUser.email, rol },
      rol,
      modules,
    });
  }

  // ======= GOOGLE OAUTH =======
  // Inicia el flujo (redirige al consentimiento de Google)
  @Public()
  @Get('google')
  @UseGuards(AuthGuard('google'))
  googleAuth() {
    // Passport hace el redirect automáticamente
    
  }

  // Callback de Google
  @Public()
  @Get('google/redirect')
  @UseGuards(AuthGuard('google'))
  async googleRedirect(@Req() req: Request, @Res() res: Response) {
    const safeUser = req.user as { id: number; email: string; rol: Role };

    const token = this.auth.signAccessToken(safeUser);
    res.cookie('access_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000, // 15 min
      path: '/',
    });

    const rol = safeUser.rol;
    const modules = modulesFromRoles([rol]);

    // Opción A: responder JSON (API)
    return res.send({
      ok: true,
      user: { id: safeUser.id, email: safeUser.email, rol },
      rol,
      modules,
    });

    // Opción B: redirigir a tu frontend
    // return res.redirect(`${process.env.FRONTEND_URL}/auth/callback`);
  }

  // ======= RUTAS PROTEGIDAS =======
  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Req() req: Request) {
    const user = req.user as { sub: number; email: string; rol: Role };
    const modules = modulesFromRoles([user.rol]);
    return { id: user.sub, email: user.email, rol: user.rol, modules };
  }

  @Public()
  @Post('logout')
  @HttpCode(200)
  logout(@Res() res: Response) {
    res.clearCookie('access_token', { path: '/' });
    return res.send({ ok: true });
  }
}
