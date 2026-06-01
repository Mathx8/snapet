'use client';

import { PostComment } from '@/types/post';
import { User, Pencil, Trash2, Check, X, Clock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';

interface CommentItemProps {
  comment: PostComment;
  onUpdate: () => void;
}

export function CommentItem({ comment, onUpdate }: CommentItemProps) {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const [isLoading, setIsLoading] = useState(false);

  const isOwner = user?.id === comment.user_id;
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  const handleUpdate = async () => {
    if (!content.trim() || content === comment.content) {
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    try {
      await api.patch(`/api/v1/posts/comments/${comment.id}`, { content });
      setIsEditing(false);
      onUpdate();
    } catch (error) {
      console.error('Failed to update comment', error);
      alert('Falha ao atualizar comentário.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja excluir este comentário?')) return;
    
    try {
      await api.delete(`/api/v1/posts/comments/${comment.id}`);
      onUpdate();
    } catch (error) {
      console.error('Failed to delete comment', error);
      alert('Falha ao excluir comentário.');
    }
  };

  return (
    <div className="flex gap-4 group">
      <Link href={`/profile/${comment.user?.username}`} className="shrink-0">
        <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden ring-2 ring-slate-800 shadow-lg">
          {comment.user?.avatar_url ? (
            <img 
              src={`${API_URL}${comment.user.avatar_url}`} 
              alt={comment.user.username} 
              className="w-full h-full object-cover" 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-xs">
              {comment.user?.username[0].toUpperCase()}
            </div>
          )}
        </div>
      </Link>
      
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href={`/profile/${comment.user?.username}`} className="text-sm font-bold text-white hover:text-indigo-400 transition-colors">
              @{comment.user?.username}
            </Link>
            <span className="flex items-center gap-1 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              <Clock className="w-3 h-3" />
              {new Date(comment.created_at).toLocaleDateString('pt-BR')}
            </span>
          </div>
          
          {isOwner && !isEditing && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setIsEditing(true)}
                className="p-1.5 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={handleDelete}
                className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-2 pt-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all min-h-[60px]"
            />
            <div className="flex justify-end gap-2">
              <button 
                onClick={() => { setIsEditing(false); setContent(comment.content); }}
                className="p-1.5 text-slate-400 hover:text-white transition-colors"
                disabled={isLoading}
              >
                <X className="w-5 h-5" />
              </button>
              <button 
                onClick={handleUpdate}
                className="p-1.5 text-emerald-500 hover:text-emerald-400 transition-colors"
                disabled={isLoading}
              >
                <Check className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/50 p-3 rounded-2xl rounded-tl-none inline-block">
            {comment.content}
          </p>
        )}
      </div>
    </div>
  );
}
