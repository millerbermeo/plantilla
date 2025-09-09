import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from '../../users/entities/accounts.entity';
import { OAuthProvider } from './providers.enum';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AccountService {

    constructor(
        @InjectRepository(Account)
        private readonly accountRepository: Repository<Account>
    ) { }


    async findByProviderId(provider: OAuthProvider, providerUserId: string) {
        return this.accountRepository.findOne({
            where: { provider, providerUserId },
            relations: ['user']
        })
    }

    async createForUser(user: User, data: {
        provider: OAuthProvider,
        providerUserId: string,
        email?: string | null,
        name?: string | null,
        avatar?: string | null,
        accessToken?: string | null,
        refreshToken?: string | null,
        expiresAt?: Date | null
    }) {
        const account = this.accountRepository.create({
            user: { id: user.id },
            provider: data.provider,
            providerUserId: data.providerUserId,
            email: data.email ?? null,    // <- estás pasando null
            name: data.name ?? null,
            avatar: data.avatar ?? null,
            accessToken: data.accessToken ?? null,
            refreshToken: data.refreshToken ?? null,
            expiresAt: data.expiresAt ?? null,
            lastUsedAt: new Date(),
        })

        return this.accountRepository.save(account)
    }


    async updateTokens(accountId: number, patch: Partial<Account>) {
        await this.accountRepository.update(accountId, { ...patch, lastUsedAt: new Date() })
        return this.accountRepository.findOne({ where: { id: accountId }, relations: { user: true } });
    }

}
