'use client';

import { useEffect, useState } from 'react';
import { Pet } from '@/types/pet';
import { getPetSuggestions } from '@/lib/pet-api';
import { BarChart3, TrendingUp, Sparkles, MessageCircle, Heart } from 'lucide-react';
import Link from 'next/link';

export function SidebarWidgets({ stats }: { stats: any }) {
  const [suggestions, setSuggestions] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  useEffect(() => {
    getPetSuggestions(3)
      .then(setSuggestions)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="hidden lg:flex flex-col w-80 h-screen sticky top-0 p-6 space-y-8 overflow-y-auto bg-slate-950 border-l border-slate-900">
      {/* Statistics Widget */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-white font-bold">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          <h3>Impacto na Comunidade</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-950 rounded-xl p-3 border border-slate-800">
            <p className="text-xl font-bold text-white">{stats?.total_likes_received || 0}</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
              <Heart className="w-3 h-3 text-red-500 fill-current" /> Curtidas
            </p>
          </div>
          <div className="bg-slate-950 rounded-xl p-3 border border-slate-800">
            <p className="text-xl font-bold text-white">{stats?.total_comments_received || 0}</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
              <MessageCircle className="w-3 h-3 text-blue-400" /> Comentários
            </p>
          </div>
        </div>
      </section>

      {/* Suggested Pets Widget */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <h3>Conheça novos amigos</h3>
          </div>
        </div>
        
        <div className="space-y-3">
          {isLoading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="w-12 h-12 rounded-full bg-slate-900" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 bg-slate-900 rounded w-2/3" />
                  <div className="h-2 bg-slate-900 rounded w-1/3" />
                </div>
              </div>
            ))
          ) : suggestions.length === 0 ? (
            <p className="text-sm text-slate-500 italic">Sem sugestões no momento.</p>
          ) : (
            suggestions.map(pet => (
              <Link key={pet.id} href={`/pets/${pet.id}`} className="flex items-center gap-3 group p-2 rounded-xl hover:bg-slate-900 transition-all border border-transparent hover:border-slate-800">
                <div className="w-12 h-12 rounded-full bg-slate-800 overflow-hidden shrink-0 ring-2 ring-transparent group-hover:ring-indigo-500/30 transition-all">
                  {pet.avatar_url ? (
                    <img src={`${API_URL}${pet.avatar_url}`} alt={pet.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600 font-bold uppercase bg-slate-900">
                      {pet.name[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate group-hover:text-indigo-400 transition-colors">{pet.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{pet.breed || pet.species}</p>
                </div>
                <button className="text-[10px] font-bold text-indigo-400 px-3 py-1 bg-indigo-500/10 rounded-full hover:bg-indigo-600 hover:text-white transition-colors border border-indigo-500/20">
                  Seguir
                </button>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 font-bold text-indigo-300">
          <TrendingUp className="w-5 h-5" />
          <h3>Novidades Pawsome</h3>
        </div>
        <div className="space-y-4">
          <div className="flex gap-3 text-xs leading-relaxed">
            <div className="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 shrink-0 animate-pulse" />
            <p className="text-slate-400">Nova função: <span className="text-indigo-200 font-medium underline decoration-indigo-500/50 underline-offset-2">Grupos de Pets</span> chegando semana que vem!</p>
          </div>
          <div className="flex gap-3 text-xs leading-relaxed">
            <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
            <p className="text-slate-400">Seu pet <span className="text-white font-medium">Max</span> alcançou 50 curtidas! 🎉</p>
          </div>
        </div>
      </section>
    </div>
  );
}
