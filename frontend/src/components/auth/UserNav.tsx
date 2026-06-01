'use client';

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/auth-ui';
import { LogOut, User as UserIcon } from 'lucide-react';

import Link from 'next/link';

export function UserNav() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated || !user) {
    return null;
  }

  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');
  const avatarUrl = user.avatar_url 
    ? (user.avatar_url.startsWith('http') ? user.avatar_url : `${API_URL}${user.avatar_url}`)
    : null;

  return (
    <div className="flex items-center gap-4">
      <Link href={`/profile/${user.username}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 overflow-hidden ring-2 ring-slate-800">
          {avatarUrl ? (
            <img src={avatarUrl} alt={user.username} className="h-full w-full object-cover" />
          ) : (
            <UserIcon className="h-5 w-5" />
          )}
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="text-sm font-bold text-white leading-none">{user.username}</span>
          <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">{user.email}</span>
        </div>
      </Link>
      <button 
        onClick={() => logout()} 
        className="p-2 text-slate-500 hover:text-red-400 transition-colors"
      >
        <LogOut className="h-5 w-5" />
        <span className="sr-only">Sair</span>
      </button>
    </div>
  );
}
