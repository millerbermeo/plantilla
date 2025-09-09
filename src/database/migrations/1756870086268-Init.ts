import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1756870086268 implements MigrationInterface {
    name = 'Init1756870086268'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."users_rol_enum" AS ENUM('administrador', 'comercio')`);
        await queryRunner.query(`ALTER TABLE "users" ADD "rol" "public"."users_rol_enum" NOT NULL DEFAULT 'comercio'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "rol"`);
        await queryRunner.query(`DROP TYPE "public"."users_rol_enum"`);
    }

}
