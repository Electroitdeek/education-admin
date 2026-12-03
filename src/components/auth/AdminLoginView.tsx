'use client';

import React, { useMemo, useState } from 'react';
import { Lock, Mail, Eye, EyeOff, LogIn, AlertCircle, ShieldCheck } from 'lucide-react';
import { API_BASE } from '@/components/shared/ErpCrudView';
import type { ModulePermission } from '@/components/system-setting/RolesPermissionView';
import { DEMO_USER_TYPE_LOGINS } from '@/lib/demo-logins';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  institutionId?: string | null;
  institutionName?: string;
  institutionType?: 'school' | 'college' | null;
  institutionCode?: string;
  linkedStudentAdmissionNos?: string[];
  permissions?: ModulePermission[];
  /** System Setting page ids allowed for this role (from DB). */
  systemSettingChildren?: string[];
}

interface AdminLoginViewProps {
  onLoginSuccess: (user: AdminUser, token: string) => void;
}

export default function AdminLoginView({ onLoginSuccess }: AdminLoginViewProps) {
  const [email, setEmail] = useState('admin@einopas.edu.in');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAllLogins, setShowAllLogins] = useState(false);

  const loginRows = useMemo(() => DEMO_USER_TYPE_LOGINS, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || 'Invalid email or password');
      }
      localStorage.setItem('ginopas_admin_token', data.token);
      localStorage.setItem('ginopas_admin_user', JSON.stringify(data.user));
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      setError(err?.message || 'Unable to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center p-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#fe4f29]/20 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-[#2563eb]/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#fe4f29]/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-[420px] animate-fade-up">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-[0_10px_30px_rgba(254,79,41,0.18)] ring-1 ring-[#fe4f29]/15">
            <svg viewBox="0 0 100 100" className="h-9 w-9" aria-hidden>
              <circle cx="50" cy="50" r="45" fill="#fe4f29" opacity="0.12" />
              <path
                d="M50 18L53 30L50 26L47 30Z M32 26L39 34L36 31L34 35Z M68 26L66 35L64 31L61 34Z"
                fill="#fe4f29"
              />
              <circle cx="50" cy="54" r="16" fill="#fe4f29" />
              <path
                d="M34 62C40 54 46 58 50 64C54 58 60 54 66 62C60 68 54 68 50 66C46 68 40 68 34 62Z"
                fill="#2563eb"
              />
            </svg>
          </div>
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#fe4f29]">
            Electro Institute ERP
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
            Admin Sign In
          </h1>
          <p className="mt-1 text-sm text-slate-600 font-medium">
            Secure access to EINOPAS college operations
          </p>
        </div>

        <div className="rounded-[24px] border border-white/70 bg-white/90 p-6 md:p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1ed] text-[#fe4f29]">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#1a1a1a]">Welcome back</h2>
              <p className="text-xs text-slate-600 font-medium">Enter your credentials to continue</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1a1a1a]">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@einopas.edu.in"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1a1a1a] outline-none transition focus:border-[#fe4f29] focus:ring-2 focus:ring-[rgba(254,79,41,0.22)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1a1a1a]">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm text-[#1a1a1a] outline-none transition focus:border-[#fe4f29] focus:ring-2 focus:ring-[rgba(254,79,41,0.22)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="erp-btn-primary flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-5 border-t border-slate-100 pt-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold text-slate-800">User types — login details</p>
              <button
                type="button"
                onClick={() => setShowAllLogins((v) => !v)}
                className="text-[11px] font-semibold text-[#fe4f29] hover:underline"
              >
                {showAllLogins ? 'Hide' : 'Show all'}
              </button>
            </div>

            {!showAllLogins ? (
              <div className="space-y-1.5 text-[11px] text-slate-600 font-medium">
                <div className="flex items-center justify-between gap-2">
                  <span>
                    Super Admin:{' '}
                    <strong className="text-slate-900">admin@einopas.edu.in</strong> /{' '}
                    <strong className="text-slate-900">Admin@123</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('admin@einopas.edu.in');
                      setPassword('Admin@123');
                    }}
                    className="font-semibold text-[#fe4f29] hover:underline shrink-0"
                  >
                    Fill
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>
                    System Admin:{' '}
                    <strong className="text-slate-900">systemadmin@einopas.edu.in</strong> /{' '}
                    <strong className="text-slate-900">System@123</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('systemadmin@einopas.edu.in');
                      setPassword('System@123');
                    }}
                    className="font-semibold text-[#fe4f29] hover:underline shrink-0"
                  >
                    Fill
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-h-52 overflow-y-auto rounded-xl border border-slate-100 divide-y divide-slate-50">
                {loginRows.map((row) => (
                  <button
                    key={row.email}
                    type="button"
                    onClick={() => {
                      setEmail(row.email);
                      setPassword(row.password);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-[#fff7f4] transition"
                  >
                    <p className="text-[11px] font-bold text-[#c9341c]">{row.role}</p>
                    <p className="text-[11px] text-slate-800 font-semibold truncate">
                      {row.email} · {row.password}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 text-center text-[11px] text-slate-600 font-medium">
          Powered by Electro AI Lab design system
        </p>
      </div>
    </div>
  );
}
