'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Building2, KeyRound, ShieldCheck, Users } from 'lucide-react';
import RolesPermissionView from '@/components/system-setting/RolesPermissionView';
import UsersAdminView from '@/components/system-setting/UsersAdminView';
import InstitutionsAdminView from '@/components/system-setting/InstitutionsAdminView';
import UserTypeLoginsView from '@/components/system-setting/UserTypeLoginsView';
import type { AdminUser } from '@/components/auth/AdminLoginView';
import { isInstitutionCreatorUser } from '@/lib/permissions';

type TabKey = 'institutions' | 'types' | 'users' | 'logins';

interface AccessManagementViewProps {
  initialTab?: TabKey;
  onNavigate?: (viewId: string) => void;
  currentUser?: AdminUser | null;
}

export default function AccessManagementView({
  initialTab,
  onNavigate,
  currentUser = null,
}: AccessManagementViewProps) {
  const isPlatformAdmin = isInstitutionCreatorUser(currentUser);
  const defaultTab: TabKey = initialTab || (isPlatformAdmin ? 'institutions' : 'logins');
  const [tab, setTab] = useState<TabKey>(defaultTab);
  const [focusInstitutionId, setFocusInstitutionId] = useState('');

  useEffect(() => {
    if (initialTab) setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!isPlatformAdmin && tab === 'institutions') {
      setTab('logins');
    }
  }, [isPlatformAdmin, tab]);

  const tabs = useMemo(() => {
    const items: Array<{
      key: TabKey;
      label: string;
      hint: string;
      icon: typeof Building2;
    }> = [];

    if (isPlatformAdmin) {
      items.push({
        key: 'institutions',
        label: 'Schools & Colleges',
        hint: 'Create and manage every school/college on the platform',
        icon: Building2,
      });
    }

    items.push(
      {
        key: 'logins',
        label: 'Login Details',
        hint: 'Email and password for every seeded user type',
        icon: KeyRound,
      },
      {
        key: 'types',
        label: 'User Types & Permissions',
        hint: isPlatformAdmin
          ? 'Define global permission matrices for every user type'
          : 'Review/adjust permission matrices your campus can assign',
        icon: ShieldCheck,
      },
      {
        key: 'users',
        label: 'User Accounts',
        hint: isPlatformAdmin
          ? 'Assign Admins and staff across all schools/colleges'
          : 'Create Teachers, Staff, Parents, Students and other types for your campus',
        icon: Users,
      },
    );

    return items;
  }, [isPlatformAdmin]);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#fe4f29]">
              Access Control
            </p>
            <h1 className="text-xl font-extrabold text-slate-900 mt-1">
              {isPlatformAdmin
                ? 'Complete Admin Panel — Schools, Colleges & User Types'
                : 'Campus User Types & Accounts'}
            </h1>
            <p className="text-sm text-slate-700 font-medium mt-1 max-w-3xl">
              {isPlatformAdmin
                ? 'System Admin and System Admin Manager manage the full admin panel across every school/college. Campus Admin and other roles stay limited to their own institution.'
                : `${currentUser?.institutionName || 'Your school/college'} can create multiple user types and assign permissions for campus operations only.`}
            </p>
          </div>

          <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-50 p-1 flex-wrap">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    active
                      ? 'bg-white text-[#c9341c] shadow-sm border border-[#ffd5cb]'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-600 font-medium">
          {tabs.find((t) => t.key === tab)?.hint}
        </p>
      </div>

      {tab === 'institutions' && isPlatformAdmin ? (
        <InstitutionsAdminView
          onOpenUsers={(institutionId) => {
            setFocusInstitutionId(institutionId);
            setTab('users');
          }}
        />
      ) : tab === 'logins' ? (
        <UserTypeLoginsView currentUser={currentUser} />
      ) : tab === 'types' ? (
        <RolesPermissionView
          currentUser={currentUser}
          onNavigate={(viewId) => {
            if (viewId === 'set-users') {
              setTab('users');
              return;
            }
            if (viewId === 'set-institutions') {
              setTab('institutions');
              return;
            }
            onNavigate?.(viewId);
          }}
        />
      ) : (
        <UsersAdminView
          currentUser={currentUser}
          initialInstitutionId={focusInstitutionId}
          onOpenRoles={() => setTab('types')}
        />
      )}
    </div>
  );
}
