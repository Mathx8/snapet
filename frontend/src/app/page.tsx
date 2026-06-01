'use client';

import { useAuth } from '@/context/AuthContext';
import { Feed } from '@/components/posts/Feed';
import { Plus, Info, Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/auth-ui';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white font-bold text-2xl animate-pulse">Snapet</div>;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200">
      <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-current" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Snapet</h1>
          </div>
          
          <div className="flex gap-2">
            <Link href="/login"><Button size="sm" variant="ghost">Entrar</Button></Link>
            <Link href="/register"><Button size="sm" variant="indigo">Criar Conta</Button></Link>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-10 space-y-10">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-indigo-600/20 transition-colors" />
          
          <div className="relative z-10 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mb-2">
              <Info className="w-8 h-8 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Bem-vindo ao Snapet!</h2>
            <p className="text-slate-400 text-lg max-w-md">Junte-se à nossa comunidade de amantes de pets para compartilhar os melhores momentos dos seus amigos peludos.</p>
            <div className="flex gap-4 pt-4">
              <Link href="/register"><Button variant="indigo" className="px-8 py-6 rounded-2xl">Começar Agora</Button></Link>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white tracking-tight px-1">Explorar Postagens</h3>
          <Feed variant="dark" />
        </div>
      </div>
    </main>
  );
}
