import { Request, Response } from 'express';
import multer from 'multer';
import { DocumentVersionService } from '../services/document-version.service';

export class DocumentVersionController {
  private documentVersionService: DocumentVersionService;

  constructor() {
    this.documentVersionService = new DocumentVersionService();
  }

  // ─────────────────────────────────────────────
  // Multer config
  // ─────────────────────────────────────────────
  private storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, 'uploads/');
    },
    filename: (_req, file, cb) => {
      cb(null, file.originalname);
    },
  });

  public upload = multer({ storage: this.storage });

  // ─────────────────────────────────────────────
  // GET /documents/:id
  // ─────────────────────────────────────────────
  public findById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      const version = await this.documentVersionService.findById(id);

      res.json(version);
    } catch (error: any) {
      res.status(404).json({
        message: error.message ?? 'Document version not found',
      });
    }
  };

  // ─────────────────────────────────────────────
  // POST /documents/:id/versions
  // ─────────────────────────────────────────────
  public createVersion = async (req: Request, res: Response): Promise<void> => {
    try {
      const {
        documentId,
        filename,
        mimeType,
        size,
        storagePath,
        checksum,
        comment,
      } = req.body;

      const createdBy = 'system'; // luego lo conectamos con auth

      const version = await this.documentVersionService.createVersion({
        documentId,
        filename,
        mimeType,
        size,
        storagePath,
        checksum,
        createdBy,
        comment,
      });

      res.status(201).json(version);
    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  };

  // ─────────────────────────────────────────────
  // POST /documents/:id/versions/upload
  // ─────────────────────────────────────────────
  public uploadFile = async (req: Request, res: Response): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({ message: 'No file uploaded' });
        return;
      }

      const result = await this.documentVersionService.uploadFile({
        filename: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        storagePath: `/uploads/${req.file.filename}`,
        checksum: 'pending',
      });

      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        message: error.message,
      });
    }
  };
}
