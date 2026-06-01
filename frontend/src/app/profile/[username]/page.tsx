'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { getUserByUsername, updateProfile, uploadAvatar, followUser, unfollowUser } from '@/lib/user-api';
import { User } from '@/types/auth';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { EditProfileModal } from '@/components/profile/EditProfileModal';
import { AvatarUpload } from '@/components/profile/AvatarUpload';
import { PetCard } from '@/components/pets/PetCard';
import { CreatePetModal } from '@/components/pets/CreatePetModal';
import { UserProfilePosts } from '@/components/posts/UserProfilePosts';
import { getUserPets, createPet } from '@/lib/pet-api';
import { Pet } from '@/types/pet';
import { Plus, Settings } from 'lucide-react';
import { Button } from '@/components/ui/auth-ui';
import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';

export default function ProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const { user: currentUser, updateUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreatePetModalOpen, setIsCreatePetModalOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      try {
        const [userData, petData] = await Promise.all([
          getUserByUsername(username),
          getUserPets(username)
        ]);
        setUser(userData);
        setPets(petData);
      } catch (error) {
        console.error('Failed to load profile data', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [username]);

  if (isLoading) return (
    <DashboardLayout>
      <div className="flex justify-center p-12 text-white font-bold animate-pulse">Carregando perfil...</div>
    </DashboardLayout>
  );

  if (!user) return (
    <DashboardLayout>
      <div className="text-center p-12 text-slate-500">Usuário não encontrado</div>
    </DashboardLayout>
  );

  const isOwnProfile = currentUser?.username === user.username;
  const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');
  const avatarUrl = user.avatar_url 
    ? (user.avatar_url.startsWith('http') ? user.avatar_url : `${API_URL}${user.avatar_url}`)
    : undefined;

  const handleUpdateProfile = async (data: { bio?: string; location?: string }) => {
    try {
      const updatedUser = await updateProfile(data);
      setUser(updatedUser);
      if (isOwnProfile) updateUser(updatedUser);
    } catch (error) {
      console.error('Failed to update profile', error);
    }
  };

  const handleAvatarUpload = async (file: File) => {
    try {
      const updatedUser = await uploadAvatar(file);
      setUser(updatedUser);
      if (isOwnProfile) updateUser(updatedUser);
    } catch (error) {
      console.error('Failed to upload avatar', error);
    }
  };

  const handleCreatePet = async (data: { name: string; species: string; breed?: string; age?: number; bio?: string }) => {
    try {
      const newPet = await createPet(data);
      setPets(prev => [...prev, newPet]);
    } catch (error) {
      console.error('Failed to create pet', error);
    }
  };

  const handleFollowToggle = async () => {
    if (!currentUser) {
      router.push('/login');
      return;
    }
    try {
      if (user.is_following) {
        await unfollowUser(user.id);
        setUser(prev => prev ? { ...prev, is_following: false, followers_count: prev.followers_count - 1 } : null);
      } else {
        await followUser(user.id);
        setUser(prev => prev ? { ...prev, is_following: true, followers_count: prev.followers_count + 1 } : null);
      }
    } catch (error) {
      console.error('Failed to toggle follow', error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-10">
        <ProfileHeader 
          user={user} 
          isOwnProfile={isOwnProfile} 
          onEditClick={() => setIsEditModalOpen(true)}
          onFollowClick={handleFollowToggle}
          isFollowing={user.is_following}
          avatar={isOwnProfile ? (
            <AvatarUpload 
              username={user.username} 
              currentAvatarUrl={avatarUrl} 
              onUpload={handleAvatarUpload} 
            />
          ) : undefined}
        />

        <div className="grid grid-cols-1 gap-10">
          <section className="space-y-6">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-2xl font-bold text-white tracking-tight">Pets</h2>
              {isOwnProfile && (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setIsCreatePetModalOpen(true)} className="gap-2">
                    <Plus className="w-4 h-4" /> Adicionar Pet
                  </Button>
                </div>
              )}
            </div>
            
            {pets.length === 0 ? (
              <div className="text-slate-500 py-12 text-center border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/50">
                Nenhum pet adicionado ainda.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pets.map(pet => (
                  <PetCard key={pet.id} pet={pet} />
                ))}
              </div>
            )}
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-2xl font-bold text-white tracking-tight">Postagens</h2>
              {isOwnProfile && (
                <Link href="/posts/create">
                  <Button size="sm" variant="indigo" className="gap-2">
                    <Plus className="w-4 h-4" /> Nova Postagem
                  </Button>
                </Link>
              )}
            </div>
            <UserProfilePosts username={user.username} />
          </section>
        </div>
      </div>

      <EditProfileModal 
        user={user} 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        onSave={handleUpdateProfile} 
      />

      <CreatePetModal 
        isOpen={isCreatePetModalOpen} 
        onClose={() => setIsCreatePetModalOpen(false)} 
        onSave={handleCreatePet} 
      />
    </DashboardLayout>
  );
}
