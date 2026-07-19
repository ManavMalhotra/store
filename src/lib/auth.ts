import { supabase } from './supabase/client';

export type UserRole = 'customer' | 'seller' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
}

/**
 * Initiates 1-Click Google OAuth Login via Supabase Auth
 */
export async function signInWithGoogle(role: UserRole = 'customer', redirectToPath: string = '/dashboard') {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const redirectTo = `${origin}/auth/callback?role=${role}&next=${encodeURIComponent(redirectToPath)}`;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  });

  if (error) {
    console.error('Google OAuth sign-in error:', error);
    throw error;
  }

  return data;
}

/**
 * Gets current authenticated session user
 */
export async function getCurrentUser(): Promise<UserProfile | null> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return null;

  const user = session.user;
  const userMetadata = user.user_metadata || {};

  return {
    id: user.id,
    email: user.email || '',
    name: userMetadata.full_name || userMetadata.name || user.email?.split('@')[0] || 'User',
    avatarUrl: userMetadata.avatar_url || userMetadata.picture,
    role: (userMetadata.role as UserRole) || 'customer',
  };
}

/**
 * Signs out current user
 */
export async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('Sign out error:', error);
  }
}
