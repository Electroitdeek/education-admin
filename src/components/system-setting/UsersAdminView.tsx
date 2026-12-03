'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Plus, RefreshCw, Save, Trash2, Users, Link2, ShieldCheck, Building2 } from 'lucide-react';
import { authFetch } from '@/lib/api';
import type { RoleItem } from '@/components/system-setting/RolesPermissionView';
import type { InstitutionRow } from '@/components/system-setting/InstitutionsAdminView';
import type { AdminUser } from '@/components/auth/AdminLoginView';
import { isInstitutionCreatorUser, isPlatformRoleName } from '@/lib/permissions';

type UserRow = {
  _id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  isActive?: boolean;
  linkedStudentAdmissionNos?: string[];
  institutionId?: string | null;
};

interface UsersAdminViewProps {
  onOpenRoles?: () => void;
  currentUser?: AdminUser | null;
  initialInstitutionId?: string;
}

export default function UsersAdminView({
  onOpenRoles,
  currentUser = null,
  initialInstitutionId = '',
}: UsersAdminViewProps) {
  const isSuper = isInstitutionCreatorUser(currentUser);
  const lockedInstitutionId = !isSuper ? currentUser?.institutionId || '' : '';

  const [rows, setRows] = useState<UserRow[]>([]);
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [institutions, setInstitutions] = useState<InstitutionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [institutionFilter, setInstitutionFilter] = useState(
    lockedInstitutionId || initialInstitutionId || 'All',
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Teacher',
    phone: '',
    password: '',
    isActive: true,
    linkedStudentAdmissionNos: '',
    institutionId: lockedInstitutionId || initialInstitutionId || '',
  });

  const roleOptions = useMemo(() => {
    const names = roles
      .map((r) => r.name)
      .filter((name) => !isPlatformRoleName(name));
    return names.length ? names : ['Teacher', 'Admin', 'Parent', 'Student'];
  }, [roles]);

  const institutionMap = useMemo(() => {
    const map = new Map<string, InstitutionRow>();
    institutions.forEach((i) => map.set(i._id, i));
    return map;
  }, [institutions]);

  const selectedRoleMeta = useMemo(
    () => roles.find((r) => r.name === form.role) || null,
    [roles, form.role],
  );

  const needsChildLink = useMemo(
    () => form.role === 'Parent' || form.role === 'Student',
    [form.role],
  );

  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      if (roleFilter !== 'All' && r.role !== roleFilter) return false;
      if (isSuper && institutionFilter !== 'All') {
        if (String(r.institutionId || '') !== String(institutionFilter)) return false;
      }
      return true;
    });
  }, [rows, roleFilter, institutionFilter, isSuper]);

  const roleStats = useMemo(() => {
    const map = new Map<string, number>();
    filteredRows.forEach((r) => map.set(r.role, (map.get(r.role) || 0) + 1));
    return roleOptions.map((name) => ({
      name,
      count: map.get(name) || 0,
      visibleModules:
        roles.find((r) => r.name === name)?.permissions?.filter((p) => p.canView).length || 0,
    }));
  }, [filteredRows, roleOptions, roles]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const query =
        isSuper && institutionFilter && institutionFilter !== 'All'
          ? `?institutionId=${encodeURIComponent(institutionFilter)}`
          : '';
      const roleScopeId =
        lockedInstitutionId ||
        (institutionFilter && institutionFilter !== 'All'
          ? institutionFilter
          : form.institutionId || '');
      const rolesQuery = roleScopeId
        ? `?institutionId=${encodeURIComponent(roleScopeId)}`
        : '';
      const requests: Promise<Response>[] = [authFetch(`/users${query}`)];
      if (isSuper) requests.push(authFetch('/institutions'));
      if (rolesQuery) requests.push(authFetch(`/roles${rolesQuery}`));

      const responses = await Promise.all(requests);
      const usersRes = responses[0];
      const institutionsRes = isSuper ? responses[1] : undefined;
      const rolesRes = rolesQuery
        ? responses[isSuper ? 2 : 1]
        : undefined;
      if (!usersRes.ok) {
        const err = await usersRes.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to load users');
      }
      const usersData = await usersRes.json();
      setRows(Array.isArray(usersData) ? usersData : []);

      if (rolesRes?.ok) {
        const rolesData: RoleItem[] = await rolesRes.json();
        setRoles(Array.isArray(rolesData) ? rolesData : []);
        setForm((p) => {
          const allowed = (rolesData || [])
            .map((r) => r.name)
            .filter((name) => !isPlatformRoleName(name));
          if (allowed.length && !allowed.includes(p.role)) {
            return { ...p, role: allowed.find((n) => n === 'Teacher') || allowed[0] };
          }
          return p;
        });
      } else if (!rolesQuery) {
        setRoles([]);
      }

      if (institutionsRes?.ok) {
        const data = await institutionsRes.json();
        setInstitutions(Array.isArray(data) ? data : []);
      } else if (!isSuper && currentUser?.institutionId) {
        setInstitutions([
          {
            _id: currentUser.institutionId,
            name: currentUser.institutionName || 'My Institution',
            code: currentUser.institutionCode || '',
            type: currentUser.institutionType || 'college',
          },
        ]);
      }
    } catch (e: any) {
      setError(e?.message || 'Unable to load users');
    } finally {
      setLoading(false);
    }
  }, [isSuper, institutionFilter, currentUser, lockedInstitutionId, form.institutionId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (lockedInstitutionId) {
      setInstitutionFilter(lockedInstitutionId);
      setForm((p) => ({ ...p, institutionId: lockedInstitutionId }));
    }
  }, [lockedInstitutionId]);

  useEffect(() => {
    if (initialInstitutionId && isSuper) {
      setInstitutionFilter(initialInstitutionId);
      setForm((p) => ({ ...p, institutionId: initialInstitutionId }));
    }
  }, [initialInstitutionId, isSuper]);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: '',
      email: '',
      role: roleOptions.includes('Teacher') ? 'Teacher' : roleOptions[0] || 'Teacher',
      phone: '',
      password: '',
      isActive: true,
      linkedStudentAdmissionNos: '',
      institutionId:
        lockedInstitutionId ||
        (institutionFilter !== 'All' ? institutionFilter : '') ||
        initialInstitutionId ||
        '',
    });
  };

  const startEdit = (row: UserRow) => {
    setEditingId(row._id);
    setForm({
      name: row.name || '',
      email: row.email || '',
      role: row.role || 'Teacher',
      phone: row.phone || '',
      password: '',
      isActive: row.isActive !== false,
      linkedStudentAdmissionNos: (row.linkedStudentAdmissionNos || []).join(', '),
      institutionId: row.institutionId ? String(row.institutionId) : lockedInstitutionId || '',
    });
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const linked = form.linkedStudentAdmissionNos
        .split(/[,\n]/)
        .map((v) => v.trim())
        .filter(Boolean);

      const platformRole = isPlatformRoleName(form.role);
      const institutionId = platformRole
        ? null
        : lockedInstitutionId || form.institutionId || null;

      if (!platformRole && !institutionId) {
        throw new Error('Select a school/college for this user');
      }

      const payload: Record<string, any> = {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        role: form.role,
        phone: form.phone.trim(),
        isActive: form.isActive,
        linkedStudentAdmissionNos: linked,
        institutionId,
      };
      if (form.password.trim()) payload.password = form.password.trim();

      const res = await authFetch(editingId ? `/users/${editingId}` : '/users', {
        method: editingId ? 'PATCH' : 'POST',
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Save failed');
      }
      resetForm();
      await load();
    } catch (err: any) {
      setError(err?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this user account?')) return;
    const res = await authFetch(`/users/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setError(err.message || 'Delete failed');
      return;
    }
    if (editingId === id) resetForm();
    await load();
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Users className="h-5 w-5 text-[#fe4f29]" />
              User Accounts by Type
            </h2>
            <p className="text-sm text-slate-700 mt-1 font-medium">
              {isSuper
                ? 'Create institution Admins and platform users across all schools/colleges.'
                : `Create Teachers, Staff, Parents, and other user types for ${
                    currentUser?.institutionName || 'your school/college'
                  }.`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onOpenRoles && (
              <button
                type="button"
                onClick={onOpenRoles}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#ffd5cb] bg-[#fff7f4] text-xs font-semibold text-[#c9341c]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Edit Role Permissions
              </button>
            )}
            <button
              type="button"
              onClick={load}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
          </div>
        </div>

        {isSuper && (
          <div className="mt-4">
            <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-[#fe4f29]" />
              Filter by School / College
            </label>
            <select
              value={institutionFilter}
              onChange={(e) => setInstitutionFilter(e.target.value)}
              className="mt-1 w-full md:w-80 rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="All">All institutions</option>
              {institutions.map((inst) => (
                <option key={inst._id} value={inst._id}>
                  {inst.name} ({inst.type})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setRoleFilter('All')}
            className={`rounded-xl border px-3 py-2 text-left transition ${
              roleFilter === 'All'
                ? 'border-[#fe4f29] bg-[#fff1ed]'
                : 'border-slate-200 bg-slate-50 hover:bg-white'
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-600">All Types</p>
            <p className="text-sm font-extrabold text-slate-900">{filteredRows.length} users</p>
          </button>
          {roleStats.map((stat) => (
            <button
              key={stat.name}
              type="button"
              onClick={() => setRoleFilter(stat.name)}
              className={`rounded-xl border px-3 py-2 text-left transition ${
                roleFilter === stat.name
                  ? 'border-[#fe4f29] bg-[#fff1ed]'
                  : 'border-slate-200 bg-slate-50 hover:bg-white'
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-600 truncate">
                {stat.name}
              </p>
              <p className="text-sm font-extrabold text-slate-900">
                {stat.count} user{stat.count === 1 ? '' : 's'}
              </p>
              <p className="text-[10px] font-medium text-slate-600">
                {stat.visibleModules} modules visible
              </p>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <form onSubmit={save} className="xl:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900">
            {editingId ? 'Edit User' : 'Add User'}
          </h3>
          <div>
            <label className="text-xs font-semibold text-slate-700">Full Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">User Type (Role)</label>
            <select
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              {roleOptions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            {selectedRoleMeta && (
              <p className="mt-1.5 text-[11px] text-slate-600 font-medium">
                {selectedRoleMeta.permissions?.filter((p) => p.canView).length || 0} modules
                visible · {selectedRoleMeta.description || 'No description'}
              </p>
            )}
          </div>

          {isSuper && !isPlatformRoleName(form.role) && (
            <div>
              <label className="text-xs font-semibold text-slate-700">School / College</label>
              <select
                required
                value={form.institutionId}
                onChange={(e) => setForm((p) => ({ ...p, institutionId: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="">Select institution</option>
                {institutions.map((inst) => (
                  <option key={inst._id} value={inst._id}>
                    {inst.name} ({inst.type})
                  </option>
                ))}
              </select>
            </div>
          )}

          {!isSuper && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
              Users are created under{' '}
              <span className="font-bold text-slate-900">
                {currentUser?.institutionName || 'your school/college'}
              </span>
              .
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-700">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              placeholder="Used to auto-match parent/guardian contacts"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Password {editingId ? '(leave blank to keep)' : ''}
            </label>
            <input
              type="text"
              required={!editingId}
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          {needsChildLink && (
            <div className="rounded-xl border border-[#ffd5cb] bg-[#fff7f4] p-3 space-y-2">
              <p className="text-xs font-bold text-[#c9341c] flex items-center gap-1.5">
                <Link2 className="h-3.5 w-3.5" />
                Linked Child Admission Nos
              </p>
              <textarea
                value={form.linkedStudentAdmissionNos}
                onChange={(e) =>
                  setForm((p) => ({ ...p, linkedStudentAdmissionNos: e.target.value }))
                }
                rows={3}
                className="w-full rounded-xl border border-[#ffd5cb] px-3 py-2 text-sm"
                placeholder="GIN-BSCN-2025-001, GIN-GNM-2025-014"
              />
              <p className="text-[11px] text-slate-700 font-medium">
                Required for Parent/Student. They can only view these students&apos; details and fees.
              </p>
            </div>
          )}

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
            />
            Active account
          </label>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#fe4f29] text-white text-xs font-semibold disabled:opacity-60"
            >
              {editingId ? <Save className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {saving ? 'Saving...' : editingId ? 'Update User' : 'Create User'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="xl:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm overflow-auto">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              {roleFilter === 'All' ? 'All Users' : `${roleFilter} Users`}
            </h3>
            <span className="text-xs font-semibold text-slate-600">
              {filteredRows.length} account(s)
            </span>
          </div>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-slate-600 border-b border-slate-100">
                <th className="py-2 pr-3">Name</th>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">User Type</th>
                {isSuper && <th className="py-2 pr-3">Institution</th>}
                <th className="py-2 pr-3">Linked Children</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={isSuper ? 7 : 6} className="py-8 text-center text-slate-600">
                    Loading users...
                  </td>
                </tr>
              ) : filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={isSuper ? 7 : 6} className="py-8 text-center text-slate-600">
                    No users found for this filter.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const inst = row.institutionId
                    ? institutionMap.get(String(row.institutionId))
                    : null;
                  return (
                    <tr key={row._id} className="border-b border-slate-50 align-top">
                      <td className="py-3 pr-3 font-semibold text-slate-900">{row.name}</td>
                      <td className="py-3 pr-3 text-slate-700">{row.email}</td>
                      <td className="py-3 pr-3">
                        <span className="inline-flex rounded-lg bg-[#fff1ed] px-2 py-0.5 text-[11px] font-bold text-[#c9341c]">
                          {row.role}
                        </span>
                      </td>
                      {isSuper && (
                        <td className="py-3 pr-3 text-xs text-slate-700 font-medium">
                          {isPlatformRoleName(row.role)
                            ? 'Platform'
                            : inst?.name || (row.institutionId ? String(row.institutionId) : '—')}
                        </td>
                      )}
                      <td className="py-3 pr-3 text-xs text-slate-700 font-medium">
                        {(row.linkedStudentAdmissionNos || []).join(', ') || '—'}
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`text-[11px] font-bold ${
                            row.isActive === false ? 'text-rose-700' : 'text-emerald-700'
                          }`}
                        >
                          {row.isActive === false ? 'Inactive' : 'Active'}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => startEdit(row)}
                            className="text-xs font-semibold text-[#fe4f29] hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(row._id)}
                            className="text-xs font-semibold text-rose-600 hover:underline inline-flex items-center gap-1"
                          >
                            <Trash2 className="h-3 w-3" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
