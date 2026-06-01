'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Button, Input, Label, cn } from '@/components/ui/auth-ui';
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('username', username);
      formData.append('password', password);

      const response = await api.post('/api/v1/auth/login', formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const { access_token } = response.data;
      const userResponse = await api.get('/api/v1/users/me', {
        headers: { Authorization: `Bearer ${access_token}` },
      });

      login(access_token, userResponse.data);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Falha no login. Verifique suas credenciais.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <Heart className="w-8 h-8 text-white fill-current" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white">Bem-vindo de volta</h1>
          <p className="text-slate-400">Entre na sua conta Snapet para continuar</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400 font-medium">
                {error}
              </div>
            )}
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="username">E-mail ou Usuário</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="exemplo@snapet.com"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Senha</Label>
                  <Link href="#" className="text-xs text-indigo-400 hover:text-indigo-300 font-bold">Esqueceu a senha?</Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button type="submit" variant="indigo" className="w-full" disabled={isLoading}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <div className="text-center text-sm pt-4 border-t border-slate-800">
            <span className="text-slate-500 text-sm">Não tem uma conta? </span>
            <Link href="/register" className="font-bold text-white hover:text-indigo-400 transition-colors">
              Registre-se agora
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
