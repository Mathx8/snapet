'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  Home, 
  User, 
  PawPrint, 
  PlusSquare, 
  Settings,
  Heart,
  Menu,
  X,
  LogOut,
  Bell
} from 'lucide-react';
import { cn } from '@/components/ui/auth-ui';
import { useState } from 'react';

export function MobileTopNav() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

  const menuItems = [
    { label: 'Início', href: '/dashboard', icon: Home },
    { label: 'Perfil', href: `/profile/${user?.username}`, icon: User },
    { label: 'Meus Pets', href: '/pets', icon: PawPrint },
    { label: 'Notificações', href: '/notifications', icon: Bell, soon: true },
    { label: 'Configurações', href: '/settings', icon: Settings },
  ];

  return (
    <>
      <header className="md:hidden flex items-center justify-between px-4 h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Snapet</span>
        </div>

        <div className="flex items-center gap-3">
          <Link href={`/profile/${user?.username}`}>
            <div className="w-8 h-8 rounded-full bg-slate-800 overflow-hidden ring-2 ring-slate-800">
              {user?.avatar_url ? (
                <img 
                  src={`${API_URL}${user.avatar_url}`} 
                  alt={user.username} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-xs uppercase">
                  {user?.username?.[0]}
                </div>
              )}
            </div>
          </Link>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-slate-400 p-1 hover:text-white transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer Content */}
      <div className={cn(
        "fixed top-0 right-0 bottom-0 w-[280px] bg-slate-950 border-l border-slate-800 z-[60] p-6 transform transition-transform ease-in-out md:hidden",
        isMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex items-center justify-between mb-8">
          <span className="text-lg font-bold text-white">Menu</span>
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.soon ? '#' : item.href}
              onClick={() => !item.soon && setIsMenuOpen(false)}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all",
                item.soon ? "opacity-50 cursor-not-allowed" : "hover:bg-slate-900 text-slate-300 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {item.soon && (
                <span className="ml-auto text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 uppercase font-bold">
                  Breve
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 left-6 right-6 space-y-4">
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-2xl border border-slate-800/50">
            <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden ring-2 ring-slate-800">
              {user?.avatar_url ? (
                <img 
                  src={`${API_URL}${user.avatar_url}`} 
                  alt={user?.username} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold uppercase">
                  {user?.username?.[0]}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.username}</p>
              <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          
          <button
            onClick={() => {
              logout();
              setIsMenuOpen(false);
            }}
            className="flex items-center gap-4 px-4 py-3 w-full rounded-2xl text-red-400 hover:bg-red-500/10 transition-all font-bold"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </div>
    </>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  const navItems = [
    { label: 'Início', href: '/dashboard', icon: Home },
    { label: 'Pets', href: '/pets', icon: PawPrint },
    { label: 'Post', href: '/posts/create', icon: PlusSquare },
    { label: 'Perfil', href: `/profile/${user?.username}`, icon: User },
    { label: 'Config', href: '/settings', icon: Settings },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950/80 backdrop-blur-lg border-t border-slate-800 px-2 py-2 flex items-center justify-around z-40 pb-safe">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-1 rounded-2xl transition-all duration-200",
              isActive ? "text-indigo-400" : "text-slate-500"
            )}
          >
            <item.icon className={cn(
              "w-6 h-6",
              isActive && "fill-current/10"
            )} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
