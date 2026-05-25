import { trpc } from '@/lib/trpc';

export function useAuth() {
  const { data: userData, isLoading } = trpc.auth.me.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });

  const user = userData || null;
  const isAdmin = user?.role === 'admin';
  const isEditor = user?.role === 'editor' || isAdmin;
  const isAuthenticated = !!user;

  return { user, isAdmin, isEditor, isAuthenticated, isLoading };
}
