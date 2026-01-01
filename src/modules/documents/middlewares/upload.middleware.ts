import multer from 'multer';
import path from 'path';
import fs from 'fs';

const storageRoot = path.resolve(process.cwd(), 'storage', 'documents');

if (!fs.existsSync(storageRoot)) {
  fs.mkdirSync(storageRoot, { recursive: true });
}

export const upload = multer({
  storage: multer.diskStorage({
    destination: (req, _file, cb) => {
      const documentId = req.params.id;
      const folder = path.join(storageRoot, documentId);

      if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
      }

      cb(null, folder);
    },

    filename: (_req, file, cb) => {
      const safeName = file.originalname.replace(/[^\w.\-]/g, '_');
      cb(null, `${Date.now()}-${safeName}`);
    },
  }),

  limits: {
    fileSize: 25 * 1024 * 1024, // 25 MB
  },
});
