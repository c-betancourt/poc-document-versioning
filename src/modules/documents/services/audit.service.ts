import { AppDataSource } from '../../../config/data-source';
import { AuditLogEntity } from '../entities/audit-log.entity';

export class AuditService {
  private repo = AppDataSource.getRepository(AuditLogEntity);

  async log(input: {
    entity: string;
    entityId: string;
    action: string;
    newValue?: unknown;
    oldValue?: unknown;
    performedBy: string;
  }) {
    const entry = this.repo.create({
      entity: input.entity,
      entity_id: input.entityId,
      action: input.action,
      new_value: input.newValue,
      old_value: input.oldValue,
      performed_by: input.performedBy,
    });

    await this.repo.save(entry);
  }
}
