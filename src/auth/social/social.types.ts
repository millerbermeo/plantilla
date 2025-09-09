import { OAuthProvider } from "./providers.enum";

export interface SocialProfile {
  provider: OAuthProvider;
  providerUserId: string;
  email?: string | null;
  name?: string;
  avatar?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: Date;
}