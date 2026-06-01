'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { getPostById, deletePost } from '@/lib/post-api';
import { Post } from '@/types/post';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { PostCard } from '@/components/posts/PostCard';
import { CommentList } from '@/components/posts/CommentList';
import { CommentForm } from '@/components/posts/CommentForm';
import { ArrowLeft, Trash2, Edit } from 'lucide-react';
import { Button } from '@/components/ui/auth-ui';
import Link from 'next/link';

export default function PostDetailsPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();

  const loadPost = async () => {
    try {
      const data = await getPostById(id);
      setPost(data);
    } catch (error) {
      console.error('Failed to load post', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja excluir esta postagem?')) return;
    try {
      await deletePost(id);
      router.push('/dashboard');
    } catch (error) {
      console.error('Failed to delete post', error);
      alert('Falha ao excluir postagem.');
    }
  };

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

  const isOwner = user?.id === post.user_id;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-bold group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Voltar</span>
          </button>
          
          {isOwner && (
            <div className="flex gap-2">
              <Link href={`/posts/${post.id}/edit`}>
                <Button variant="outline" size="sm" className="gap-2 rounded-xl">
                  <Edit className="w-4 h-4" /> Editar
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleDelete}
                className="gap-2 rounded-xl text-red-500 border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" /> Excluir
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-10">
          <PostCard post={post} variant="dark" />
          
          <div className="space-y-8 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-tight">Comentários</h3>
              <CommentForm postId={post.id} onCommentCreated={loadPost} />
            </div>
            
            <div className="pt-8 border-t border-slate-800">
              <CommentList postId={post.id} key={post.comments_count} />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
