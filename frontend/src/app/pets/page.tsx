'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import { getUserPets } from '@/lib/pet-api';
import { Pet } from '@/types/pet';
import Link from 'next/link';
import { Plus, PawPrint, ChevronRight } from 'lucide-react';

export default function MyPetsPage() {
  const { user } = useAuth();
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  useEffect(() => {
    if (user) {
      getUserPets(user.username)
        .then(setPets)
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [user]);

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          <div className="flex items-center justify-between px-1">
            <div>
              <h1 className="text-4xl font-bold text-white tracking-tight">Meus Pets</h1>
              <p className="text-slate-400">Gerencie seus membros peludos da família.</p>
            </div>
            <Link href="/pets/create">
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-indigo-600/20">
                <Plus className="w-5 h-5" />
                <span>Adicionar Pet</span>
              </button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[1, 2].map(i => (
                <div key={i} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 h-32 animate-pulse" />
              ))}
            </div>
          ) : pets.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/50 border border-dashed border-slate-800 rounded-3xl space-y-4">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto">
                <PawPrint className="w-8 h-8 text-slate-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Nenhum pet ainda</h3>
                <p className="text-slate-500 max-w-xs mx-auto">Você ainda não adicionou nenhum pet ao seu perfil. Comece adicionando o primeiro!</p>
              </div>
              <Link href="/pets/create" className="inline-block">
                <button className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">
                  Adicione seu primeiro pet
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pets.map(pet => (
                <Link key={pet.id} href={`/pets/${pet.id}`} className="group">
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-center gap-5 hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all duration-300 shadow-xl group-hover:shadow-indigo-500/10">
                    <div className="w-20 h-20 rounded-2xl bg-slate-800 overflow-hidden shrink-0 ring-2 ring-transparent group-hover:ring-indigo-500/30 transition-all">
                      {pet.avatar_url ? (
                        <img src={`${API_URL}${pet.avatar_url}`} alt={pet.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-2xl uppercase bg-slate-800">
                          {pet.name[0]}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-white truncate group-hover:text-indigo-400 transition-colors">{pet.name}</h3>
                      <p className="text-sm font-medium text-slate-500 truncate">{pet.breed || pet.species}</p>
                    </div>
                    <ChevronRight className="w-6 h-6 text-slate-700 group-hover:text-indigo-400 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
