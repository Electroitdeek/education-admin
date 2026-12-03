'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Check, KeyRound, Filter } from 'lucide-react';
import { DEMO_USER_TYPE_LOGINS } from '@/lib/demo-logins';
import type { AdminUser } from '@/components/auth/AdminLoginView';
import { isInstitutionCreatorUser } from '@/lib/permissions';

interface UserTypeLoginsViewProps {
  currentUser?: AdminUser | null;
}

export default function UserTypeLoginsView({ currentUser = null }: UserTypeLoginsViewProps) {
  const isSuper = isInstitutionCreatorUser(currentUser);
  const [roleFilter, setRoleFilter] = useState('All');
  const [copied, setCopied] = useState('');

  const rows = useMemo(() => {
    const list = isSuper
      ? DEMO_USER_TYPE_LOGINS
      : DEMO_USER_TYPE_LOGINS.filter((r) => r.scope === 'campus');
    if (roleFilter === 'All') return list;
    return list.filter((r) => r.role === roleFilter);
  }, [isSuper, roleFilter]);

  const roles = useMemo(() => {
    const set = new Set(
      (isSuper ? DEMO_USER_TYPE_LOGINS : DEMO_USER_TYPE_LOGINS.filter((r) => r.scope === 'campus')).map(
        (r) => r.role,
      ),
    );
    return ['All', ...Array.from(set)];
  }, [isSuper]);

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(''), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-[#fe4f29]" />
              User Types — Login Details
            </h2>
            <p className="text-sm text-slate-700 mt-1 font-medium">
              Demo credentials for every seeded user type. Use these to verify role menus and
              permissions.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800"
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r === 'All' ? 'All user types' : r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wide text-slate-600 border-b border-slate-100 bg-slate-50">
              <th className="py-3 px-4">User Type</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email / Login</th>
              <th className="py-3 px-4">Password</th>
              <th className="py-3 px-4">Scope</th>
              <th className="py-3 px-4">Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const emailKey = `e:${row.email}`;
              const passKey = `p:${row.email}`;
              return (
                <tr key={row.email} className="border-b border-slate-50 align-top">
                  <td className="py-3 px-4">
                    <span className="inline-flex rounded-lg bg-[#fff1ed] px-2 py-0.5 text-[11px] font-bold text-[#c9341c]">
                      {row.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{row.name}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-semibold text-slate-800">{row.email}</code>
                      <button
                        type="button"
                        onClick={() => copyText(row.email, emailKey)}
                        className="text-slate-500 hover:text-[#fe4f29]"
                        title="Copy email"
                      >
                        {copied === emailKey ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-bold text-slate-900">{row.password}</code>
                      <button
                        type="button"
                        onClick={() => copyText(row.password, passKey)}
                        className="text-slate-500 hover:text-[#fe4f29]"
                        title="Copy password"
                      >
                        {copied === passKey ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold text-slate-700 capitalize">
                    {row.scope}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 font-medium">
                    {row.notes || '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
