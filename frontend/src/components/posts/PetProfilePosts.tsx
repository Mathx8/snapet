'use client';

import { useEffect, useState } from 'react';
import { Post } from '@/types/post';
import { getPetPosts } from '@/lib/post-api';
import { PostCard } from './PostCard';
import { PostSkeleton } from './PostSkeleton';

interface PetProfilePostsProps {
  petId: number;
}

export function PetProfilePosts({ petId }: PetProfilePostsProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getPetPosts(petId)
      .then(setPosts)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [petId]);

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
        Nenhuma postagem para este pet ainda.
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
