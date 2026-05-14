import { Request, Response, NextFunction } from 'express';
import { db } from '../config/database';
import bcrypt from 'bcryptjs';
import { AuthRequest } from '../middleware/authMiddleware';
import { validateUserData } from '../utils/validation';

// Obtenir le profil de l'utilisateur connecté
export const getUserProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const user = await db.get(
      'SELECT id, full_name, email, role FROM users WHERE id = ?',
      [userId]
    );

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json(user);
  } catch (error) {
    console.error('Erreur lors de la récupération du profil:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Mettre à jour le profil de l'utilisateur
export const updateUserProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { fullName, email, currentPassword, newPassword } = req.body;

    const user = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Vérifier si l'email est déjà utilisé par un autre utilisateur
    if (email !== user.email) {
      const emailExists = await db.get('SELECT id FROM users WHERE email = ? AND id != ?', [email, userId]);
      if (emailExists) {
        return res.status(400).json({ message: 'Cet email est déjà utilisé' });
      }
    }

    // Si un nouveau mot de passe est fourni, vérifier l'ancien mot de passe
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ message: 'Le mot de passe actuel est requis' });
      }

      const validPassword = await bcrypt.compare(currentPassword, user.password);
      if (!validPassword) {
        return res.status(400).json({ message: 'Mot de passe actuel incorrect' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      await db.run(
        'UPDATE users SET full_name = ?, email = ?, password = ? WHERE id = ?',
        [fullName, email, hashedPassword, userId]
      );
    } else {
      await db.run(
        'UPDATE users SET full_name = ?, email = ? WHERE id = ?',
        [fullName, email, userId]
      );
    }

    res.json({ message: 'Profil mis à jour avec succès' });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du profil:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Obtenir tous les utilisateurs (admin seulement)
export const getAllUsers = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const users = await db.all('SELECT id, fullName, email, isAdmin FROM users');
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// Supprimer un utilisateur (admin seulement)
export const deleteUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const user = await db.get('SELECT * FROM users WHERE id = ?', [id]);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    }

    // Prevent admin from deleting themselves
    if (user.id === req.user?.id) {
      return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte.' });
    }

    await db.run('DELETE FROM users WHERE id = ?', [id]);
    res.json({ message: 'Utilisateur supprimé avec succès.' });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour le rôle d'un utilisateur (admin seulement)
export const updateUserRole = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { isAdmin } = req.body;

    // Check if user exists
    const user = await db.get('SELECT * FROM users WHERE id = ?', [id]);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    }

    // Prevent admin from changing their own role
    if (user.id === req.user?.id) {
      return res.status(400).json({ message: 'Vous ne pouvez pas modifier votre propre rôle.' });
    }

    await db.run('UPDATE users SET isAdmin = ? WHERE id = ?', [isAdmin, id]);
    res.json({ message: 'Rôle utilisateur mis à jour avec succès.' });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { fullName, email, currentPassword, newPassword } = req.body;
    const userId = req.user?.id;

    // Check if user exists
    const user = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    }

    // Verify current password
    const validPassword = await bcrypt.compare(currentPassword, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Mot de passe actuel incorrect.' });
    }

    // Check if new email is already taken
    if (email !== user.email) {
      const existingUser = await db.get('SELECT * FROM users WHERE email = ? AND id != ?', [email, userId]);
      if (existingUser) {
        return res.status(400).json({ message: 'Cet email est déjà utilisé.' });
      }
    }

    // Update user data
    let query = 'UPDATE users SET fullName = ?, email = ?';
    const params: any[] = [fullName, email];

    // Hash and update new password if provided
    if (newPassword) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      query += ', password = ?';
      params.push(hashedPassword);
    }

    query += ' WHERE id = ?';
    params.push(userId);

    await db.run(query, params);
    res.json({ message: 'Profil mis à jour avec succès.' });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password, isAdmin } = req.body;

    // Validate user data
    const validationError = validateUserData({ fullName, email, password });
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    // Check if user already exists
    const existingUser = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser) {
      return res.status(400).json({ message: 'Un utilisateur avec cet email existe déjà' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const result = await db.run(
      'INSERT INTO users (fullName, email, password, isAdmin) VALUES (?, ?, ?, ?)',
      [fullName, email, hashedPassword, isAdmin ? 1 : 0]
    );

    const newUser = await db.get(
      'SELECT id, fullName, email, isAdmin FROM users WHERE id = ?',
      [result.lastID]
    );

    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Erreur lors de la création de l\'utilisateur' });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    const { fullName, email, password, isAdmin } = req.body;

    // Check if user exists
    const existingUser = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
    if (!existingUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // If email is being updated, check if it's already taken
    if (email && email !== existingUser.email) {
      const emailTaken = await db.get(
        'SELECT * FROM users WHERE email = ? AND id != ?',
        [email, userId]
      );
      if (emailTaken) {
        return res.status(400).json({ message: 'Cet email est déjà utilisé' });
      }
    }

    // Prepare update query and parameters
    let updateQuery = 'UPDATE users SET';
    const updateParams = [];
    const updateFields = [];

    if (fullName) {
      updateFields.push('fullName = ?');
      updateParams.push(fullName);
    }
    if (email) {
      updateFields.push('email = ?');
      updateParams.push(email);
    }
    if (password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      updateFields.push('password = ?');
      updateParams.push(hashedPassword);
    }
    if (typeof isAdmin === 'boolean') {
      updateFields.push('isAdmin = ?');
      updateParams.push(isAdmin ? 1 : 0);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ message: 'Aucune donnée à mettre à jour' });
    }

    updateQuery += ' ' + updateFields.join(', ');
    updateQuery += ' WHERE id = ?';
    updateParams.push(userId);

    await db.run(updateQuery, updateParams);

    const updatedUser = await db.get(
      'SELECT id, fullName, email, isAdmin FROM users WHERE id = ?',
      [userId]
    );

    res.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour de l\'utilisateur' });
  }
}; 