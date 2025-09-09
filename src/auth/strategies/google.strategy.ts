// src/auth/strategies/google.strategy.ts
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { Injectable } from '@nestjs/common';
import { SocialAuthService } from '../social/social-auth.service';
import { OAuthProvider } from '../social/providers.enum';
import { EnvConfig } from 'src/config/env-config';

console.log('[GoogleStrategy] file loaded');

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  
  constructor(private socialAuth: SocialAuthService) {
    console.log('GOOGLE_CALLBACK_URL =', EnvConfig.authUrl);

    super({
      clientID: EnvConfig.authClient!,
      clientSecret: EnvConfig.authClientSecret!,
      callbackURL: EnvConfig.authUrl!,
      scope: ['profile', 'email'],
      passReqToCallback: false,
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ) {
    const { id, displayName, emails, photos, _json } = profile;

    const safeUser = await this.socialAuth.upsertFromProvider({
      provider: OAuthProvider.GOOGLE,
      providerUserId: id,
      email: emails?.[0]?.value ?? null,
      name: displayName ?? _json?.name ?? null,
      avatar: photos?.[0]?.value ?? _json?.picture ?? null,
      accessToken,
      refreshToken,
    });

    return done(null, safeUser);
  }
}
