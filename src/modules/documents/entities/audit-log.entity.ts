import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('audit_logs')
export class AuditLogEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  entity!: string;

  @Column({ type: 'uuid' })
  entity_id!: string;

  @Column()
  action!: string;

  @Column({ type: 'jsonb', nullable: true })
  old_value?: any;

  @Column({ type: 'jsonb', nullable: true })
  new_value?: any;

  @Column({ type: 'uuid' })
  performed_by!: string;

  @CreateDateColumn()
  created_at!: Date;
}
