import { Request, Response, NextFunction } from 'express';
import { db } from '../config/database';
import { AuthRequest } from '../middleware/authMiddleware';

// Get user's favorite institutes
export const getFavorites = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;

    const favorites = await db.all(`
      SELECT i.*, u.name as universityName, u.region as universityRegion
      FROM favorites f
      JOIN institutes i ON f.instituteId = i.id
      JOIN universities u ON i.universityId = u.id
      WHERE f.userId = ?
    `, [userId]);

    // Get requirements for each institute
    for (const favorite of favorites) {
      const requirements = await db.all(
        'SELECT * FROM requirements WHERE universityId = ?',
        [favorite.universityId]
      );
      favorite.requirements = requirements;
    }

    res.json(favorites);
  } catch (error) {
    next(error);
  }
};

// Add an institute to favorites
export const addFavorite = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const { instituteId } = req.body;

    // Check if institute exists
    const institute = await db.get('SELECT * FROM institutes WHERE id = ?', [instituteId]);
    if (!institute) {
      return res.status(404).json({ message: 'Institut non trouvé.' });
    }

    // Check if already favorited
    const existing = await db.get(
      'SELECT * FROM favorites WHERE userId = ? AND instituteId = ?',
      [userId, instituteId]
    );
    if (existing) {
      return res.status(400).json({ message: 'Institut déjà dans les favoris.' });
    }

    // Add to favorites
    await db.run(
      'INSERT INTO favorites (userId, instituteId) VALUES (?, ?)',
      [userId, instituteId]
    );

    res.status(201).json({ message: 'Institut ajouté aux favoris.' });
  } catch (error) {
    next(error);
  }
};

// Remove an institute from favorites
export const removeFavorite = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const { instituteId } = req.params;

    const result = await db.run(
      'DELETE FROM favorites WHERE userId = ? AND instituteId = ?',
      [userId, instituteId]
    );

    if (result.changes === 0) {
      return res.status(404).json({ message: 'Favori non trouvé.' });
    }

    res.json({ message: 'Institut retiré des favoris.' });
  } catch (error) {
    next(error);
  }
};

// Check if an institute is favorited by the user
export const checkFavorite = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const { instituteId } = req.params;

    const favorite = await db.get(
      'SELECT * FROM favorites WHERE userId = ? AND instituteId = ?',
      [userId, instituteId]
    );

    res.json({ isFavorite: !!favorite });
  } catch (error) {
    next(error);
  }
}; 