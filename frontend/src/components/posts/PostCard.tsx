'use client';

import { Post } from '@/types/post';
import { User, MessageCircle, Heart, Share2, Pencil } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { likePost, unlikePost } from '@/lib/post-api';
import { cn } from '@/components/ui/auth-ui';

interface PostCardProps {
  post: Post;
  variant?: 'light' | 'dark';
}

export function PostCard({ post: initialPost, variant = 'dark' }: PostCardProps) {
  const { user, isAuthenticated } = useAuth();
  const [post, setPost] = useState(initialPost);
  const [isLiking, setIsLiking] = useState(false);
  
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');
  
  const isOwner = user?.id === post.user_id;

  const handleLikeToggle = async () => {
    if (!isAuthenticated) {
      alert('Por favor, faça login para curtir postagens');
      return;
    }
    if (isLiking) return;

    setIsLiking(true);
    const wasLiked = post.is_liked;
    
    // Optimistic update
    setPost(prev => ({
      ...prev,
      is_liked: !wasLiked,
      likes_count: prev.likes_count + (wasLiked ? -1 : 1)
    }));

    try {
      if (wasLiked) {
        await unlikePost(post.id);
      } else {
        await likePost(post.id);
      }
    } catch (error) {
      console.error('Failed to toggle like', error);
      // Revert on error
      setPost(prev => ({
        ...prev,
        is_liked: wasLiked,
        likes_count: prev.likes_count + (wasLiked ? 1 : -1)
      }));
    } finally {
      setIsLiking(false);
    }
  };

  const renderCaption = (caption: string) => {
    return caption.split(/(\s+)/).map((part, index) => {
      if (part.startsWith('#')) {
        return (
          <span key={index} className="text-indigo-400 hover:underline cursor-pointer">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const isDark = variant === 'dark';
  
  return (
    <article className={cn(
      "border rounded-3xl overflow-hidden transition-all",
      isDark 
        ? "bg-slate-900 border-slate-800 shadow-xl hover:shadow-indigo-500/5" 
        : "bg-white border-slate-200 shadow-sm hover:shadow-md"
    )}>
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-full overflow-hidden flex items-center justify-center ring-2",
            isDark ? "bg-slate-800 ring-slate-800" : "bg-slate-100 ring-slate-100"
          )}>
            {post.pet?.avatar_url ? (
              <img 
                src={`${API_URL}${post.pet.avatar_url}`} 
                alt={post.pet.name} 
                className="w-full h-full object-cover" 
                loading="lazy"
              />
            ) : (
              <User className={cn("w-6 h-6", isDark ? "text-slate-500" : "text-slate-400")} />
            )}
          </div>
          <div>
            <Link href={`/pets/${post.pet_id}`} className={cn(
              "font-bold hover:underline decoration-2 underline-offset-2",
              isDark ? "text-white" : "text-slate-900"
            )}>
              {post.pet?.name || 'Pet Desconhecido'}
            </Link>
            <p className={cn("text-[10px] font-bold uppercase tracking-wider", isDark ? "text-slate-500" : "text-slate-400")}>
              {new Date(post.created_at).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
        
        {isOwner && (
          <Link 
            href={`/posts/${post.id}/edit`}
            className={cn(
              "p-2 rounded-xl transition-colors",
              isDark ? "text-slate-500 hover:text-white hover:bg-slate-800" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            )}
          >
            <Pencil className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Media Gallery */}
      <Link href={`/posts/${post.id}`} className={cn(
        "block aspect-square overflow-hidden",
        isDark ? "bg-slate-950" : "bg-slate-100"
      )}>
        {post.media && post.media.length > 0 ? (
          <div className={`grid w-full h-full gap-0.5 ${post.media.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {post.media.slice(0, 4).map((m, i) => (
              <div key={m.id} className={`relative ${post.media.length === 3 && i === 0 ? 'row-span-2' : ''}`}>
                <img 
                  src={`${API_URL}${m.url}`} 
                  alt="Conteúdo da postagem" 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                {i === 3 && post.media.length > 4 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-bold text-xl backdrop-blur-[2px]">
                    +{post.media.length - 4}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-slate-500 text-sm font-medium">Nenhuma mídia anexada</p>
          </div>
        )}
      </Link>

      {/* Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-5">
          <button 
            onClick={handleLikeToggle}
            className={cn(
              "flex items-center gap-1.5 transition-all active:scale-110",
              post.is_liked ? "text-red-500" : isDark ? "text-slate-400 hover:text-red-400" : "text-slate-600 hover:text-red-500"
            )}
          >
            <Heart className={cn("w-6 h-6 transition-all", post.is_liked && "fill-current scale-110")} />
            <span className="text-sm font-bold">{post.likes_count}</span>
          </button>
          
          <Link 
            href={`/posts/${post.id}`}
            className={cn(
              "flex items-center gap-1.5 transition-colors",
              isDark ? "text-slate-400 hover:text-indigo-400" : "text-slate-600 hover:text-indigo-600"
            )}
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-sm font-bold">{post.comments_count}</span>
          </Link>
          
          <button className={cn(
            "transition-colors ml-auto",
            isDark ? "text-slate-400 hover:text-emerald-400" : "text-slate-600 hover:text-emerald-600"
          )}>
            <Share2 className="w-6 h-6" />
          </button>
        </div>
        
        {post.caption && (
          <div className={cn(
            "text-sm leading-relaxed",
            isDark ? "text-slate-300" : "text-slate-800"
          )}>
            <Link href={`/pets/${post.pet_id}`} className="font-bold mr-2 hover:underline">
              {post.pet?.name}
            </Link>
            {renderCaption(post.caption)}
          </div>
        )}
      </div>
    </article>
  );
}
