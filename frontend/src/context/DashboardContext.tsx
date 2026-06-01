'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getUserStats } from '@/lib/user-api';
import { useAuth } from '@/context/AuthContext';

interface DashboardContextType {
  stats: any;
  isLoading: boolean;
  refreshStats: () => Promise<void>;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }
    
    setIsLoading(true);
    try {
      const data = await getUserStats();
      setStats(data);
    } catch (error) {
      console.error('[DashboardProvider] Failed to fetch dashboard stats', error);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <DashboardContext.Provider value={{ stats, isLoading, refreshStats: fetchStats }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
