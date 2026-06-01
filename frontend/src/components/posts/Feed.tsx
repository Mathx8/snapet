'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { Post } from '@/types/post';
import { getFeed } from '@/lib/post-api';
import { PostCard } from './PostCard';
import { PostSkeleton } from './PostSkeleton';

interface FeedProps {
  variant?: 'light' | 'dark';
}

export function Feed({ variant = 'dark' }: FeedProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [nextSkip, setNextSkip] = useState<number | null>(0);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);

  const fetchPosts = useCallback(async (skip: number) => {
    try {
      const data = await getFeed(skip);
      setPosts(prev => skip === 0 ? data.posts : [...prev, ...data.posts]);
      setNextSkip(data.next_skip);
      setHasMore(data.has_more);
    } catch (error) {
      console.error('Failed to fetch feed', error);
    } finally {
      setIsLoading(false);
      setIsFetchingMore(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchPosts(0);
  }, [fetchPosts]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !isFetchingMore && !isLoading && nextSkip !== null) {
          setIsFetchingMore(true);
          fetchPosts(nextSkip);
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isFetchingMore, isLoading, nextSkip, fetchPosts]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map(i => (
          <PostSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className={`text-center py-12 rounded-2xl border border-dashed text-slate-500 bg-slate-900/50 border-slate-800`}>
        Nenhuma postagem pública ainda. Seja o primeiro a compartilhar!
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {posts.map(post => (
        <PostCard key={post.id} post={post} variant={variant} />
      ))}
      
      {/* Target for IntersectionObserver */}
      <div ref={observerTarget} className="h-10 flex items-center justify-center">
        {isFetchingMore && (
          <div className="w-6 h-6 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin" />
        )}
      </div>
      
      {!hasMore && posts.length > 0 && (
        <p className="text-center text-slate-500 text-sm py-8 font-medium">
          Você viu todas as postagens! 🐾
        </p>
      )}
    </div>
  );
}
