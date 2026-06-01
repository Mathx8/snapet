'use client';

import { User } from '@/types/auth';
import { Button } from '@/components/ui/auth-ui';
import { MapPin, Calendar, Users, Heart } from 'lucide-react';

interface ProfileHeaderProps {
  user: User;
  isOwnProfile: boolean;
  onEditClick: () => void;
  onFollowClick: () => void;
  isFollowing?: boolean;
  avatar?: React.ReactNode;
}

export function ProfileHeader({ 
  user, 
  isOwnProfile, 
  onEditClick, 
  onFollowClick, 
  isFollowing,
  avatar 
}: ProfileHeaderProps) {
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-indigo-600/10 transition-all" />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
        <div className="shrink-0">
          {avatar || (
            <div className="w-32 h-32 rounded-3xl bg-slate-800 overflow-hidden ring-4 ring-slate-800 shadow-2xl">
              {user.avatar_url ? (
                <img 
                  src={user.avatar_url.startsWith('http') ? user.avatar_url : `${API_URL}${user.avatar_url}`} 
                  alt={user.username} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-4xl uppercase">
                  {user.username[0]}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-4">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold text-white tracking-tight">{user.username}</h1>
            {user.bio && <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">{user.bio}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm font-medium">
            {user.location && (
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>{user.location}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-slate-400">
              <Calendar className="w-4 h-4 text-indigo-400" />
              <span>Entrou em {new Date(user.created_at).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</span>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-8 pt-2">
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-white tracking-tight">{user.followers_count}</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Seguidores</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-white tracking-tight">{user.following_count}</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Seguindo</p>
            </div>
          </div>
        </div>

        <div className="shrink-0 pt-4 md:pt-0">
          {isOwnProfile ? (
            <Button onClick={onEditClick} variant="outline" className="px-8 rounded-2xl">
              Editar Perfil
            </Button>
          ) : (
            <Button 
              onClick={onFollowClick} 
              variant={isFollowing ? "outline" : "indigo"}
              className="px-10 rounded-2xl"
            >
              {isFollowing ? 'Seguindo' : 'Seguir'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
