'use client';

import { useRef, useState } from 'react';
import { Camera, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/auth-ui';

interface AvatarUploadProps {
  currentAvatarUrl?: string;
  onUpload: (file: File) => Promise<void>;
  username: string;
}

export function AvatarUpload({ currentAvatarUrl, onUpload, username }: AvatarUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(currentAvatarUrl);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    try {
      await onUpload(selectedFile);
      setSelectedFile(null);
    } catch (error) {
      console.error('Failed to upload avatar', error);
      alert('Falha ao atualizar avatar.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setPreviewUrl(currentAvatarUrl);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="relative group">
      <div className="w-32 h-32 rounded-3xl bg-slate-800 overflow-hidden ring-4 ring-slate-800 shadow-2xl relative transition-transform duration-500 group-hover:scale-[1.02]">
        {previewUrl ? (
          <img src={previewUrl} alt={username} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-4xl uppercase">
            {username[0]}
          </div>
        )}
        
        {!selectedFile && (
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Camera className="w-8 h-8 text-white mb-1" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">Alterar</span>
          </button>
        )}
      </div>

      {selectedFile && (
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          <button 
            onClick={handleCancel}
            className="p-2 bg-slate-900 border border-slate-700 text-slate-400 rounded-xl hover:text-white hover:border-slate-500 shadow-xl transition-all"
            disabled={isLoading}
          >
            <X className="w-5 h-5" />
          </button>
          <button 
            onClick={handleUpload}
            className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 shadow-xl transition-all"
            disabled={isLoading}
          >
            <Check className="w-5 h-5" />
          </button>
        </div>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
}
