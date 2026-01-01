import { AppDataSource } from '../config/data-source';
import { DocumentService } from '../modules/documents/services/document.service';
import { DocumentVersionService } from '../modules/documents/services/document-version.service';

async function run() {
  await AppDataSource.initialize();

  const docService = new DocumentService();
  const versionService = new DocumentVersionService();

  const doc = await docService.createDocument({
    code: 'DOC-001',
    title: 'Documento de prueba',
    processId: crypto.randomUUID(),
    createdBy: crypto.randomUUID(),
  });

  console.log('Documento creado:', doc.id);

  const version = await versionService.createVersion({
    documentId: doc.id,
    filename: 'archivo.pdf',
    mimeType: 'application/pdf',
    size: 12345,
    storagePath: '/tmp/archivo.pdf',
    checksum: 'abc123',
    createdBy: crypto.randomUUID(),
  });

  console.log('Versión creada:', version.id);

  await AppDataSource.destroy();
}

run();
