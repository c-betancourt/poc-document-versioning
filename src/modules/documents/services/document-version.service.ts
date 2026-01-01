import { AppDataSource } from '../../../config/data-source';
import { DocumentVersionEntity } from '../entities/document-version.entity';
import { DocumentEntity } from '../entities/document.entity';

export class DocumentVersionService {
  private repo = AppDataSource.getRepository(DocumentVersionEntity);
  private documentRepo = AppDataSource.getRepository(DocumentEntity);

  /**
   * Crea una nueva versión asociada a un documento
   */
  async createVersion(input: {
    documentId: string;
    filename: string;
    mimeType: string;
    size: number;
    storagePath: string;
    checksum: string;
    createdBy: string;
    comment?: string;
  }) {
    const document = await this.documentRepo.findOne({
      where: { id: input.documentId },
      relations: ['versions'],
    });

    if (!document) {
      throw new Error('Document not found');
    }

    // calcular siguiente versión
    const nextVersion =
      document.versions?.length > 0
        ? Math.max(...document.versions.map(v => v.version_number)) + 1
        : 1;

    const entity = this.repo.create({
      document,
      version_number: nextVersion,
      filename: input.filename,
      mime_type: input.mimeType,
      size: input.size,
      storage_path: input.storagePath,
      checksum: input.checksum,
      status: 'DRAFT',
      created_by: input.createdBy,
      comment: input.comment,
    });

    return this.repo.save(entity);
  }

  /**
   * Obtener una versión por ID
   */
  async findById(id: string) {
    return this.repo.findOne({
      where: { id },
      relations: ['document'],
    });
  }
}
