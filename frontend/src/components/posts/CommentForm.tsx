'use client';

import { useState } from 'react';
import api from '@/lib/api';
import { Button } from '@/components/ui/auth-ui';
import { useAuth } from '@/context/AuthContext';
import { MessageSquare, Send } from 'lucide-react';

interface CommentFormProps {
  postId: number;
  onCommentCreated: () => void;
}

export function CommentForm({ postId, onCommentCreated }: CommentFormProps) {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsLoading(true);
    try {
      await api.post(`/api/v1/posts/${postId}/comments`, { content });
      setContent('');
      onCommentCreated();
    } catch (error) {
      console.error('Failed to create comment', error);
      alert('Falha ao enviar comentário.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return (
    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center">
      <p className="text-slate-500 text-sm">Faça login para comentar.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden shrink-0 ring-2 ring-slate-800">
        {user.avatar_url ? (
          <img 
            src={`${API_URL}${user.avatar_url}`} 
            alt={user.username} 
            className="w-full h-full object-cover" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-xs">
            {user.username[0].toUpperCase()}
          </div>
        )}
      </div>
      
      <div className="flex-1 relative group">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Escreva um comentário..."
          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all min-h-[44px] max-h-[120px] pr-12 scrollbar-hide"
          rows={1}
          onInput={(e) => {
            const target = e.target as HTMLTextAreaElement;
            target.style.height = 'auto';
            target.style.height = `${target.scrollHeight}px`;
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !content.trim()}
          className="absolute right-2 bottom-2 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:opacity-50 disabled:bg-slate-800 transition-all active:scale-90"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
