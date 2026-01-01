import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { DocumentEntity } from './document.entity';

@Entity('document_versions')
export class DocumentVersionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => DocumentEntity, (doc) => doc.versions)
  @JoinColumn({ name: 'document_id' })
  document!: DocumentEntity;

  @Column()
  version_number!: number;

  @Column()
  filename!: string;

  @Column()
  mime_type!: string;

  @Column()
  size!: number;

  @Column()
  storage_path!: string;

  @Column()
  checksum!: string;

  @Column()
  status!: string;

  @Column()
  created_by!: string;

  @Column({ nullable: true })
  comment?: string;
}
