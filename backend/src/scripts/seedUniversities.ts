import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

const universities = [
  {
    name: "Université de Tunis",
    region: "Tunis",
    institutes: [
      {
        name: "Faculté des Sciences Humaines et Sociales de Tunis",
        code: "10101",
        diploma: "Licence en Arabe",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Lettres",
            minScore: 95.61,
            capacity: 85,
            calculationMethod: "FG+AR"
          }
        ]
      },
      {
        name: "Institut Préparatoire aux Études d'Ingénieurs de Tunis",
        code: "10102",
        diploma: "Prépa Intégrée - Math-Physique",
        duration: "2 ans",
        requirements: [
          {
            bacType: "Mathématiques",
            minScore: 145.5,
            capacity: 50,
            calculationMethod: "FG+(M+Ph)/2"
          },
          {
            bacType: "Sciences Expérimentales",
            minScore: 140.5,
            capacity: 30,
            calculationMethod: "FG+(M+Ph)/2"
          }
        ]
      },
      {
        name: "École Supérieure des Sciences Économiques et Commerciales de Tunis",
        code: "10103",
        diploma: "Licence en Sciences Économiques",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Économie et Gestion",
            minScore: 120.5,
            capacity: 100,
            calculationMethod: "FG+Éco"
          },
          {
            bacType: "Mathématiques",
            minScore: 115.5,
            capacity: 50,
            calculationMethod: "FG+M"
          }
        ]
      }
    ]
  },
  {
    name: "Université de Manouba",
    region: "Manouba",
    institutes: [
      {
        name: "Faculté des Lettres, des Arts et des Humanités de Manouba",
        code: "11101",
        diploma: "Licence en Arabe",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Lettres",
            minScore: 94.48,
            capacity: 95,
            calculationMethod: "FG+AR"
          }
        ]
      },
      {
        name: "École Nationale des Sciences de l'Informatique",
        code: "11102",
        diploma: "Diplôme National d'Ingénieur en Informatique",
        duration: "5 ans",
        requirements: [
          {
            bacType: "Mathématiques",
            minScore: 160.5,
            capacity: 80,
            calculationMethod: "FG+M"
          },
          {
            bacType: "Sciences Expérimentales",
            minScore: 155.5,
            capacity: 40,
            calculationMethod: "FG+M"
          },
          {
            bacType: "Technique",
            minScore: 150.5,
            capacity: 30,
            calculationMethod: "FG+M"
          }
        ]
      },
      {
        name: "Institut Supérieur de Documentation de Tunis",
        code: "11103",
        diploma: "Licence en Documentation et Bibliothèques",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Lettres",
            minScore: 98.5,
            capacity: 70,
            calculationMethod: "FG+F"
          },
          {
            bacType: "Économie et Gestion",
            minScore: 95.5,
            capacity: 30,
            calculationMethod: "FG+F"
          }
        ]
      }
    ]
  },
  {
    name: "Université de Sousse",
    region: "Sousse",
    institutes: [
      {
        name: "Faculté des Lettres et des Sciences Humaines de Sousse",
        code: "30101",
        diploma: "Licence en Arabe",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Lettres",
            minScore: 99.43,
            capacity: 95,
            calculationMethod: "FG+AR"
          }
        ]
      },
      {
        name: "Institut Supérieur d'Informatique et des Technologies de Communication",
        code: "30102",
        diploma: "Licence en Informatique Appliquée",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Mathématiques",
            minScore: 130.5,
            capacity: 60,
            calculationMethod: "FG+Info"
          },
          {
            bacType: "Technique",
            minScore: 125.5,
            capacity: 40,
            calculationMethod: "FG+Info"
          }
        ]
      },
      {
        name: "Faculté de Médecine de Sousse",
        code: "30103",
        diploma: "Doctorat en Médecine",
        duration: "7 ans",
        requirements: [
          {
            bacType: "Sciences Expérimentales",
            minScore: 170.5,
            capacity: 120,
            calculationMethod: "FG+SVT"
          }
        ]
      }
    ]
  },
  {
    name: "Université de Carthage",
    region: "Tunis",
    institutes: [
      {
        name: "Institut Supérieur des Langues de Tunis",
        code: "13101",
        diploma: "Licence en Arabe",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Lettres",
            minScore: 92.25,
            capacity: 92,
            calculationMethod: "FG+AR"
          }
        ]
      },
      {
        name: "École Polytechnique de Tunisie",
        code: "13102",
        diploma: "Diplôme National d'Ingénieur",
        duration: "5 ans",
        requirements: [
          {
            bacType: "Mathématiques",
            minScore: 175.5,
            capacity: 100,
            calculationMethod: "FG+(M+Ph+Info)/3"
          },
          {
            bacType: "Sciences Expérimentales",
            minScore: 170.5,
            capacity: 50,
            calculationMethod: "FG+(M+Ph+Info)/3"
          }
        ]
      },
      {
        name: "Institut National des Sciences Appliquées et de Technologie",
        code: "13103",
        diploma: "Diplôme National d'Ingénieur",
        duration: "5 ans",
        requirements: [
          {
            bacType: "Mathématiques",
            minScore: 165.5,
            capacity: 90,
            calculationMethod: "FG+(M+Ph)/2"
          },
          {
            bacType: "Technique",
            minScore: 160.5,
            capacity: 60,
            calculationMethod: "FG+(M+Ph)/2"
          }
        ]
      }
    ]
  },
  {
    name: "Université de Sfax",
    region: "Sfax",
    institutes: [
      {
        name: "Faculté des Lettres et des Sciences Humaines de Sfax",
        code: "40101",
        diploma: "Licence en Arabe",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Lettres",
            minScore: 89.95,
            capacity: 95,
            calculationMethod: "FG+AR"
          }
        ]
      },
      {
        name: "École Nationale d'Ingénieurs de Sfax",
        code: "40102",
        diploma: "Diplôme National d'Ingénieur",
        duration: "5 ans",
        requirements: [
          {
            bacType: "Mathématiques",
            minScore: 155.5,
            capacity: 150,
            calculationMethod: "FG+(M+Ph)/2"
          },
          {
            bacType: "Sciences Expérimentales",
            minScore: 150.5,
            capacity: 75,
            calculationMethod: "FG+(M+Ph)/2"
          },
          {
            bacType: "Technique",
            minScore: 145.5,
            capacity: 75,
            calculationMethod: "FG+(M+Ph)/2"
          }
        ]
      },
      {
        name: "Faculté des Sciences Économiques et de Gestion de Sfax",
        code: "40103",
        diploma: "Licence en Sciences de Gestion",
        duration: "3 ans",
        requirements: [
          {
            bacType: "Économie et Gestion",
            minScore: 110.5,
            capacity: 200,
            calculationMethod: "FG+Éco"
          },
          {
            bacType: "Mathématiques",
            minScore: 105.5,
            capacity: 100,
            calculationMethod: "FG+M"
          }
        ]
      }
    ]
  }
];

