import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

export enum DocumentoVersionEstado {
  BORRADOR = 'BORRADOR',
  EN_REVISION = 'EN_REVISION',
  APROBADO = 'APROBADO',
  RECHAZADO = 'RECHAZADO',
  PUBLICADO = 'PUBLICADO',
}

@Entity('documento_version')
@Index(['documentoId', 'versionMajor', 'versionMinor'])
export class DocumentoVersion {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'documento_id', type: 'uuid' })
  documentoId!: string;

  @Column({ name: 'version_major', type: 'int', default: 1 })
  versionMajor!: number;

  @Column({ name: 'version_minor', type: 'int', default: 0 })
  versionMinor!: number;

  @Column({
    type: 'enum',
    enum: DocumentoVersionEstado,
    default: DocumentoVersionEstado.BORRADOR,
  })
  estado!: DocumentoVersionEstado;

  @Column({ default: false })
  vigente!: boolean;

  @Column({ name: 'storage_key', type: 'text' })
  storageKey!: string;

  @Column({ name: 'nombre_original', type: 'text' })
  nombreOriginal!: string;

  @Column({ name: 'mime_type', type: 'text' })
  mimeType!: string;

  @Column({ name: 'size_bytes', type: 'bigint' })
  sizeBytes!: string;

  @Column({ length: 64 })
  sha256!: string;

  @Column({ type: 'text', nullable: true })
  comentario?: string;

  @Column({ name: 'creado_por', type: 'uuid' })
  creadoPor!: string;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn!: Date;

  @Column({ default: true })
  activo!: boolean;
}
