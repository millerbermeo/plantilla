import { Seeder } from 'typeorm-extension'
import { DataSource } from 'typeorm'
import { User } from 'src/users/entities/user.entity'
import * as bcrypt from 'bcrypt'

export default class UserSeeder implements Seeder {
    public async run(dataSource: DataSource): Promise<void> {
        const repo = dataSource.getRepository(User)


        const count = await repo.count()
        if (count > 0) {
            console.log("Usuarios ya existen, seeder no ejecutado")
        }

        const passwordHash = await bcrypt.hash('123123', 10)

        await repo.insert([
            {
                name: 'Admin',
                email: 'admin@example.com',
                password: passwordHash
            },
            {
                name: 'Test User',
                email: 'user@example.com',
                password: passwordHash,
            },
        ])
    }
}