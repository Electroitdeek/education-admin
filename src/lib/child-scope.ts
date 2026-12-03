import type { AdminUser } from '@/components/auth/AdminLoginView';
import { getLinkedAdmissionNos, isChildScopedUser } from '@/lib/permissions';

/** Keep only rows that belong to the signed-in Parent/Student linked children. */
export function filterByLinkedAdmissionNo<T extends Record<string, any>>(
  user: AdminUser | null | undefined,
  rows: T[],
  field: string = 'admissionNo',
): T[] {
  if (!isChildScopedUser(user)) return rows;
  const linked = new Set(getLinkedAdmissionNos(user).map((v) => v.toLowerCase()));
  if (!linked.size) return [];
  return rows.filter((row) => {
    const value = String(row?.[field] || '').trim().toLowerCase();
    return !!value && linked.has(value);
  });
}

export function matchesLinkedStudentName(
  user: AdminUser | null | undefined,
  name?: string | null,
): boolean {
  if (!isChildScopedUser(user)) return true;
  const linked = getLinkedAdmissionNos(user);
  if (!linked.length) return false;
  // Name matching is a fallback when admissionNo is missing on a record.
  // Prefer admissionNo filtering whenever available.
  const n = String(name || '').trim().toLowerCase();
  if (!n) return false;
  const display = String(user?.name || '')
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .trim()
    .toLowerCase();
  // Parents should not match by their own name; leave name matching to API scope.
  return false;
}