async function seedUniversities() {
  try {
    const db = await open({
      filename: './database.sqlite',
      driver: sqlite3.Database
    });

    // Clear existing data
    await db.run('DELETE FROM requirements');
    await db.run('DELETE FROM institutes');
    await db.run('DELETE FROM universities');

    // Reset auto-increment
    await db.run('DELETE FROM sqlite_sequence WHERE name IN ("universities", "institutes", "requirements")');

    for (const university of universities) {
      // Insert university
      const universityResult = await db.run(
        'INSERT INTO universities (name, region) VALUES (?, ?)',
        [university.name, university.region]
      );
      const universityId = universityResult.lastID;

      // Insert institutes and their requirements
      for (const institute of university.institutes) {
        const instituteResult = await db.run(
          'INSERT INTO institutes (name, code, diploma, duration, universityId) VALUES (?, ?, ?, ?, ?)',
          [institute.name, institute.code, institute.diploma, institute.duration, universityId]
        );

        // Insert requirements
        for (const requirement of institute.requirements) {
          await db.run(
            'INSERT INTO requirements (bacType, minScore, capacity, calculationMethod, universityId) VALUES (?, ?, ?, ?, ?)',
            [requirement.bacType, requirement.minScore, requirement.capacity, requirement.calculationMethod, universityId]
          );
        }
      }
    }

    console.log('Database seeded successfully with example universities');
    await db.close();
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seedUniversities(); 