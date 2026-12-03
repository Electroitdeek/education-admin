'use client';

import { useEffect, useState } from 'react';
import type { AdminUser } from '@/components/auth/AdminLoginView';

export function useAdminUser(): AdminUser | null {
  const [user, setUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem('ginopas_admin_user');
        setUser(raw ? (JSON.parse(raw) as AdminUser) : null);
      } catch {
        setUser(null);
      }
    };
    read();
    window.addEventListener('storage', read);
    return () => window.removeEventListener('storage', read);
  }, []);

  return user;
}
