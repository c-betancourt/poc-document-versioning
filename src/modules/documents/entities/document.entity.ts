import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { DocumentVersionEntity } from './document-version.entity';

@Entity('documents')
export class DocumentEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  code!: string;

  @Column()
  title!: string;

  @Column({ nullable: true })
  description?: string;

  @Column()
  process_id!: string;

  @Column()
  created_by!: string;

  @Column({ default: true })
  active!: boolean;

  @OneToMany(() => DocumentVersionEntity, v => v.document)
  versions!: DocumentVersionEntity[];
}
