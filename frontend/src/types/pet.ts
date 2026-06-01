import { User } from './auth';

export interface PetPhoto {
  id: number;
  pet_id: number;
  url: string;
  caption?: string;
  created_at: string;
}

export interface Pet {
  id: number;
  name: string;
  species: string;
  breed?: string;
  age?: number;
  bio?: string;
  avatar_url?: string;
  owner_id: number;
  owner?: User;
  created_at: string;
  updated_at?: string;
  photos: PetPhoto[];
}
