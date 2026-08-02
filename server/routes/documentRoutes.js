import { Router } from 'express';
import {
  handleListDocuments,
  handleDeleteDocument,
  handleReindexDocument,
} from '../controllers/documentController.js';

const router = Router();

router.get('/documents', handleListDocuments);
router.delete('/documents/:id', handleDeleteDocument);
router.post('/reindex', handleReindexDocument);

export default router;
