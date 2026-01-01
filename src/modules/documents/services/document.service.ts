import { AppDataSource } from '../../../config/data-source';
import { DocumentEntity } from '../entities/document.entity';
import { AuditService } from './audit.service';

export class DocumentService {
  private repo = AppDataSource.getRepository(DocumentEntity);
  private audit = new AuditService();

  async createDocument(input: {
    code: string;
    title: string;
    description?: string;
    processId: string;
    createdBy: string;
  }): Promise<DocumentEntity> {

    const document = this.repo.create({
      code: input.code,
      title: input.title,
      description: input.description,
      process_id: input.processId,
      created_by: input.createdBy,
      active: true,
    });

    const saved = await this.repo.save(document);

    await this.audit.log({
      entity: 'Document',
      entityId: saved.id,
      action: 'CREATE',
      newValue: saved,
      performedBy: input.createdBy,
    });

    return saved;
  }

  async findById(id: string): Promise<DocumentEntity | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['versions'],
    });
  }
}
