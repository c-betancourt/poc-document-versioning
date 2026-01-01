import { Request, Response } from 'express';
import { DocumentService } from '../services/document.service';

export class DocumentController {
  private service = new DocumentService();

  /**
   * Crear documento
   */
  create = async (req: Request, res: Response) => {
    try {
      const {
        code,
        title,
        description,
        process_id,
        created_by,
      } = req.body;

      if (!code || !title || !process_id || !created_by) {
        return res.status(400).json({
          message: 'Missing required fields',
        });
      }

      const document = await this.service.createDocument({
        code,
        title,
        description,
        processId: process_id,
        createdBy: created_by,
      });

      return res.status(201).json(document);
    } catch (error: any) {
      return res.status(500).json({
        message: 'Error creating document',
        error: error.message,
      });
    }
  };

  /**
   * Obtener documento por ID
   */
  findById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const document = await this.service.findById(id);

      if (!document) {
        return res.status(404).json({
          message: 'Document not found',
        });
      }

      return res.json(document);
    } catch (error: any) {
      return res.status(500).json({
        message: 'Error fetching document',
        error: error.message,
      });
    }
  };
}
