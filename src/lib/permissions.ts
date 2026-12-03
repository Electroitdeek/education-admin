import { AdminUser } from '@/components/auth/AdminLoginView';

export type PermissionAction = 'view' | 'add' | 'edit' | 'delete';

/** Platform-only modules for Super Admin (manages schools/colleges). */
export const SUPER_ADMIN_MODULES = new Set([
  'system-setting',
  'subscription',
  'reports',
]);

/** System Setting child pages Super Admin can open. */
export const SUPER_ADMIN_SETTING_CHILDREN = new Set([
  'set-institutions',
  'set-logins',
  'set-roles',
  'set-users',
  'set-backup',
  'set-configurations',
  'set-general',
]);

/** System Setting children campus Admin should not see. */
export const CAMPUS_HIDDEN_SETTING_CHILDREN = new Set(['set-institutions']);

/** Top-level menus Super Admin is allowed to see. */
export const SUPER_ADMIN_MENUS = new Set([
  'Schools & Colleges',
  'System Setting',
  'Subscription',
  'Report',
]);

export function isSuperAdminUser(user: AdminUser | null | undefined): boolean {
  return (user?.role || '').toLowerCase() === 'super admin';
}

export function isInstitutionAdminUser(user: AdminUser | null | undefined): boolean {
  return (user?.role || '').toLowerCase() === 'admin';
}

export function isCampusOperator(user: AdminUser | null | undefined): boolean {
  if (!user) return false;
  return !isSuperAdminUser(user);
}

export function getDefaultLandingView(user: AdminUser | null | undefined): string {
  if (isSuperAdminUser(user)) return 'set-institutions';
  const role = (user?.role || '').toLowerCase();
  if (role === 'parent') return 'student-details';
  if (role === 'student') return 'student-details';
  if (role === 'teacher') return 'student-attendance';
  if (role === 'accountant') return 'collect-fee';
  if (role === 'receptionist') return 'admission-enquiry';
  if (role === 'librarian') return 'lib-books';
  if (role === 'transport manager') return 'trans-route-vehicle';
  if (role === 'hostel warden') return 'hostel-list';
  if (role === 'exam controller') return 'exam-list';
  if (role === 'medical officer') return 'student-details';
  return 'dashboard';
}

/**
 * Check if the given AdminUser has permission for a specific module and action.
 * Super Admin = platform operator (schools/colleges only).
 * Campus Admin = full campus operations (staff + students).
 * Other roles = permission matrix.
 */
export function hasPermission(
  user: AdminUser | null | undefined,
  moduleKey: string,
  action: PermissionAction = 'view',
): boolean {
  if (!user) return false;

  if (isSuperAdminUser(user)) {
    return SUPER_ADMIN_MODULES.has(moduleKey);
  }

  if (isInstitutionAdminUser(user)) {
    // Campus Admin manages staff/students/operations; not platform subscription billing
    if (moduleKey === 'subscription') return false;
    return true;
  }

  if (!user.permissions || !Array.isArray(user.permissions)) {
    return false;
  }

  const mod = user.permissions.find((p) => p.module === moduleKey);
  if (!mod) return false;

  // Parent/Student accounts are always read-only even if a role checkbox was left open
  if (
    (user.role === 'Parent' || user.role === 'Student') &&
    action !== 'view'
  ) {
    return false;
  }

  switch (action) {
    case 'view':
      return !!mod.canView;
    case 'add':
      return !!mod.canAdd;
    case 'edit':
      return !!mod.canEdit;
    case 'delete':
      return !!mod.canDelete;
    default:
      return false;
  }
}

export function canViewMenu(
  user: AdminUser | null | undefined,
  menuName: string,
): boolean {
  if (!user) return false;

  if (isSuperAdminUser(user)) {
    return SUPER_ADMIN_MENUS.has(menuName);
  }

  // Map menu label quirks
  const moduleKey =
    menuName === 'Other programs'
      ? 'other-programs'
      : menuName === 'Report'
        ? 'reports'
        : undefined;

  // Campus users never see platform-only Schools & Colleges top menu
  if (menuName === 'Schools & Colleges') return false;

  if (moduleKey) {
    return hasPermission(user, moduleKey, 'view');
  }

  // Fall through — caller also checks MENU_MODULE_MAP
  return true;
}

export function canViewMenuChild(
  user: AdminUser | null | undefined,
  menuName: string,
  childId: string,
): boolean {
  if (!user) return false;

  if (isSuperAdminUser(user)) {
    if (menuName === 'Schools & Colleges') {
      return ['set-institutions', 'set-logins', 'set-users', 'set-roles'].includes(childId);
    }
    if (menuName === 'System Setting') {
      return SUPER_ADMIN_SETTING_CHILDREN.has(childId);
    }
    if (menuName === 'Subscription') return true;
    if (menuName === 'Report') {
      return childId === 'rep-activity' || childId === 'rep-app-login';
    }
    return false;
  }

  // Campus roles: never manage institutions
  if (CAMPUS_HIDDEN_SETTING_CHILDREN.has(childId)) return false;

  // Parent/Student: hide staff/admin setting children
  if (isChildScopedUser(user) && menuName === 'System Setting') {
    return false;
  }

  return true;
}

export function isChildScopedUser(user: AdminUser | null | undefined): boolean {
  const role = (user?.role || '').toLowerCase();
  return role === 'parent' || role === 'student';
}

export function getLinkedAdmissionNos(user: AdminUser | null | undefined): string[] {
  return (user?.linkedStudentAdmissionNos || [])
    .map((v) => String(v).trim())
    .filter(Boolean);
}

export function canAccessAdmissionNo(
  user: AdminUser | null | undefined,
  admissionNo?: string | null,
): boolean {
  if (!user) return false;
  if (!isChildScopedUser(user)) return true;
  if (!admissionNo) return false;
  return getLinkedAdmissionNos(user).includes(admissionNo);
}
