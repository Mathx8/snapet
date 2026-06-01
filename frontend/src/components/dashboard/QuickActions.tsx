'use client';

import { useState } from 'react';
import { PlusSquare, PawPrint, Pencil } from 'lucide-react';
import Link from 'next/link';

import { CreatePetModal } from '@/components/pets/CreatePetModal';
import { createPet } from '@/lib/pet-api';

export function QuickActions() {
  const [isCreatePetModalOpen, setIsCreatePetModalOpen] = useState(false);

  const handleCreatePet = async (data: {
    name: string;
    species: string;
    breed?: string;
    age?: number;
    bio?: string;
  }) => {
    try {
      await createPet(data);
      setIsCreatePetModalOpen(false);
    } catch (error) {
      console.error('Failed to create pet', error);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/posts/create" className="group">
          <div className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl p-4 flex items-center gap-3 transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-95">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <PlusSquare className="w-6 h-6" />
            </div>
            <span className="font-bold">Criar Postagem</span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setIsCreatePetModalOpen(true)}
          className="group text-left"
        >
          <div className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 rounded-xl p-4 flex items-center gap-3 transition-all duration-200 active:scale-95 w-full">
            <div className="w-10 h-10 bg-slate-800 group-hover:bg-slate-700 rounded-lg flex items-center justify-center">
              <PawPrint className="w-6 h-6 text-indigo-400" />
            </div>
            <span className="font-bold">Adicionar Pet</span>
          </div>
        </button>

        <Link href="/settings" className="group">
          <div className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 rounded-xl p-4 flex items-center gap-3 transition-all duration-200 active:scale-95">
            <div className="w-10 h-10 bg-slate-800 group-hover:bg-slate-700 rounded-lg flex items-center justify-center">
              <Pencil className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
            </div>
            <span className="font-bold">Editar Perfil</span>
          </div>
        </Link>
      </div>

      <CreatePetModal
        isOpen={isCreatePetModalOpen}
        onClose={() => setIsCreatePetModalOpen(false)}
        onSave={handleCreatePet}
      />
    </>
  );
}