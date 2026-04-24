import { MigrationInterface, QueryRunner } from "typeorm";

export class AddMissingIndexes1773975765546 implements MigrationInterface {
    name = 'AddMissingIndexes1773975765546'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE INDEX "IDX_33713f7c8815d9a642eee29cb9" ON "customer" ("is_active") `);
        await queryRunner.query(`CREATE INDEX "IDX_52ae114addce0b1475ab619125" ON "customer" ("city") `);
        await queryRunner.query(`CREATE INDEX "IDX_ac1455877a69957f7466d5dc78" ON "customer" ("name") `);
        await queryRunner.query(`CREATE INDEX "IDX_ecf6af1232b8a11d0b0982ac40" ON "employee" ("is_active") `);
        await queryRunner.query(`CREATE INDEX "IDX_01cfe107667777dfada4bfc272" ON "employee" ("city") `);
        await queryRunner.query(`CREATE INDEX "IDX_817d1d427138772d47eca04885" ON "employee" ("email") `);
        await queryRunner.query(`CREATE INDEX "IDX_e97a7f3c48c04b54ffc24e5fc7" ON "employee" ("name") `);
        await queryRunner.query(`CREATE INDEX "IDX_ecef71a950bb1982605d9ae519" ON "order" ("is_active", "order_date") `);
        await queryRunner.query(`CREATE INDEX "IDX_4520ffccbbf097eb7ee30d4996" ON "order" ("order_date") `);
        await queryRunner.query(`CREATE INDEX "IDX_cd7812c96209c5bdd48a6b858b" ON "order" ("customer_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_4f03c67b5fd418aa425d57a950" ON "order" ("is_active") `);
        await queryRunner.query(`CREATE INDEX "IDX_1a0b9ca9e49d39cd51b667dd7e" ON "order_details" ("is_active") `);
        await queryRunner.query(`CREATE INDEX "IDX_ce1f689e43b39edd9330cadaeb" ON "order_details" ("product_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_3ff3367344edec5de2355a562e" ON "order_details" ("order_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_a49c216caa243ae6c1943c70eb" ON "product" ("is_active", "category_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_97bbe59fdd40a53bd9c95b6c01" ON "product" ("supplier_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_0dce9bc93c2d2c399982d04bef" ON "product" ("category_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_a433eeca0a34c58b5ac80a6a08" ON "product" ("is_active") `);
        await queryRunner.query(`CREATE INDEX "IDX_e8972132ab590cf79344815cfc" ON "stock" ("product_id", "warehouse_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_b2be25bd3e78455fe801c45e89" ON "stock" ("warehouse_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_375ba760c8cff338fc8c94b416" ON "stock" ("product_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_3590ad2c465fb6c4be17961e88" ON "stock" ("is_active") `);
        await queryRunner.query(`CREATE INDEX "IDX_26fb7dc37d01df02ecb7eb5e16" ON "user" ("is_active", "role") `);
        await queryRunner.query(`CREATE INDEX "IDX_6620cd026ee2b231beac7cfe57" ON "user" ("role") `);
        await queryRunner.query(`CREATE INDEX "IDX_3cf126e6a296167f4d4d782a84" ON "user" ("is_active") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_3cf126e6a296167f4d4d782a84"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_6620cd026ee2b231beac7cfe57"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_26fb7dc37d01df02ecb7eb5e16"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_3590ad2c465fb6c4be17961e88"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_375ba760c8cff338fc8c94b416"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b2be25bd3e78455fe801c45e89"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_e8972132ab590cf79344815cfc"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a433eeca0a34c58b5ac80a6a08"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0dce9bc93c2d2c399982d04bef"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_97bbe59fdd40a53bd9c95b6c01"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a49c216caa243ae6c1943c70eb"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_3ff3367344edec5de2355a562e"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ce1f689e43b39edd9330cadaeb"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_1a0b9ca9e49d39cd51b667dd7e"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4f03c67b5fd418aa425d57a950"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_cd7812c96209c5bdd48a6b858b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4520ffccbbf097eb7ee30d4996"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ecef71a950bb1982605d9ae519"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_e97a7f3c48c04b54ffc24e5fc7"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_817d1d427138772d47eca04885"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_01cfe107667777dfada4bfc272"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ecf6af1232b8a11d0b0982ac40"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ac1455877a69957f7466d5dc78"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_52ae114addce0b1475ab619125"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_33713f7c8815d9a642eee29cb9"`);
    }

}
