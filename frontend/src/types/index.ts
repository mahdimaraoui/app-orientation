// export * from '../types';

export type Region = 
  | "Tunis"
  | "Ariana"
  | "Ben Arous"
  | "Manouba"
  | "Nabeul"
  | "Zaghouan"
  | "Bizerte"
  | "Béja"
  | "Jendouba"
  | "Kef"
  | "Siliana"
  | "Sousse"
  | "Monastir"
  | "Mahdia"
  | "Sfax"
  | "Kairouan"
  | "Kasserine"
  | "Sidi Bouzid"
  | "Gabès"
  | "Medenine"
  | "Tataouine"
  | "Gafsa"
  | "Tozeur"
  | "Kebili";

export type BacType =
  | "Mathématiques"
  | "Sciences expérimentales"
  | "Économie et gestion"
  | "Sciences techniques"
  | "Lettres"
  | "Sport"
  | "Sciences informatiques"
  | "Autre";

export interface User {
  id: number;
  email: string;
  fullName: string;
  isAdmin: boolean;
  region?: Region;
  bacType?: BacType;
  score?: number;
  preferredRegion?: Region;
}

export interface BaseEntity {
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface RequirementFormData {
  bacType: BacType;
  minScore: number;
  capacity: number;
  calculationMethod: string;
}

export interface Requirement extends RequirementFormData {
  id: number;
  createdAt: string;
  updatedAt: string;
  universityId?: number;
}

export interface Institute {
  id: number;
  name: string;
  code: string;
  diploma: string;
  duration: string;
  universityId: number;
  requirements: {
    bacType: BacType;
    minScore: number;
    capacity: number;
    calculationMethod: string;
  }[];
}

export interface University {
  id: number;
  name: string;
  region: Region;
  institutes: Institute[];
}

export interface UniversityFormData {
  name: string;
  region: string;
  institutes: Omit<Institute, "id" | "universityId">[];
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginData {
  email: string;
  password: string;
  isAdmin: boolean;
}

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
}

export interface UpdateProfileData {
  fullName?: string;
  email?: string;
  currentPassword: string;
  newPassword?: string;
}

export interface SubjectScore {
  name: string;
  score: number;
  coefficient: number;
}

export interface BacScoreConfig {
  subjects: {
    name: string;
    coefficient: number;
  }[];
  formula: {
    moyenne: number;  // always 4
    subjects: {
      name: string;
      multiplier: number;
    }[];
  };
}

export const BAC_SCORE_CONFIGS: Record<BacType, BacScoreConfig> = {
  "Mathématiques": {
    subjects: [
      { name: "Mathématiques", coefficient: 4 },
      { name: "Physique", coefficient: 4 },
      { name: "Sciences (SVT)", coefficient: 1 },
      { name: "Français", coefficient: 1 },
      { name: "Anglais", coefficient: 1 },
      { name: "Arabe", coefficient: 1 },
      { name: "Philosophie", coefficient: 1 },
      { name: "Sport", coefficient: 1 },
      { name: "Informatique", coefficient: 1 },
      { name: "Option", coefficient: 1 },
    ],
    formula: {
      moyenne: 4,
      subjects: [
        { name: "Mathématiques", multiplier: 2 },
        { name: "Physique", multiplier: 1.5 },
        { name: "Sciences (SVT)", multiplier: 0.5 },
        { name: "Français", multiplier: 1 },
      ]
    }
  },
  "Sciences expérimentales": {
    subjects: [
      { name: "Sciences (SVT)", coefficient: 4 },
      { name: "Physique", coefficient: 4 },
      { name: "Mathématiques", coefficient: 3 },
      { name: "Français", coefficient: 1 },
      { name: "Anglais", coefficient: 1 },
      { name: "Arabe", coefficient: 1 },
      { name: "Philosophie", coefficient: 1 },
      { name: "Sport", coefficient: 1 },
      { name: "Option", coefficient: 1 },
    ],
    formula: {
      moyenne: 4,
      subjects: [
        { name: "Sciences (SVT)", multiplier: 2 },
        { name: "Physique", multiplier: 1.5 },
        { name: "Mathématiques", multiplier: 0.5 },
      ]
    }
  },
  "Économie et gestion": {
    subjects: [
      { name: "Économie", coefficient: 4 },
      { name: "Gestion", coefficient: 4 },
      { name: "Mathématiques", coefficient: 3 },
      { name: "Français", coefficient: 1 },
      { name: "Anglais", coefficient: 1 },
      { name: "Arabe", coefficient: 1 },
      { name: "Philosophie", coefficient: 1 },
      { name: "Sport", coefficient: 1 },
      { name: "Option", coefficient: 1 },
    ],
    formula: {
      moyenne: 4,
      subjects: [
        { name: "Économie", multiplier: 2 },
        { name: "Gestion", multiplier: 1.5 },
        { name: "Mathématiques", multiplier: 0.5 },
      ]
    }
  },
  "Sciences techniques": {
    subjects: [
      { name: "Technique", coefficient: 4 },
      { name: "Physique", coefficient: 4 },
      { name: "Mathématiques", coefficient: 3 },
      { name: "Français", coefficient: 1 },
      { name: "Anglais", coefficient: 1 },
      { name: "Arabe", coefficient: 1 },
      { name: "Philosophie", coefficient: 1 },
      { name: "Sport", coefficient: 1 },
      { name: "Option", coefficient: 1 },
    ],
    formula: {
      moyenne: 4,
      subjects: [
        { name: "Technique", multiplier: 2 },
        { name: "Physique", multiplier: 1.5 },
        { name: "Mathématiques", multiplier: 0.5 },
      ]
    }
  },
  "Lettres": {
    subjects: [
      { name: "Arabe", coefficient: 4 },
      { name: "Français", coefficient: 4 },
      { name: "Anglais", coefficient: 3 },
      { name: "Histoire-Géo", coefficient: 3 },
      { name: "Philosophie", coefficient: 2 },
      { name: "Sport", coefficient: 1 },
      { name: "Option", coefficient: 1 },
    ],
    formula: {
      moyenne: 4,
      subjects: [
        { name: "Arabe", multiplier: 2 },
        { name: "Français", multiplier: 1.5 },
        { name: "Anglais", multiplier: 0.5 },
      ]
    }
  },
  "Sport": {
    subjects: [
      { name: "Sport", coefficient: 4 },
      { name: "Sciences (SVT)", coefficient: 3 },
      { name: "Français", coefficient: 2 },
      { name: "Anglais", coefficient: 2 },
      { name: "Arabe", coefficient: 2 },
      { name: "Option", coefficient: 1 },
    ],
    formula: {
      moyenne: 4,
      subjects: [
        { name: "Sport", multiplier: 2 },
        { name: "Sciences (SVT)", multiplier: 1.5 },
      ]
    }
  },
  "Sciences informatiques": {
    subjects: [
      { name: "Informatique", coefficient: 4 },
      { name: "Mathématiques", coefficient: 4 },
      { name: "Physique", coefficient: 3 },
      { name: "Français", coefficient: 1 },
      { name: "Anglais", coefficient: 1 },
      { name: "Arabe", coefficient: 1 },
      { name: "Philosophie", coefficient: 1 },
      { name: "Sport", coefficient: 1 },
      { name: "Option", coefficient: 1 },
    ],
    formula: {
      moyenne: 4,
      subjects: [
        { name: "Informatique", multiplier: 2 },
        { name: "Mathématiques", multiplier: 1.5 },
        { name: "Physique", multiplier: 0.5 },
      ]
    }
  },
  "Autre": {
    subjects: [],
    formula: {
      moyenne: 4,
      subjects: []
    }
  }
}; 