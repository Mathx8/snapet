'use client';

import { useAuth } from '@/context/AuthContext';
import { useDashboard } from '@/context/DashboardContext';

export function WelcomeCard() {
  const { user } = useAuth();
  const { stats } = useDashboard();
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-indigo-600/20 transition-colors" />
      
      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        <div className="w-20 h-20 rounded-full bg-slate-800 overflow-hidden ring-4 ring-slate-800 shrink-0">
          {user?.avatar_url ? (
            <img 
              src={`${API_URL}${user.avatar_url}`} 
              alt={user.username} 
              className="w-full h-full object-cover" 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-2xl uppercase">
              {user?.username?.[0]}
            </div>
          )}
        </div>
        
        <div className="text-center md:text-left space-y-1">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {getTimeGreeting()}, {user?.username}! 🐾
          </h2>
          <p className="text-slate-400">Pronto para compartilhar momentos incríveis hoje?</p>
          
          <div className="flex items-center justify-center md:justify-start gap-6 pt-4">
            <div className="text-center md:text-left">
              <p className="text-xl font-bold text-white">{stats?.total_pets || 0}</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Pets</p>
            </div>
            <div className="text-center md:text-left border-l border-slate-800 pl-6">
              <p className="text-xl font-bold text-white">{stats?.total_posts || 0}</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Posts</p>
            </div>
            <div className="text-center md:text-left border-l border-slate-800 pl-6">
              <p className="text-xl font-bold text-white">{stats?.total_likes_received || 0}</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Curtidas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
