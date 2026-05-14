import { Request, Response, NextFunction } from 'express';
import { db } from '../config/database';
import { AuthRequest } from '../middleware/authMiddleware';

// Obtenir toutes les universités
export const getAllUniversities = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const universities = await db.all('SELECT * FROM universities');
    
    // Get institutes for each university
    for (const university of universities) {
      const institutes = await db.all('SELECT * FROM institutes WHERE universityId = ?', [university.id]);
      university.institutes = institutes;

      // Get requirements for each institute
      for (const institute of institutes) {
        const requirements = await db.all('SELECT * FROM requirements WHERE universityId = ? AND bacType IN (SELECT bacType FROM requirements WHERE universityId = ?)', [university.id, university.id]);
        institute.requirements = requirements;
      }
    }
    
    res.json(universities);
  } catch (error) {
    next(error);
  }
};

// Obtenir une université par ID
export const getUniversityById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const university = await db.get('SELECT * FROM universities WHERE id = ?', [id]);
    
    if (!university) {
      return res.status(404).json({ message: 'Université non trouvée.' });
    }

    // Get institutes for this university
    const institutes = await db.all('SELECT * FROM institutes WHERE universityId = ?', [id]);
    university.institutes = institutes;

    // Get requirements for this university
    const requirements = await db.all('SELECT * FROM requirements WHERE universityId = ?', [id]);
    university.requirements = requirements;

    res.json(university);
  } catch (error) {
    next(error);
  }
};

// Créer une nouvelle université
export const createUniversity = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, description, website, region, institutes, requirements } = req.body;

    // Insert university
    const result = await db.run(
      'INSERT INTO universities (name, description, website, region) VALUES (?, ?, ?, ?)',
      [name, description, website, region]
    );
    const universityId = result.lastID;

    // Insert institutes
    for (const institute of institutes) {
      await db.run(
        'INSERT INTO institutes (name, code, diploma, duration, universityId) VALUES (?, ?, ?, ?, ?)',
        [institute.name, institute.code, institute.diploma, institute.duration, universityId]
      );
    }

    // Insert requirements
    for (const requirement of requirements) {
      await db.run(
        'INSERT INTO requirements (bacType, minScore, capacity, calculationMethod, universityId) VALUES (?, ?, ?, ?, ?)',
        [requirement.bacType, requirement.minScore, requirement.capacity, requirement.calculationMethod, universityId]
      );
    }

    res.status(201).json({ message: 'Université créée avec succès.' });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour une université
export const updateUniversity = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, description, website, region, institutes, requirements } = req.body;

    // Check if university exists
    const university = await db.get('SELECT * FROM universities WHERE id = ?', [id]);
    if (!university) {
      return res.status(404).json({ message: 'Université non trouvée.' });
    }

    // Update university
    await db.run(
      'UPDATE universities SET name = ?, description = ?, website = ?, region = ? WHERE id = ?',
      [name, description, website, region, id]
    );

    // Delete existing institutes and requirements
    await db.run('DELETE FROM institutes WHERE universityId = ?', [id]);
    await db.run('DELETE FROM requirements WHERE universityId = ?', [id]);

    // Insert new institutes
    for (const institute of institutes) {
      await db.run(
        'INSERT INTO institutes (name, code, diploma, duration, universityId) VALUES (?, ?, ?, ?, ?)',
        [institute.name, institute.code, institute.diploma, institute.duration, id]
      );
    }

    // Insert new requirements
    for (const requirement of requirements) {
      await db.run(
        'INSERT INTO requirements (bacType, minScore, capacity, calculationMethod, universityId) VALUES (?, ?, ?, ?, ?)',
        [requirement.bacType, requirement.minScore, requirement.capacity, requirement.calculationMethod, id]
      );
    }

    res.json({ message: 'Université mise à jour avec succès.' });
  } catch (error) {
    next(error);
  }
};

// Supprimer une université
export const deleteUniversity = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    // Check if university exists
    const university = await db.get('SELECT * FROM universities WHERE id = ?', [id]);
    if (!university) {
      return res.status(404).json({ message: 'Université non trouvée.' });
    }

    // Delete university (cascade will handle institutes and requirements)
    await db.run('DELETE FROM universities WHERE id = ?', [id]);

    res.json({ message: 'Université supprimée avec succès.' });
  } catch (error) {
    next(error);
  }
};

// Rechercher des universités
export const searchUniversities = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { term, region, bacType, minScore } = req.query;
    let query = 'SELECT DISTINCT u.* FROM universities u';
    const params: any[] = [];

    if (bacType || minScore) {
      query += ' LEFT JOIN requirements r ON u.id = r.universityId';
    }

    const conditions: string[] = [];

    if (term) {
      conditions.push('(u.name LIKE ? OR u.description LIKE ?)');
      params.push(`%${term}%`, `%${term}%`);
    }

    if (region) {
      conditions.push('u.region = ?');
      params.push(region);
    }

    if (bacType) {
      conditions.push('r.bacType = ?');
      params.push(bacType);
    }

    if (minScore) {
      conditions.push('r.minScore <= ?');
      params.push(minScore);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    const universities = await db.all(query, params);

    // Get institutes and requirements for each university
    for (const university of universities) {
      university.institutes = await db.all('SELECT * FROM institutes WHERE universityId = ?', [university.id]);
      university.requirements = await db.all('SELECT * FROM requirements WHERE universityId = ?', [university.id]);
    }

    res.json(universities);
  } catch (error) {
    next(error);
  }
}; 