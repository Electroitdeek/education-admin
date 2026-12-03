'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Building2,
  GraduationCap,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  School,
} from 'lucide-react';
import { authFetch } from '@/lib/api';

export type InstitutionRow = {
  _id: string;
  name: string;
  code: string;
  type: 'school' | 'college';
  address?: string;
  contactEmail?: string;
  phone?: string;
  city?: string;
  state?: string;
  isActive?: boolean;
  userCount?: number;
};

interface InstitutionsAdminViewProps {
  onOpenUsers?: (institutionId: string) => void;
}

const emptyForm = {
  name: '',
  code: '',
  type: 'college' as 'school' | 'college',
  address: '',
  contactEmail: '',
  phone: '',
  city: '',
  state: '',
  isActive: true,
  adminName: '',
  adminEmail: '',
  adminPassword: '',
  adminPhone: '',
};

export default function InstitutionsAdminView({ onOpenUsers }: InstitutionsAdminViewProps) {
  const [rows, setRows] = useState<InstitutionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [typeFilter, setTypeFilter] = useState<'All' | 'school' | 'college'>('All');

  const filtered = useMemo(() => {
    if (typeFilter === 'All') return rows;
    return rows.filter((r) => r.type === typeFilter);
  }, [rows, typeFilter]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await authFetch('/institutions');
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to load schools/colleges');
      }
      const data = await res.json();
      setRows(Array.isArray(data) ? data : []);
    } catch (e: any) {
      setError(e?.message || 'Unable to load institutions');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const startEdit = (row: InstitutionRow) => {
    setEditingId(row._id);
    setForm({
      name: row.name || '',
      code: row.code || '',
      type: row.type || 'college',
      address: row.address || '',
      contactEmail: row.contactEmail || '',
      phone: row.phone || '',
      city: row.city || '',
      state: row.state || '',
      isActive: row.isActive !== false,
      adminName: '',
      adminEmail: '',
      adminPassword: '',
      adminPhone: '',
    });
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload: Record<string, any> = {
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        type: form.type,
        address: form.address.trim(),
        contactEmail: form.contactEmail.trim().toLowerCase(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        isActive: form.isActive,
      };

      if (!editingId) {
        if (form.adminEmail.trim() && form.adminPassword.trim() && form.adminName.trim()) {
          payload.adminName = form.adminName.trim();
          payload.adminEmail = form.adminEmail.trim().toLowerCase();
          payload.adminPassword = form.adminPassword.trim();
          payload.adminPhone = form.adminPhone.trim();
        }
      }

      const res = await authFetch(editingId ? `/institutions/${editingId}` : '/institutions', {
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
    if (!confirm('Delete this school/college? Only empty institutions can be deleted.')) return;
    const res = await authFetch(`/institutions/${id}`, { method: 'DELETE' });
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
              <Building2 className="h-5 w-5 text-[#fe4f29]" />
              Schools & Colleges
            </h2>
            <p className="text-sm text-slate-700 mt-1 font-medium">
              System Admin and System Admin Manager manage every school/college from the complete
              admin panel. Each campus Admin then creates Teachers, Accountants, Parents, and other
              user types for that campus only.
            </p>
          </div>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>

        <div className="mt-4 inline-flex rounded-2xl border border-slate-200 bg-slate-50 p-1">
          {(['All', 'college', 'school'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTypeFilter(key)}
              className={`rounded-xl px-3 py-2 text-xs font-bold capitalize ${
                typeFilter === key
                  ? 'bg-white text-[#c9341c] shadow-sm border border-[#ffd5cb]'
                  : 'text-slate-700'
              }`}
            >
              {key === 'All' ? `All (${rows.length})` : `${key}s`}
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
        <form
          onSubmit={save}
          className="xl:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
        >
          <h3 className="text-sm font-bold text-slate-900">
            {editingId ? 'Edit Institution' : 'Add School / College'}
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-700">Institution Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              placeholder="Sunrise Public School"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">Code</label>
              <input
                required
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value.toUpperCase() }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                placeholder="SPS01"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Type</label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm((p) => ({ ...p, type: e.target.value as 'school' | 'college' }))
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="college">College</option>
                <option value="school">School</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">Contact Email</label>
            <input
              type="email"
              value={form.contactEmail}
              onChange={(e) => setForm((p) => ({ ...p, contactEmail: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">Address</label>
            <textarea
              value={form.address}
              onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              rows={2}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">City</label>
              <input
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">State</label>
              <input
                value={form.state}
                onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {!editingId && (
            <div className="rounded-xl border border-[#ffd5cb] bg-[#fff7f4] p-3 space-y-2">
              <p className="text-xs font-bold text-[#c9341c]">Optional first Admin login</p>
              <input
                value={form.adminName}
                onChange={(e) => setForm((p) => ({ ...p, adminName: e.target.value }))}
                className="w-full rounded-xl border border-[#ffd5cb] px-3 py-2 text-sm"
                placeholder="Admin full name"
              />
              <input
                type="email"
                value={form.adminEmail}
                onChange={(e) => setForm((p) => ({ ...p, adminEmail: e.target.value }))}
                className="w-full rounded-xl border border-[#ffd5cb] px-3 py-2 text-sm"
                placeholder="admin@school.edu"
              />
              <input
                value={form.adminPassword}
                onChange={(e) => setForm((p) => ({ ...p, adminPassword: e.target.value }))}
                className="w-full rounded-xl border border-[#ffd5cb] px-3 py-2 text-sm"
                placeholder="Temporary password"
              />
              <input
                value={form.adminPhone}
                onChange={(e) => setForm((p) => ({ ...p, adminPhone: e.target.value }))}
                className="w-full rounded-xl border border-[#ffd5cb] px-3 py-2 text-sm"
                placeholder="Phone (optional)"
              />
              <p className="text-[11px] text-slate-700 font-medium">
                That Admin can create Teachers, Staff, Parents, Students, and other user types for
                this campus.
              </p>
            </div>
          )}

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
            />
            Active institution
          </label>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#fe4f29] text-white text-xs font-semibold disabled:opacity-60"
            >
              {editingId ? <Save className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {saving ? 'Saving...' : editingId ? 'Update' : 'Create Institution'}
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
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-slate-600 border-b border-slate-100">
                <th className="py-2 pr-3">Institution</th>
                <th className="py-2 pr-3">Type</th>
                <th className="py-2 pr-3">Code</th>
                <th className="py-2 pr-3">Users</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-600">
                    Loading institutions...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-600">
                    No schools/colleges yet. Create the first one.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row._id} className="border-b border-slate-50 align-top">
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-slate-900">{row.name}</p>
                      <p className="text-xs text-slate-600 font-medium">
                        {[row.city, row.state].filter(Boolean).join(', ') || row.address || '—'}
                      </p>
                    </td>
                    <td className="py-3 pr-3">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#fff1ed] px-2 py-0.5 text-[11px] font-bold text-[#c9341c] capitalize">
                        {row.type === 'school' ? (
                          <School className="h-3 w-3" />
                        ) : (
                          <GraduationCap className="h-3 w-3" />
                        )}
                        {row.type}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-semibold text-slate-800">{row.code}</td>
                    <td className="py-3 pr-3 text-slate-700 font-medium">{row.userCount || 0}</td>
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
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(row)}
                          className="text-xs font-semibold text-[#fe4f29] hover:underline"
                        >
                          Edit
                        </button>
                        {onOpenUsers && (
                          <button
                            type="button"
                            onClick={() => onOpenUsers(row._id)}
                            className="text-xs font-semibold text-slate-700 hover:underline"
                          >
                            Manage Users
                          </button>
                        )}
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
