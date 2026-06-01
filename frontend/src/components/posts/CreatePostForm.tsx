'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createPost } from '@/lib/post-api';
import { getUserPets } from '@/lib/pet-api';
import { useAuth } from '@/context/AuthContext';
import { Pet } from '@/types/pet';
import { Button, Input, Label } from '@/components/ui/auth-ui';
import { Image as ImageIcon, X, Plus, PawPrint, MessageSquare } from 'lucide-react';

export function CreatePostForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPetId = searchParams.get('petId');
  const { user } = useAuth();
  
  const [caption, setCaption] = useState('');
  const [petId, setPetId] = useState(initialPetId || '');
  const [visibility, setVisibility] = useState('public');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      getUserPets(user.username).then(setPets).catch(console.error);
    }
  }, [user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...files]);
      
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!petId || selectedFiles.length === 0) {
      alert('Por favor, selecione um pet e pelo menos uma imagem.');
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('caption', caption);
      formData.append('pet_id', petId);
      formData.append('visibility', visibility);
      selectedFiles.forEach(file => {
        formData.append('files', file);
      });

      await createPost(formData);
      router.push(`/pets/${petId}`);
    } catch (error) {
      console.error('Failed to create post', error);
      alert('Falha ao criar postagem.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white tracking-tight">Criar Nova Postagem</h2>
        <p className="text-slate-400">Compartilhe um momento especial do seu pet com a comunidade.</p>
      </div>

      <div className="space-y-6">
        {/* Pet Selection */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <PawPrint className="w-4 h-4 text-indigo-400" />
            <span>Selecione o Pet</span>
          </Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {pets.map(pet => (
              <button
                key={pet.id}
                type="button"
                onClick={() => setPetId(pet.id.toString())}
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all active:scale-95",
                  petId === pet.id.toString() 
                    ? "border-indigo-600 bg-indigo-600/10 text-white" 
                    : "border-slate-800 bg-slate-950 text-slate-500 hover:border-slate-700"
                )}
              >
                <div className="w-12 h-12 rounded-full bg-slate-800 overflow-hidden ring-2 ring-slate-800">
                  {pet.avatar_url ? (
                    <img src={`${(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '')}${pet.avatar_url}`} alt={pet.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs font-bold uppercase">{pet.name[0]}</div>
                  )}
                </div>
                <span className="text-xs font-bold truncate w-full text-center">{pet.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Caption */}
        <div className="space-y-3">
          <Label htmlFor="caption" className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            <span>Legenda</span>
          </Label>
          <textarea
            id="caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Escreva algo sobre este momento..."
            className="flex w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 transition-all min-h-[120px]"
          />
        </div>

        {/* Media Upload */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-indigo-400" />
            <span>Fotos</span>
          </Label>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {previews.map((preview, index) => (
              <div key={index} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-800 group">
                <img src={preview} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="absolute top-2 right-2 p-1.5 bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            
            <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-800 bg-slate-950 hover:bg-slate-900 hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col items-center justify-center gap-2 group">
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center group-hover:bg-indigo-600/10 transition-colors">
                <Plus className="w-6 h-6 text-slate-500 group-hover:text-indigo-400" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-slate-400">Adicionar</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-800">
        <Button 
          type="submit" 
          variant="indigo" 
          className="w-full py-7 rounded-2xl text-lg"
          disabled={isLoading}
        >
          {isLoading ? 'Publicando...' : 'Publicar Agora'}
        </Button>
      </div>
    </form>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
