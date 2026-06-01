'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import { getPetById } from '@/lib/pet-api';
import { Pet } from '@/types/pet';
import { useParams, useRouter } from 'next/navigation';
import { Calendar, User as UserIcon, Heart, Edit, PawPrint, Info } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/auth-ui';
import { PetProfilePosts } from '@/components/posts/PetProfilePosts';

export default function PetProfilePage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const [pet, setPet] = useState<Pet | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user: currentUser } = useAuth();
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  useEffect(() => {
    getPetById(id)
      .then(setPet)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return (
    <DashboardLayout>
      <div className="flex justify-center p-12 text-white font-bold animate-pulse">Carregando perfil do pet...</div>
    </DashboardLayout>
  );

  if (!pet) return (
    <DashboardLayout>
      <div className="text-center p-12 text-slate-500">Pet não encontrado</div>
    </DashboardLayout>
  );

  const isOwner = currentUser?.id === pet.owner_id;

  return (
    <DashboardLayout>
      <div className="space-y-10">
        {/* Pet Header Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-indigo-600/10 transition-all duration-1000" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="shrink-0">
              <div className="w-40 h-40 rounded-3xl bg-slate-800 overflow-hidden ring-4 ring-slate-800 shadow-2xl">
                {pet.avatar_url ? (
                  <img src={`${API_URL}${pet.avatar_url}`} alt={pet.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-5xl uppercase bg-slate-800">
                    {pet.name[0]}
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="space-y-1">
                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <h1 className="text-4xl font-bold text-white tracking-tight">{pet.name}</h1>
                  <span className="inline-block px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-black uppercase tracking-widest border border-indigo-500/20">
                    {pet.species}
                  </span>
                </div>
                {pet.bio && <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">{pet.bio}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm font-medium">
                {pet.breed && (
                  <div className="flex items-center gap-2 text-slate-400">
                    <PawPrint className="w-4 h-4 text-indigo-400" />
                    <span>{pet.breed}</span>
                  </div>
                )}
                {pet.age && (
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calendar className="w-4 h-4 text-indigo-400" />
                    <span>{pet.age} {pet.age === 1 ? 'ano' : 'anos'}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-slate-400">
                  <UserIcon className="w-4 h-4 text-indigo-400" />
                  <span className="text-slate-500">Dono: </span>
                  <Link href={`/profile/${pet.owner?.username}`} className="text-white hover:text-indigo-400 font-bold transition-colors">
                    @{pet.owner?.username}
                  </Link>
                </div>
              </div>
            </div>

            {isOwner && (
              <div className="shrink-0 pt-4 md:pt-0">
                <Link href={`/pets/${pet.id}/edit`}>
                  <Button variant="outline" className="px-8 rounded-2xl gap-2">
                    <Edit className="w-4 h-4" /> Editar Perfil
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Pet Stats & Photos Section */}
        <div className="grid grid-cols-1 gap-10">
          <section className="space-y-6">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-2xl font-bold text-white tracking-tight">Galeria</h2>
              {isOwner && (
                <Button size="sm" variant="indigo" className="gap-2">
                  <Plus className="w-4 h-4" /> Adicionar Foto
                </Button>
              )}
            </div>
            
            {pet.photos.length === 0 ? (
              <div className="text-slate-500 py-20 text-center border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/50 flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center">
                  <PawPrint className="w-8 h-8 text-slate-600" />
                </div>
                <p>Nenhuma foto na galeria ainda.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {pet.photos.map(photo => (
                  <div key={photo.id} className="aspect-square rounded-2xl overflow-hidden border border-slate-800 group relative">
                    <img src={`${API_URL}${photo.url}`} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white fill-current" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-2xl font-bold text-white tracking-tight">Postagens</h2>
              {isOwner && (
                <Link href={`/posts/create?petId=${pet.id}`}>
                  <Button size="sm" variant="indigo" className="gap-2">
                    <Plus className="w-4 h-4" /> Nova Postagem
                  </Button>
                </Link>
              )}
            </div>
            <PetProfilePosts petId={pet.id} />
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  );
}
