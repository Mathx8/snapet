'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/context/AuthContext';
import { Button, Input, Label, cn } from '@/components/ui/auth-ui';
import { useState } from 'react';
import { updateProfile } from '@/lib/user-api';

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    bio: user?.bio || '',
    location: user?.location || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const updatedUser = await updateProfile(formData);
      updateUser(updatedUser);
      setMessage({ type: 'success', text: 'Perfil atualizado com sucesso!' });
    } catch (error) {
      console.error('Failed to update profile', error);
      setMessage({ type: 'error', text: 'Falha ao atualizar perfil. Tente novamente.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">Configurações</h1>
            <p className="text-slate-400">Gerencie sua conta e preferências de perfil.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            {message.text && (
              <div className={cn(
                "p-4 rounded-xl text-sm font-bold",
                message.type === 'success' ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
              )}>
                {message.text}
              </div>
            )}

            <div className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="username">Nome de Usuário</Label>
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="bio">Bio</Label>
                <textarea
                  id="bio"
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="flex w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                  placeholder="Conte um pouco sobre você e seus pets..."
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="location">Localização</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Cidade, País"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              variant="indigo"
              className="w-full py-6"
              disabled={isLoading}
            >
              {isLoading ? 'Salvando Alterações...' : 'Salvar Alterações'}
            </Button>
          </form>

          <div className="bg-red-500/5 border border-red-500/20 rounded-3xl p-8 space-y-4 shadow-2xl">
            <h3 className="text-xl font-bold text-red-400">Zona de Perigo</h3>
            <p className="text-sm text-slate-400">Uma vez que você deletar sua conta, não há volta. Por favor, tenha certeza.</p>
            <Button variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10 hover:text-red-400 font-bold px-8">
              Deletar Conta
            </Button>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
