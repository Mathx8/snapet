'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WelcomeCard } from '@/components/dashboard/WelcomeCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { Feed } from '@/components/posts/Feed';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-10">
          <WelcomeCard />
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-1">Ações Rápidas</h3>
            <QuickActions />
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xl font-bold text-white tracking-tight">Atividade Recente</h3>
              <button className="text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Ver Descobertas</button>
            </div>
            <Feed variant="dark" />
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
