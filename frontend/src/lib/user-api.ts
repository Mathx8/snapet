import api from './api';
import { User } from '@/types/auth';

export const getUserByUsername = async (username: string) => {
  const response = await api.get<User>(`/api/v1/users/${username}`);
  return response.data;
};

export const updateProfile = async (data: { bio?: string; location?: string; username?: string; email?: string }) => {
  const response = await api.patch<User>('/api/v1/users/me', data);
  return response.data;
};

export const uploadAvatar = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post<User>('/api/v1/users/me/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const followUser = async (userId: number) => {
  const response = await api.post<User>(`/api/v1/users/${userId}/follow`);
  return response.data;
};

export const unfollowUser = async (userId: number) => {
  const response = await api.delete<User>(`/api/v1/users/${userId}/follow`);
  return response.data;
};

export const getUserStats = async () => {
  const response = await api.get('/api/v1/users/me/stats');
  return response.data;
};
