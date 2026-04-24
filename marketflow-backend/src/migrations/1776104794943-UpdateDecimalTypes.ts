import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateDecimalTypes1776104794943 implements MigrationInterface {
    name = 'UpdateDecimalTypes1776104794943'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "delivery" DROP COLUMN "shopping_cost"`);
        await queryRunner.query(`ALTER TABLE "delivery" ADD "shopping_cost" numeric(12,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "discount" DROP COLUMN "percentage"`);
        await queryRunner.query(`ALTER TABLE "discount" ADD "percentage" numeric(12,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "discount" DROP COLUMN "amount"`);
        await queryRunner.query(`ALTER TABLE "discount" ADD "amount" numeric(12,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "price"`);
        await queryRunner.query(`ALTER TABLE "product" ADD "price" numeric(12,2) NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "price"`);
        await queryRunner.query(`ALTER TABLE "product" ADD "price" double precision NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "discount" DROP COLUMN "amount"`);
        await queryRunner.query(`ALTER TABLE "discount" ADD "amount" double precision NOT NULL`);
        await queryRunner.query(`ALTER TABLE "discount" DROP COLUMN "percentage"`);
        await queryRunner.query(`ALTER TABLE "discount" ADD "percentage" double precision NOT NULL`);
        await queryRunner.query(`ALTER TABLE "delivery" DROP COLUMN "shopping_cost"`);
        await queryRunner.query(`ALTER TABLE "delivery" ADD "shopping_cost" double precision NOT NULL DEFAULT '0'`);
    }

}
