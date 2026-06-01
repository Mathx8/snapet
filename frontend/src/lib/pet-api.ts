import api from './api';
import { Pet, PetPhoto } from '@/types/pet';

export const getPetById = async (id: number) => {
  const response = await api.get<Pet>(`/api/v1/pets/${id}`);
  return response.data;
};

export const createPet = async (data: Partial<Pet>) => {
  const response = await api.post<Pet>('/api/v1/pets', data);
  return response.data;
};

export const updatePet = async (id: number, data: Partial<Pet>) => {
  const response = await api.patch<Pet>(`/api/v1/pets/${id}`, data);
  return response.data;
};

export const uploadPetAvatar = async (id: number, file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post<Pet>(`/api/v1/pets/${id}/avatar`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const uploadPetPhoto = async (id: number, file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post<PetPhoto>(`/api/v1/pets/${id}/photos`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const getUserPets = async (username: string) => {
  const response = await api.get<Pet[]>(`/api/v1/users/${username}/pets`);
  return response.data;
};

export const getPetSuggestions = async (limit = 5) => {
  const response = await api.get<Pet[]>(`/api/v1/pets/suggestions?limit=${limit}`);
  return response.data;
};
