'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { EditPostForm } from '@/components/posts/EditPostForm';
import { ArrowLeft } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getPostById } from '@/lib/post-api';
import { Post } from '@/types/post';

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const id = parseInt(params.id as string);
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getPostById(id)
      .then(setPost)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return (
    <DashboardLayout>
      <div className="flex justify-center p-12 text-white font-bold animate-pulse">Carregando postagem...</div>
    </DashboardLayout>
  );

  if (!post) return (
    <DashboardLayout>
      <div className="text-center p-12 text-slate-500">Postagem não encontrada</div>
    </DashboardLayout>
  );

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-bold group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Voltar</span>
        </button>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <EditPostForm post={post} />
        </div>
      </div>
    </DashboardLayout>
  );
}
