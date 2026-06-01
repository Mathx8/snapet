'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { CreatePostForm } from '@/components/posts/CreatePostForm';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CreatePostPage() {
  const router = useRouter();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-bold group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Voltar</span>
        </button>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <CreatePostForm />
        </div>
      </div>
    </DashboardLayout>
  );
}
