'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updatePost } from '@/lib/post-api';
import { Post } from '@/types/post';
import { Button, Label } from '@/components/ui/auth-ui';
import { MessageSquare, Globe, Lock } from 'lucide-react';

interface EditPostFormProps {
  post: Post;
}

export function EditPostForm({ post }: EditPostFormProps) {
  const router = useRouter();
  const [caption, setCaption] = useState(post.caption || '');
  const [visibility, setVisibility] = useState(post.visibility);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await updatePost(post.id, { caption, visibility });
      router.push(`/posts/${post.id}`);
    } catch (error) {
      console.error('Failed to update post', error);
      alert('Falha ao atualizar postagem.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white tracking-tight">Editar Postagem</h2>
        <p className="text-slate-400">Atualize a legenda ou visibilidade da sua postagem.</p>
      </div>

      <div className="space-y-6">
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
            className="flex w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 transition-all min-h-[150px]"
          />
        </div>

        {/* Visibility */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-400" />
            <span>Visibilidade</span>
          </Label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setVisibility('public')}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all active:scale-95 font-bold",
                visibility === 'public' 
                  ? "border-indigo-600 bg-indigo-600/10 text-white" 
                  : "border-slate-800 bg-slate-950 text-slate-500 hover:border-slate-700"
              )}
            >
              <Globe className="w-4 h-4" />
              Pública
            </button>
            <button
              type="button"
              onClick={() => setVisibility('private')}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all active:scale-95 font-bold",
                visibility === 'private' 
                  ? "border-indigo-600 bg-indigo-600/10 text-white" 
                  : "border-slate-800 bg-slate-950 text-slate-500 hover:border-slate-700"
              )}
            >
              <Lock className="w-4 h-4" />
              Privada
            </button>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-800 flex gap-4">
        <Button 
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="flex-1 py-7 rounded-2xl text-lg"
          disabled={isLoading}
        >
          Cancelar
        </Button>
        <Button 
          type="submit" 
          variant="indigo" 
          className="flex-[2] py-7 rounded-2xl text-lg"
          disabled={isLoading}
        >
          {isLoading ? 'Salvando...' : 'Salvar Alterações'}
        </Button>
      </div>
    </form>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
