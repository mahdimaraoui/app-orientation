const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ROUTES = {
  // Routes d'authentification
  AUTH: {
    LOGIN: `${API_URL}/auth/login`,
    REGISTER: `${API_URL}/auth/register`,
  },

  // Routes utilisateur
  USER: {
    PROFILE: `${API_URL}/users/profile`,
    ALL: `${API_URL}/users`,
    DELETE: (id: number) => `${API_URL}/users/${id}`,
    UPDATE_ROLE: (id: number) => `${API_URL}/users/${id}/role`,
  },

  // Routes université
  UNIVERSITY: {
    ALL: `${API_URL}/universities`,
    SEARCH: `${API_URL}/universities/search`,
    SINGLE: (id: number) => `${API_URL}/universities/${id}`,
    CREATE: `${API_URL}/universities`,
    UPDATE: (id: number) => `${API_URL}/universities/${id}`,
    DELETE: (id: number) => `${API_URL}/universities/${id}`,
  },
}; 