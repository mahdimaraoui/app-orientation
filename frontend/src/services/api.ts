import axios from 'axios';
import { User, University, UniversityFormData, LoginData, RegisterData, UpdateProfileData, AuthResponse } from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Configuration d'axios
const api = axios.create({
  baseURL: API_URL,
});

// Intercepteur pour ajouter le token aux requêtes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = async (email: string, password: string, isAdmin: boolean): Promise<AuthResponse> => {
  const response = await axios.post(`${API_URL}/auth/login`, { email, password, isAdmin });
  return response.data;
};

export const register = async (fullName: string, email: string, password: string): Promise<AuthResponse> => {
  const response = await axios.post(`${API_URL}/auth/register`, { fullName, email, password });
  return response.data;
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get('/users/profile');
  return response.data;
};

// Users
export const getUsers = async (): Promise<User[]> => {
  const response = await api.get('/users');
  return response.data;
};

export const deleteUser = async (userId: number): Promise<void> => {
  await api.delete(`/users/${userId}`);
};

export const updateProfile = async (data: UpdateProfileData): Promise<User> => {
  const response = await api.put('/users/profile', data);
  return response.data;
};

export const updateUserRole = async (userId: number, isAdmin: boolean): Promise<User> => {
  const response = await api.put(`/users/${userId}/role`, { isAdmin });
  return response.data;
};

export const createUser = async (data: { fullName: string; email: string; password: string; isAdmin: boolean }): Promise<User> => {
  const response = await api.post('/users', data);
  return response.data;
};

export const updateUser = async (userId: number, data: { fullName?: string; email?: string; password?: string; isAdmin?: boolean }): Promise<User> => {
  const response = await api.put(`/users/${userId}`, data);
  return response.data;
};

export const getUser = async (id: number) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// Universities
export const getUniversities = async (): Promise<University[]> => {
  const response = await api.get('/universities');
  return response.data;
};

export const getUniversity = async (id: number): Promise<University> => {
  const response = await api.get(`/universities/${id}`);
  return response.data;
};

export const createUniversity = async (data: UniversityFormData): Promise<University> => {
  const response = await api.post('/universities', data);
  return response.data;
};

export const updateUniversity = async (id: number, data: Partial<UniversityFormData>): Promise<University> => {
  const response = await api.put(`/universities/${id}`, data);
  return response.data;
};

export const deleteUniversity = async (id: number): Promise<void> => {
  await api.delete(`/universities/${id}`);
};

export const searchUniversities = async (params: {
  query?: string;
  region?: string;
  bacType?: string;
  minScore?: number;
}): Promise<University[]> => {
  const response = await api.get('/universities/search', { params });
  return response.data;
};

// Favorites API
export const getFavorites = async () => {
  const response = await api.get('/favorites');
  return response.data;
};

export const addFavorite = async (instituteId: number) => {
  const response = await api.post('/favorites', { instituteId });
  return response.data;
};

export const removeFavorite = async (instituteId: number) => {
  const response = await api.delete(`/favorites/${instituteId}`);
  return response.data;
};

export const checkFavorite = async (instituteId: number) => {
  const response = await api.get(`/favorites/${instituteId}/check`);
  return response.data.isFavorite;
}; 