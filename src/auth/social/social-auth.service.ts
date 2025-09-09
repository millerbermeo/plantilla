import { Injectable } from '@nestjs/common';
import { AccountService } from './accounts.service';
import { SocialProfile } from './social.types';
import { OAuthProvider } from './providers.enum';
import { UsersService } from 'src/users/users.service';
import { Role } from '../enum/roles.enum';

@Injectable()
export class SocialAuthService {
    constructor(
        private accountsService: AccountService,
        private usersService: UsersService
    ) { }


    async upsertFromProvider(profile: SocialProfile): Promise<{ id: number; email: string; rol: Role }> {

        const { provider, providerUserId, email, name, avatar, accessToken, refreshToken, expiresAt } = profile

        const existingAccount = await this.accountsService.findByProviderId(provider, providerUserId)
        if (existingAccount) {
            await this.accountsService.updateTokens(existingAccount.id, { accessToken, refreshToken, expiresAt })
            const user = existingAccount.user
            return { id: user.id, email: user.email, rol: user.rol }
        }

        let searchUser = email ? await this.usersService.findByEmail(email) : null

        if (!searchUser) {
            searchUser = await this.usersService.createUser({
                email: email ?? `${provider}:${providerUserId}@no-email.local`,
                name: name ?? 'Sin Nombre',
                rol: Role.COMERCIO,
                password: null,
                avatar,
                estado: 'activo'

            })
        } else {
            if (!searchUser.name && name) searchUser = await this.usersService.updateUser(searchUser.id, { name });

        }

        await this.accountsService.createForUser(searchUser, {
            provider,
            providerUserId,
            email: email ?? null,
            name: name ?? null,
            avatar: avatar ?? null,
            accessToken: accessToken ?? null,
            refreshToken: refreshToken ?? null,
            expiresAt: expiresAt ?? null,
        })

        return { id: searchUser.id, email: searchUser.email, rol: searchUser.rol };

    }
}