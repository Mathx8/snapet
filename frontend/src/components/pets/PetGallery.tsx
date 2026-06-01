'use client';

import { PetPhoto } from '@/types/pet';
import { Plus, Image as ImageIcon, Heart } from 'lucide-react';
import { Button } from '@/components/ui/auth-ui';
import { useState } from 'react';

interface PetGalleryProps {
  petId: number;
  photos: PetPhoto[];
  isOwner: boolean;
  onUpload: (file: File) => Promise<void>;
}

export function PetGallery({ petId, photos, isOwner, onUpload }: PetGalleryProps) {
  const [isLoading, setIsLoading] = useState(false);
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsLoading(true);
      try {
        await onUpload(file);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          Galeria
          <span className="text-sm font-black text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">{photos.length}</span>
        </h2>
        {isOwner && (
          <label className="cursor-pointer">
            <Button size="sm" variant="indigo" className="gap-2 pointer-events-none" disabled={isLoading}>
              <Plus className="w-4 h-4" /> {isLoading ? 'Enviando...' : 'Adicionar Foto'}
            </Button>
            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} disabled={isLoading} />
          </label>
        )}
      </div>
      
      {photos.length === 0 ? (
        <div className="text-slate-500 py-24 text-center border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/50 flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center">
            <ImageIcon className="w-8 h-8 text-slate-600" />
          </div>
          <p>Nenhuma foto na galeria ainda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map(photo => (
            <div key={photo.id} className="aspect-square rounded-2xl overflow-hidden border border-slate-800 group relative bg-slate-950">
              <img 
                src={`${API_URL}${photo.url}`} 
                alt="" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white fill-current" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
