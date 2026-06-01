export interface Role {
  id: number;
  name: string;
  description?: string;
}

export interface User {
  id: number;
  email: string;
  username: string;
  is_active: boolean;
  bio?: string;
  location?: string;
  avatar_url?: string;
  followers_count: number;
  following_count: number;
  is_following?: boolean;
  created_at: string;
  roles: Role[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
