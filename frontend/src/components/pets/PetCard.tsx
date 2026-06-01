'use client';

import { Pet } from '@/types/pet';
import { PawPrint, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface PetCardProps {
  pet: Pet;
}

export function PetCard({ pet }: PetCardProps) {
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  return (
    <Link href={`/pets/${pet.id}`} className="group">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-center gap-5 hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all duration-500 shadow-xl group-hover:shadow-indigo-600/10 active:scale-[0.98]">
        <div className="w-20 h-20 rounded-2xl bg-slate-800 overflow-hidden shrink-0 ring-2 ring-transparent group-hover:ring-indigo-500/30 transition-all duration-500">
          {pet.avatar_url ? (
            <img src={`${API_URL}${pet.avatar_url}`} alt={pet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-500 font-black text-2xl uppercase bg-slate-800">
              {pet.name[0]}
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-white truncate group-hover:text-indigo-400 transition-colors">{pet.name}</h3>
            <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-500/10">
              {pet.species}
            </span>
          </div>
          <p className="text-sm font-bold text-slate-500 truncate">
            {pet.breed || 'SRD'}
          </p>
          {pet.age && (
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mt-1">
              {pet.age} {pet.age === 1 ? 'ano' : 'anos'}
            </p>
          )}
        </div>
        
        <div className="shrink-0 w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center border border-slate-800 group-hover:border-indigo-500/30 group-hover:bg-indigo-600/10 transition-all duration-500">
          <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-indigo-400 transition-colors" />
        </div>
      </div>
    </Link>
  );
}
