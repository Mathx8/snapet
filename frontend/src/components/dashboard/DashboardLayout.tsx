'use client';

import { Sidebar } from './Sidebar';
import { MobileTopNav, MobileBottomNav } from './MobileNav';
import { SidebarWidgets } from './Widgets';
import { useAuth } from '@/context/AuthContext';
import { DashboardProvider, useDashboard } from '@/context/DashboardContext';

function DashboardContent({ children }: { children: React.ReactNode }) {
  try {
    const { stats } = useDashboard();

    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex overflow-hidden">
        {/* Desktop Left Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 h-screen">
          <MobileTopNav />
          
          <main className="flex-1 overflow-y-auto pb-24 md:pb-8 custom-scrollbar">
            <div className="flex justify-center max-w-[1400px] mx-auto">
              <div className="w-full max-w-2xl px-4 py-6 md:py-10 space-y-10">
                {children}
              </div>
              
              {/* Desktop Right Sidebar (Widgets) */}
              <SidebarWidgets stats={stats} />
            </div>
          </main>

          <MobileBottomNav />
        </div>
      </div>
    );
  } catch (error) {
    console.error('[DashboardContent] Rendering error:', error);
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Ops! Algo deu errado ao carregar o painel.</h2>
        <p className="text-slate-400 mb-6">Tente atualizar a página ou fazer login novamente.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500"
        >
          Recarregar
        </button>
      </div>
    );
  }
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  if (authLoading) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white font-bold tracking-tighter text-2xl animate-pulse">Snapet</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Acesso não autorizado</h2>
        <p className="text-slate-400 mb-6">Você precisa estar logado para acessar esta página.</p>
        <button 
          onClick={() => window.location.href = '/login'} 
          className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500"
        >
          Ir para Login
        </button>
      </div>
    );
  }

  return (
    <DashboardProvider>
      <DashboardContent>{children}</DashboardContent>
    </DashboardProvider>
  );
}
