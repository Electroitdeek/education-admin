import { AdminUser } from '@/components/auth/AdminLoginView';

export type PermissionAction = 'view' | 'add' | 'edit' | 'delete';

/** System Setting children campus Admin should not see. */
export const CAMPUS_HIDDEN_SETTING_CHILDREN = new Set(['set-institutions']);

function normalizeRoleName(role?: string | null): string {
  return String(role || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

/** System Admin, System Admin Manager, and Super Admin — full platform admin panel. */
export function isInstitutionCreatorUser(user: AdminUser | null | undefined): boolean {
  const role = normalizeRoleName(user?.role);
  return (
    role === 'super admin' ||
    role === 'system admin' ||
    role === 'systemadmin' ||
    role === 'system admin manager'
  );
}

export function isPlatformRoleName(role?: string | null): boolean {
  return isInstitutionCreatorUser({ role: role || '' } as AdminUser);
}

export function isSuperAdminUser(user: AdminUser | null | undefined): boolean {
  return normalizeRoleName(user?.role) === 'super admin';
}

export function isInstitutionAdminUser(user: AdminUser | null | undefined): boolean {
  return normalizeRoleName(user?.role) === 'admin';
}

export function isCampusOperator(user: AdminUser | null | undefined): boolean {
  if (!user) return false;
  return !isInstitutionCreatorUser(user);
}

export function getDefaultLandingView(user: AdminUser | null | undefined): string {
  if (isInstitutionCreatorUser(user)) return 'set-institutions';
  const role = normalizeRoleName(user?.role);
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
 * Platform admins = complete admin panel across schools/colleges.
 * Campus Admin = full operations for their own school/college only.
 * Other roles = permission matrix for their campus.
 */
export function hasPermission(
  user: AdminUser | null | undefined,
  moduleKey: string,
  action: PermissionAction = 'view',
): boolean {
  if (!user) return false;

  if (isInstitutionCreatorUser(user)) {
    return true;
  }

  if (isInstitutionAdminUser(user)) {
    // Campus Admin manages own campus; not platform subscription billing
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

  if (isInstitutionCreatorUser(user)) {
    return (
      menuName === 'Schools & Colleges' ||
      menuName === 'Subscription' ||
      menuName === 'System Setting'
    );
  }

  // Campus users never see platform-only Schools & Colleges top menu
  if (menuName === 'Schools & Colleges') return false;

  const moduleKey =
    menuName === 'Other programs'
      ? 'other-programs'
      : menuName === 'Report'
        ? 'reports'
        : undefined;

  if (moduleKey) {
    return hasPermission(user, moduleKey, 'view');
  }

  return true;
}

export function canViewMenuChild(
  user: AdminUser | null | undefined,
  menuName: string,
  childId: string,
): boolean {
  if (!user) return false;

  if (isInstitutionCreatorUser(user)) {
    if (menuName === 'System Setting') {
      const allowed = user.systemSettingChildren;
      if (Array.isArray(allowed) && allowed.length > 0) {
        return allowed.includes(childId);
      }
      // Platform fallback — no Schools & Colleges duplicates under System Setting
      return ![
        'set-institutions',
        'set-logins',
        'set-roles',
        'set-users',
      ].includes(childId);
    }
    return true;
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
  const role = normalizeRoleName(user?.role);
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
