import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1756875209730 implements MigrationInterface {
    name = 'Init1756875209730'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "estado" character varying NOT NULL DEFAULT 'activo'`);
        await queryRunner.query(`ALTER TABLE "users" ADD "telefono" character varying(15)`);
        await queryRunner.query(`ALTER TABLE "users" ADD "direccion" character varying(255)`);
        await queryRunner.query(`ALTER TABLE "users" ADD "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "users" ADD "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "updated_at"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "created_at"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "direccion"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "telefono"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "estado"`);
    }

}
