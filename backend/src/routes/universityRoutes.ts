import express, { RequestHandler } from 'express';
import { 
  getAllUniversities,
  getUniversityById,
  createUniversity,
  updateUniversity,
  deleteUniversity,
  searchUniversities
} from '../controllers/universityController';
import { authMiddleware } from '../middleware/authMiddleware';
import { adminMiddleware } from '../middleware/adminMiddleware';

const router = express.Router();

// Routes publiques
router.get('/', getAllUniversities as RequestHandler);
router.get('/search', searchUniversities as RequestHandler);
router.get('/:id', getUniversityById as RequestHandler);

// Routes protégées (admin seulement)
router.post('/', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, createUniversity as RequestHandler);
router.put('/:id', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, updateUniversity as RequestHandler);
router.delete('/:id', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, deleteUniversity as RequestHandler);

export default router; 