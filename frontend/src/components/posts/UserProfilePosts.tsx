'use client';

import { useEffect, useState } from 'react';
import { Post } from '@/types/post';
import api from '@/lib/api';
import { PostCard } from './PostCard';
import { PostSkeleton } from './PostSkeleton';

interface UserProfilePostsProps {
  username: string;
}

export function UserProfilePosts({ username }: UserProfilePostsProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await api.get<Post[]>(`/api/v1/users/${username}/posts`);
        setPosts(response.data);
      } catch (error) {
        console.error('Failed to load user posts', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadPosts();
  }, [username]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2].map(i => (
          <PostSkeleton key={i} variant="dark" />
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-slate-500 py-20 text-center border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/50">
        Nenhuma postagem ainda.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {posts.map(post => (
        <PostCard key={post.id} post={post} variant="dark" />
      ))}
    </div>
  );
}
