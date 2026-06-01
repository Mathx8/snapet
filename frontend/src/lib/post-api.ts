import api from './api';
import { Post, PostFeed, PostComment } from '@/types/post';

export const getPostById = async (id: number) => {
  const response = await api.get<Post>(`/api/v1/posts/${id}`);
  return response.data;
};

export const createPost = async (formData: FormData) => {
  const response = await api.post<Post>('/api/v1/posts/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updatePost = async (id: number, data: Partial<Post>) => {
  const response = await api.patch<Post>(`/api/v1/posts/${id}`, data);
  return response.data;
};

export const deletePost = async (id: number) => {
  const response = await api.delete<Post>(`/api/v1/posts/${id}`);
  return response.data;
};

export const getPetPosts = async (petId: number) => {
  const response = await api.get<Post[]>(`/api/v1/pets/${petId}/posts`);
  return response.data;
};

export const getFeed = async (skip = 0, limit = 20) => {
  const response = await api.get<PostFeed>(`/api/v1/posts/feed?skip=${skip}&limit=${limit}`);
  return response.data;
};

// --- Likes ---

export const likePost = async (postId: number) => {
  const response = await api.post(`/api/v1/posts/${postId}/like`);
  return response.data;
};

export const unlikePost = async (postId: number) => {
  const response = await api.delete(`/api/v1/posts/${postId}/like`);
  return response.data;
};

// --- Comments ---

export const getPostComments = async (postId: number) => {
  const response = await api.get<PostComment[]>(`/api/v1/posts/${postId}/comments`);
  return response.data;
};

export const createComment = async (postId: number, content: string) => {
  const response = await api.post<PostComment>(`/api/v1/posts/${postId}/comments`, { content });
  return response.data;
};

export const updateComment = async (commentId: number, content: string) => {
  const response = await api.patch<PostComment>(`/api/v1/posts/comments/${commentId}`, { content });
  return response.data;
};

export const deleteComment = async (commentId: number) => {
  const response = await api.delete(`/api/v1/posts/comments/${commentId}`);
  return response.data;
};
