import { AppDataSource } from '../../../config/data-source';
import { DocumentVersionEntity } from '../entities/document-version.entity';
import { DocumentEntity } from '../entities/document.entity';

export class DocumentVersionService {
  private repo = AppDataSource.getRepository(DocumentVersionEntity);
  private documentRepo = AppDataSource.getRepository(DocumentEntity);

  /**
   * Crear una nueva versión de documento
   * @param input Datos necesarios para crear la versión del documento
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
    });

    if (!document) {
      throw new Error('Document not found');
    }

    const version = this.repo.create({
      document,
      filename: input.filename,
      mime_type: input.mimeType,
      size: input.size,
      storage_path: input.storagePath,
      checksum: input.checksum,
      status: 'DRAFT',
      created_by: input.createdBy,
      comment: input.comment,
    });

    return this.repo.save(version);
  }

  /**
   * Cambiar el estado de una versión del documento
   * @param input Contiene el ID de la versión, el nuevo estado y el ID del usuario
   */
  async changeStatus(input: {
    versionId: string;
    newStatus: string;
    userId: string;
  }) {
    const version = await this.repo.findOne({
      where: { id: input.versionId },
    });

    if (!version) {
      throw new Error('Version not found');
    }

    version.status = input.newStatus;

    return this.repo.save(version);
  }

  /**
   * Subir un archivo asociado a una versión del documento
   * @param fileData Datos del archivo para ser subido
   */
  public async uploadFile(fileData: {
    filename: string;
    mimeType: string;
    size: number;
    storagePath: string;
    checksum: string;
  }) {
    try {
      // Implementa la lógica para manejar la subida del archivo
      // Esto puede involucrar el uso de algún servicio de almacenamiento (como S3 o almacenamiento local)
      
      // Ejemplo simple de retorno de los datos para ilustrar
      return { message: 'File uploaded successfully', fileData };
    } catch (error: any) {
      // Asegurarse de que el error tenga el tipo adecuado
      throw new Error(`File upload failed: ${error.message}`);
    }
  }

  /**
   * Buscar una versión del documento por su ID
   * @param id El ID de la versión del documento a buscar
   */
  async findById(id: string) {
    const version = await this.repo.findOne({
      where: { id },
    });

    if (!version) {
      throw new Error('Version not found');
    }

    return version;
  }
}
