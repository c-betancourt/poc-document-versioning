import { Request, Response } from 'express';
import multer from 'multer';
import { DocumentVersionService } from '../services/document-version.service';

const SYSTEM_USER_ID = '00000000-0000-0000-0000-000000000001';

/**
 * Configuración de almacenamiento
 */
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (_req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

export default class DocumentVersionController {
  private service: DocumentVersionService;

  constructor() {
    this.service = new DocumentVersionService();
  }

  /** Middleware de subida */
  public uploadMiddleware = upload.single('file');

  /** Obtener versión por ID */
  public findById = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { id } = req.params;

      const version = await this.service.findById(id);

      if (!version) {
        return res.status(404).json({ message: 'Version not found' });
      }

      return res.json(version);
    } catch (error: any) {
      return res.status(500).json({
        message: error.message ?? 'Internal server error',
      });
    }
  };

  /** Crear versión + subir archivo */
  public uploadFile = async (req: Request, res: Response): Promise<Response> => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const { id } = req.params;

      const version = await this.service.createVersion({
        documentId: id,
        filename: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        storagePath: req.file.path,
        checksum: 'pending',
        createdBy: SYSTEM_USER_ID,
      });

      return res.status(201).json({
        message: 'File uploaded successfully',
        fileData: version,
      });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message ?? 'Internal server error',
      });
    }
  };
}
