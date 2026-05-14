import express, { RequestHandler } from 'express';
import {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  deleteUser,
  updateUserRole,
  createUser,
  updateUser
} from '../controllers/userController';
import { authMiddleware } from '../middleware/authMiddleware';
import { adminMiddleware } from '../middleware/adminMiddleware';

const router = express.Router();

// Routes utilisateur
router.get('/profile', authMiddleware as RequestHandler, getUserProfile as RequestHandler);
router.put('/profile', authMiddleware as RequestHandler, updateUserProfile as RequestHandler);

// Routes protégées (admin seulement)
router.get('/', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, getAllUsers as RequestHandler);
router.post('/', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, createUser as RequestHandler);
router.put('/:id', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, updateUser as RequestHandler);
router.delete('/:id', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, deleteUser as RequestHandler);
router.put('/:id/role', authMiddleware as RequestHandler, adminMiddleware as RequestHandler, updateUserRole as RequestHandler);

export default router; 