'use client';

import { Post } from '@/types/post';
import { User, MessageCircle, Heart, Share2, Pencil, Calendar } from 'lucide-react';
import Link from 'next/link';

interface PostSkeletonProps {
  variant?: 'light' | 'dark';
}

export function PostSkeleton({ variant = 'dark' }: PostSkeletonProps) {
  const isDark = variant === 'dark';
  
  return (
    <article className={cn(
      "border rounded-3xl overflow-hidden animate-pulse",
      isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
    )}>
      {/* Header Skeleton */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-full",
            isDark ? "bg-slate-800" : "bg-slate-100"
          )} />
          <div className="space-y-2">
            <div className={cn("h-3 w-24 rounded", isDark ? "bg-slate-800" : "bg-slate-100")} />
            <div className={cn("h-2 w-16 rounded", isDark ? "bg-slate-800" : "bg-slate-100")} />
          </div>
        </div>
      </div>

      {/* Media Skeleton */}
      <div className={cn(
        "aspect-square",
        isDark ? "bg-slate-950" : "bg-slate-100"
      )} />

      {/* Actions Skeleton */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-5">
          <div className={cn("h-6 w-12 rounded-full", isDark ? "bg-slate-800" : "bg-slate-100")} />
          <div className={cn("h-6 w-12 rounded-full", isDark ? "bg-slate-800" : "bg-slate-100")} />
          <div className={cn("h-6 w-6 rounded-full ml-auto", isDark ? "bg-slate-800" : "bg-slate-100")} />
        </div>
        
        <div className="space-y-2">
          <div className={cn("h-3 w-full rounded", isDark ? "bg-slate-800" : "bg-slate-100")} />
          <div className={cn("h-3 w-2/3 rounded", isDark ? "bg-slate-800" : "bg-slate-100")} />
        </div>
      </div>
    </article>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
