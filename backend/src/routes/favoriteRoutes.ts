import express, { Router, RequestHandler } from 'express';
import { getFavorites, addFavorite, removeFavorite, checkFavorite } from '../controllers/favoriteController';
import { authMiddleware } from '../middleware/authMiddleware';

const router: Router = express.Router();

// All routes require authentication
router.use(authMiddleware as RequestHandler);

// Get user's favorites
router.get('/', getFavorites as RequestHandler);

// Add to favorites
router.post('/', addFavorite as RequestHandler);

// Remove from favorites
router.delete('/:instituteId', removeFavorite as RequestHandler);

// Check if institute is favorited
router.get('/:instituteId/check', checkFavorite as RequestHandler);

export default router; 