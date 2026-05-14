import { BacType, Region } from '../types';

// Types
export type Subject = {
  name: string;
  coefficient: number;
};

type BacSubjects = {
  [K in BacType]: Subject[];
};

// API Configuration
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Types de Bac
export const BAC_TYPES: BacType[] = [
  "Mathématiques",
  "Sciences expérimentales",
  "Économie et gestion",
  "Sciences techniques",
  "Lettres",
  "Sport",
  "Sciences informatiques",
  "Autre"
];

// Régions
export const REGIONS: Region[] = [
  "Tunis",
  "Ariana",
  "Ben Arous",
  "Manouba",
  "Nabeul",
  "Zaghouan",
  "Bizerte",
  "Béja",
  "Jendouba",
  "Kef",
  "Siliana",
  "Sousse",
  "Monastir",
  "Mahdia",
  "Sfax",
  "Kairouan",
  "Kasserine",
  "Sidi Bouzid",
  "Gabès",
  "Medenine",
  "Tataouine",
  "Gafsa",
  "Tozeur",
  "Kebili"
];

export const BAC_SUBJECTS: BacSubjects = {
  'Mathématiques': [
    { name: 'Mathématiques', coefficient: 4 },
    { name: 'Physique', coefficient: 4 },
    { name: 'Sciences (SVT)', coefficient: 1 },
    { name: 'Français', coefficient: 1 },
    { name: 'Anglais', coefficient: 1 },
    { name: 'Arabe', coefficient: 1 },
    { name: 'Philosophie', coefficient: 1 },
    { name: 'Sport', coefficient: 1 },
    { name: 'Informatique', coefficient: 1 },
    { name: 'Option', coefficient: 1 }
  ],
  'Sciences expérimentales': [
    { name: 'Sciences (SVT)', coefficient: 4 },
    { name: 'Physique', coefficient: 4 },
    { name: 'Mathématiques', coefficient: 3 },
    { name: 'Français', coefficient: 1 },
    { name: 'Anglais', coefficient: 1 },
    { name: 'Arabe', coefficient: 1 },
    { name: 'Philosophie', coefficient: 1 },
    { name: 'Sport', coefficient: 1 },
    { name: 'Informatique', coefficient: 1 },
    { name: 'Option', coefficient: 1 }
  ],
  'Économie et gestion': [
    { name: 'Économie', coefficient: 2 },
    { name: 'Gestion', coefficient: 4 },
    { name: 'Histoire/Géographie', coefficient: 2 },
    { name: 'Mathématiques', coefficient: 2 },
    { name: 'Français', coefficient: 1 },
    { name: 'Anglais', coefficient: 1 },
    { name: 'Arabe', coefficient: 1 },
    { name: 'Philosophie', coefficient: 1 },
    { name: 'Informatique', coefficient: 1 },
    { name: 'Sport', coefficient: 1 },
    { name: 'Option', coefficient: 1 }
  ],
  'Sciences techniques': [
    { name: 'Mathématiques', coefficient: 3 },
    { name: 'Physique', coefficient: 3 },
    { name: 'Technologie', coefficient: 3 },
    { name: 'Technologie TP', coefficient: 1 },
    { name: 'Français', coefficient: 1 },
    { name: 'Anglais', coefficient: 1 },
    { name: 'Arabe', coefficient: 1 },
    { name: 'Philosophie', coefficient: 2 },
    { name: 'Sport', coefficient: 1 },
    { name: 'Informatique', coefficient: 1 },
    { name: 'Option', coefficient: 1 }
  ],
  'Lettres': [
    { name: 'Français', coefficient: 1 },
    { name: 'Anglais', coefficient: 1 },
    { name: 'Arabe', coefficient: 1 },
    { name: 'Philosophie', coefficient: 1 },
    { name: 'Histoire/Géographie', coefficient: 1 },
    { name: 'Sport', coefficient: 1 },
    { name: 'Informatique', coefficient: 1 },
    { name: 'Option', coefficient: 1 }
  ],
  'Sport': [
    { name: 'Français', coefficient: 1 },
    { name: 'Anglais', coefficient: 1 },
    { name: 'Arabe', coefficient: 1 },
    { name: 'Philosophie', coefficient: 1 },
    { name: 'Education Physique', coefficient: 1 },
    { name: 'Mathématiques', coefficient: 1 },
    { name: 'Sciences biologiques', coefficient: 1 },
    { name: 'Spécialité Sport', coefficient: 3 },
    { name: 'Sport pratique', coefficient: 1 },
    { name: 'Physique', coefficient: 1 },
    { name: 'Informatique', coefficient: 1 },
    { name: 'Option', coefficient: 1 }
  ],
  'Sciences informatiques': [
    { name: 'Mathématiques', coefficient: 3 },
    { name: 'Algorithme et Programmation', coefficient: 2 },
    { name: 'Physique', coefficient: 2 },
    { name: 'TIC', coefficient: 1.5 },
    { name: 'Base de données', coefficient: 1.5 },
    { name: 'Français', coefficient: 1 },
    { name: 'Anglais', coefficient: 1 },
    { name: 'Arabe', coefficient: 1 },
    { name: 'Philosophie', coefficient: 1 },
    { name: 'Sport', coefficient: 1 },
    { name: 'Option', coefficient: 1 }
  ],
  'Autre': [
    { name: 'Option', coefficient: 1 }
  ]
};

export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
} as const; 