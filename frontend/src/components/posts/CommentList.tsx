'use client';

import { PostComment } from '@/types/post';
import { CommentItem } from './CommentItem';
import { useEffect, useState } from 'react';
import { getPostComments } from '@/lib/post-api';

interface CommentListProps {
  postId: number;
}

export function CommentList({ postId }: CommentListProps) {
  const [comments, setComments] = useState<PostComment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadComments = async () => {
    try {
      const data = await getPostComments(postId);
      setComments(data);
    } catch (error) {
      console.error('Failed to load comments', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
  }, [postId]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2].map(i => (
          <div key={i} className="flex gap-4 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-slate-800 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-slate-800 rounded w-24" />
              <div className="h-10 bg-slate-800 rounded-2xl w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-slate-500 text-sm">Nenhum comentário ainda. Seja o primeiro a comentar!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {comments.map(comment => (
        <CommentItem key={comment.id} comment={comment} onUpdate={loadComments} />
      ))}
    </div>
  );
}
