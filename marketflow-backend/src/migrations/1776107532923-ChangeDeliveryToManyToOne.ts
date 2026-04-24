import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeDeliveryToManyToOne1776107532923 implements MigrationInterface {
    name = 'ChangeDeliveryToManyToOne1776107532923'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "delivery" DROP CONSTRAINT "FK_25f387e171710879663e307c1bd"`);
        await queryRunner.query(`ALTER TABLE "delivery" DROP CONSTRAINT "REL_25f387e171710879663e307c1b"`);
        await queryRunner.query(`ALTER TABLE "delivery" ADD CONSTRAINT "FK_25f387e171710879663e307c1bd" FOREIGN KEY ("shipper_id") REFERENCES "shipper"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "delivery" DROP CONSTRAINT "FK_25f387e171710879663e307c1bd"`);
        await queryRunner.query(`ALTER TABLE "delivery" ADD CONSTRAINT "REL_25f387e171710879663e307c1b" UNIQUE ("shipper_id")`);
        await queryRunner.query(`ALTER TABLE "delivery" ADD CONSTRAINT "FK_25f387e171710879663e307c1bd" FOREIGN KEY ("shipper_id") REFERENCES "shipper"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
