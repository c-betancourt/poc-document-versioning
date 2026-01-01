import { MigrationInterface, QueryRunner } from "typeorm";

export class InitDocuments1767241643169 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {

    // ENUM para estados de versión
    await queryRunner.query(`
      CREATE TYPE "document_version_status_enum" AS ENUM (
        'DRAFT',
        'SUBMITTED',
        'APPROVED',
        'REJECTED',
        'ARCHIVED'
      )
    `);

    // Tabla documents
    await queryRunner.query(`
      CREATE TABLE "documents" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "code" character varying NOT NULL,
        "title" character varying NOT NULL,
        "description" text,
        "process_id" uuid NOT NULL,
        "active" boolean NOT NULL DEFAULT true,
        "created_by" uuid NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_documents_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_documents_code" UNIQUE ("code")
      )
    `);

    // Tabla document_versions
    await queryRunner.query(`
      CREATE TABLE "document_versions" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "document_id" uuid NOT NULL,
        "version_number" integer NOT NULL,
        "filename" character varying NOT NULL,
        "mime_type" character varying NOT NULL,
        "size" bigint NOT NULL,
        "storage_path" character varying NOT NULL,
        "checksum" character varying NOT NULL,
        "status" "document_version_status_enum" NOT NULL,
        "comment" text,
        "created_by" uuid NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_document_versions_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_document_version_number" UNIQUE ("document_id", "version_number")
      )
    `);

    // FK document_versions → documents
    await queryRunner.query(`
      ALTER TABLE "document_versions"
      ADD CONSTRAINT "FK_document_versions_document"
      FOREIGN KEY ("document_id") REFERENCES "documents"("id")
      ON DELETE NO ACTION
      ON UPDATE NO ACTION
    `);

    // Tabla audit_logs
    await queryRunner.query(`
      CREATE TABLE "audit_logs" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "entity" character varying NOT NULL,
        "entity_id" uuid NOT NULL,
        "action" character varying NOT NULL,
        "old_value" jsonb,
        "new_value" jsonb,
        "performed_by" uuid NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_audit_logs_id" PRIMARY KEY ("id")
      )
    `);

    // 🔒 ÍNDICE PARCIAL CRÍTICO: solo una versión APPROVED por documento
    await queryRunner.query(`
      CREATE UNIQUE INDEX "uniq_document_approved_version"
      ON document_versions (document_id)
      WHERE status = 'APPROVED'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {

    await queryRunner.query(`
      DROP INDEX IF EXISTS "uniq_document_approved_version"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "audit_logs"
    `);

    await queryRunner.query(`
      ALTER TABLE "document_versions" DROP CONSTRAINT IF EXISTS "FK_document_versions_document"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "document_versions"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "documents"
    `);

    await queryRunner.query(`
      DROP TYPE IF EXISTS "document_version_status_enum"
    `);
  }
}
