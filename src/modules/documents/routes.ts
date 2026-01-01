import { Router } from 'express';
import DocumentVersionController from './controllers/document-version.controller';

const router = Router();
const controller = new DocumentVersionController();

router.get('/documents/:id', controller.findById);

router.post(
  '/documents/:id/versions/upload',
  controller.uploadMiddleware,
  controller.uploadFile
);

export default router;
