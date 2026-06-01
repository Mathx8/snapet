'use client';

import { useState } from 'react';
import { Button, Input, Label } from '@/components/ui/auth-ui';
import { X, PawPrint, BookOpen, Calendar, Info } from 'lucide-react';

interface CreatePetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { name: string; species: string; breed?: string; age?: number; bio?: string }) => Promise<void>;
}

export function CreatePetModal({ isOpen, onClose, onSave }: CreatePetModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    bio: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onSave({
        ...formData,
        age: formData.age ? parseInt(formData.age) : undefined,
      });
      setFormData({ name: '', species: '', breed: '', age: '', bio: '' });
      onClose();
    } catch (error) {
      console.error('Failed to create pet', error);
      alert('Falha ao adicionar pet.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <PawPrint className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Adicionar Novo Pet</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label className="flex items-center gap-2">Nome</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: Max"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label className="flex items-center gap-2">Espécie</Label>
              <Input
                value={formData.species}
                onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                placeholder="Ex: Cachorro, Gato"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label className="flex items-center gap-2">Raça</Label>
              <Input
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                placeholder="Ex: Golden Retriever"
              />
            </div>

            <div className="grid gap-2">
              <Label className="flex items-center gap-2">Idade (anos)</Label>
              <Input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="Ex: 3"
              />
            </div>

            <div className="grid gap-2 sm:col-span-2">
              <Label className="flex items-center gap-2">Bio</Label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="flex w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 transition-all min-h-[100px]"
                placeholder="Conte um pouco sobre a personalidade do seu pet..."
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-slate-800">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose} 
              className="flex-1 rounded-2xl"
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button 
              type="submit" 
              variant="indigo" 
              className="flex-1 rounded-2xl"
              disabled={isLoading}
            >
              {isLoading ? 'Salvando...' : 'Salvar Pet'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
