'use client';

import React, { useState } from 'react';
import { Shield, X, LogIn, CheckCircle2, UserCheck } from 'lucide-react';
import { UserRole, signInWithGoogle } from '@/lib/auth';

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
  title?: string;
  subtitle?: string;
  onSuccessSimulated?: (user: { name: string; email: string; avatarUrl: string }) => void;
}

export default function GoogleAuthModal({
  isOpen,
  onClose,
  role,
  title,
  subtitle,
  onSuccessSimulated,
}: GoogleAuthModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const defaultTitle =
    role === 'customer'
      ? 'Sign in to Continue'
      : role === 'seller'
      ? 'Store Owner Dashboard Login'
      : 'SuperAdmin Desk Login';

  const defaultSubtitle =
    role === 'customer'
      ? 'Log in with Google to auto-fill checkout and track your orders'
      : role === 'seller'
      ? 'Authenticate with your verified Google account to manage your store'
      : 'Secure administrator access with Google SSO';

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      // In browser environment with Supabase keys set, initiates real OAuth
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('mock')) {
        await signInWithGoogle(role, role === 'admin' ? '/admin' : role === 'seller' ? '/dashboard' : '/');
      } else {
        // Instant fallback for sandbox testing
        setTimeout(() => {
          setIsLoading(false);
          setIsSuccess(true);
          const mockUser = {
            name: role === 'admin' ? 'System Administrator' : role === 'seller' ? 'Glam Jewels Owner' : 'Priya Sharma',
            email: role === 'admin' ? 'admin@yourapp.com' : role === 'seller' ? 'seller@glamjewels.com' : 'priya@gmail.com',
            avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
          };
          if (onSuccessSimulated) {
            onSuccessSimulated(mockUser);
          }
          setTimeout(() => {
            setIsSuccess(false);
            onClose();
          }, 1200);
        }, 800);
      }
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-5 text-center">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center mx-auto text-brand-600">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">{title || defaultTitle}</h3>
          <p className="text-xs text-slate-500">{subtitle || defaultSubtitle}</p>
        </div>

        {isSuccess ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="font-extrabold text-sm">Authenticated with Google!</p>
            <p className="text-xs text-emerald-700">Redirecting to your session...</p>
          </div>
        ) : (
          <div className="space-y-3">
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold py-3 px-4 rounded-2xl shadow-sm transition-all flex items-center justify-center space-x-3 text-xs disabled:opacity-50"
            >
              {isLoading ? (
                <span>Connecting to Google...</span>
              ) : (
                <>
                  {/* Official Google Icon SVG */}
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-slate-400">
              Protected by Supabase OAuth 2.0 SSL Security
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
