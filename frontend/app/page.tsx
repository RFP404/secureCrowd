'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthStore } from './context/store';
import { authService } from './services';

export default function Home() {
  const router = useRouter();
  const { user, isLoading, setLoading, setUser, setToken } = useAuthStore();

  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      const token = localStorage.getItem('token');

      if (token) {
        try {
          const currentUser = await authService.getCurrentUser();
          setUser(currentUser);
          router.push('/dashboard');
        } catch (error) {
          console.error('Auth check failed:', error);
          setToken(null);
          router.push('/auth/login');
        }
      } else {
        router.push('/auth/login');
      }

      setLoading(false);
    };

    checkAuth();
  }, [router, setLoading, setToken, setUser]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return null;
}
