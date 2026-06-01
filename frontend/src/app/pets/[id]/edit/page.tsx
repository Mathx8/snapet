'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useEffect, useState } from 'react';
import { getPetById, updatePet, uploadPetAvatar } from '@/lib/pet-api';
import { Pet } from '@/types/pet';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Camera, PawPrint, Save } from 'lucide-react';
import { Button, Input, Label } from '@/components/ui/auth-ui';

export default function EditPetPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const router = useRouter();
  const [pet, setPet] = useState<Pet | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    bio: '',
  });

  useEffect(() => {
    getPetById(id)
      .then(data => {
        setPet(data);
        setFormData({
          name: data.name,
          species: data.species,
          breed: data.breed || '',
          age: data.age?.toString() || '',
          bio: data.bio || '',
        });
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updatePet(id, {
        ...formData,
        age: formData.age ? parseInt(formData.age) : undefined,
      });
      router.push(`/pets/${id}`);
    } catch (error) {
      console.error('Failed to update pet', error);
      alert('Falha ao atualizar pet.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        await uploadPetAvatar(id, file);
        const updatedPet = await getPetById(id);
        setPet(updatedPet);
      } catch (error) {
        console.error('Failed to upload pet avatar', error);
        alert('Falha ao enviar avatar.');
      }
    }
  };

  if (isLoading) return (
    <DashboardLayout>
      <div className="flex justify-center p-12 text-white font-bold animate-pulse">Carregando dados do pet...</div>
    </DashboardLayout>
  );

  if (!pet) return (
    <DashboardLayout>
      <div className="text-center p-12 text-slate-500">Pet não encontrado</div>
    </DashboardLayout>
  );

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-bold group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Voltar</span>
          </button>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-10">
            <div className="flex flex-col md:flex-row items-center gap-8 border-b border-slate-800 pb-10">
              <div className="relative group">
                <div className="w-32 h-32 rounded-3xl bg-slate-800 overflow-hidden ring-4 ring-slate-800 shadow-2xl relative">
                  {pet.avatar_url ? (
                    <img src={`${API_URL}${pet.avatar_url}`} alt={pet.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-4xl uppercase">
                      {pet.name[0]}
                    </div>
                  )}
                  <label className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-8 h-8 text-white mb-1" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Alterar</span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                  </label>
                </div>
              </div>
              
              <div className="text-center md:text-left space-y-2">
                <h1 className="text-3xl font-bold text-white tracking-tight">Editar Perfil de {pet.name}</h1>
                <p className="text-slate-400">Mantenha as informações do seu pet atualizadas.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label className="flex items-center gap-2">
                    <PawPrint className="w-4 h-4 text-indigo-400" />
                    Nome
                  </Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label className="flex items-center gap-2">Espécie</Label>
                  <Input
                    value={formData.species}
                    onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label className="flex items-center gap-2">Raça</Label>
                  <Input
                    value={formData.breed}
                    onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                  />
                </div>

                <div className="grid gap-2">
                  <Label className="flex items-center gap-2">Idade (anos)</Label>
                  <Input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  />
                </div>

                <div className="grid gap-2 sm:col-span-2">
                  <Label className="flex items-center gap-2">Bio</Label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="flex w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 transition-all min-h-[120px]"
                    placeholder="Conte um pouco sobre a personalidade do seu pet..."
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800 flex gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => router.back()} 
                  className="flex-1 rounded-2xl py-7 text-lg"
                  disabled={isSaving}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  variant="indigo" 
                  className="flex-[2] rounded-2xl py-7 text-lg gap-2"
                  disabled={isSaving}
                >
                  <Save className="w-5 h-5" />
                  {isSaving ? 'Salvando...' : 'Salvar Alterações'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
