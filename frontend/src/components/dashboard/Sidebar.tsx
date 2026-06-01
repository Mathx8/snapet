'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  Home, 
  User, 
  PawPrint, 
  PlusSquare, 
  Bell, 
  Settings, 
  LogOut,
  Heart
} from 'lucide-react';
import { cn } from '@/components/ui/auth-ui';

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navItems = [
    { label: 'Início', href: '/dashboard', icon: Home },
    { label: 'Perfil', href: `/profile/${user?.username}`, icon: User },
    { label: 'Meus Pets', href: '/pets', icon: PawPrint },
    { label: 'Criar Postagem', href: '/posts/create', icon: PlusSquare },
    { label: 'Notificações', href: '/notifications', icon: Bell, disabled: true },
    { label: 'Configurações', href: '/settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 bg-slate-950 text-slate-400 p-4 border-r border-slate-800">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Heart className="w-5 h-5 text-white fill-current" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Snapet</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.disabled ? '#' : item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-slate-900 text-white" 
                  : "hover:bg-slate-900 hover:text-slate-200",
                item.disabled && "opacity-50 cursor-not-allowed"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                isActive ? "text-indigo-400" : "group-hover:text-indigo-400"
              )} />
              <span className="font-medium">{item.label}</span>
              {item.disabled && (
                <span className="ml-auto text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 uppercase font-bold">
                  Breve
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-800">
        <button
          onClick={() => logout()}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group text-sm font-bold"
        >
          <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span>Sair</span>
        </button>
        
        {user && (
          <div className="mt-4 flex items-center gap-3 px-2 py-3 bg-slate-900/50 rounded-2xl border border-slate-800/50">
            <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden ring-2 ring-slate-800">
              {user.avatar_url ? (
                <img 
                  src={(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '') + user.avatar_url} 
                  alt={user.username} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold uppercase">
                  {user.username[0]}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user.username}</p>
              <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
