import { User } from './auth';
import { Pet } from './pet';

export type PostVisibility = 'public' | 'private';

export interface PostMedia {
  id: number;
  post_id: number;
  url: string;
  order: number;
  created_at: string;
}

export interface PostComment {
  id: number;
  post_id: number;
  user_id: number;
  content: string;
  created_at: string;
  updated_at?: string;
  user?: User;
}

export interface Post {
  id: number;
  caption?: string;
  visibility: PostVisibility;
  user_id: number;
  pet_id: number;
  created_at: string;
  updated_at?: string;
  media: PostMedia[];
  user?: User;
  pet?: Pet;
  
  // Interaction fields
  likes_count: number;
  comments_count: number;
  is_liked: boolean;
}

export interface PostFeed {
  posts: Post[];
  next_skip: number | null;
  has_more: boolean;
}
