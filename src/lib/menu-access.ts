import type { AdminUser } from '@/components/auth/AdminLoginView';
import {
  hasPermission,
  isChildScopedUser,
  isInstitutionAdminUser,
  isSuperAdminUser,
} from '@/lib/permissions';

export type MenuChild = { id: string; label: string };
export type MenuItem = {
  name: string;
  icon?: unknown;
  children: MenuChild[];
};

/** Maps sidebar menu labels → permission module keys */
export const MENU_MODULE_MAP: Record<string, string> = {
  'Schools & Colleges': 'system-setting',
  'Front Office': 'front-office',
  'Fees Collection': 'fees-collection',
  Income: 'income',
  Expense: 'expense',
  'Student Info': 'student-info',
  Attendance: 'attendance',
  Academics: 'academics',
  Examinations: 'examinations',
  'Online Exam': 'online-exam',
  'Online Class': 'online-class',
  'Question Paper': 'question-paper',
  'Other programs': 'other-programs',
  'Download Center': 'download-center',
  'Lesson Planner': 'lesson-planner',
  Assignment: 'assignment',
  Communicate: 'communicate',
  'Human Resource': 'human-resource',
  Inventory: 'inventory',
  Library: 'library',
  Transport: 'transport',
  Hostel: 'hostel',
  Certificate: 'certificate',
  'Consent Letter': 'consent-letter',
  'Digital Notice Board': 'digital-notice-board',
  'Student Wallet': 'student-wallet',
  'Bank Info': 'bank-info',
  Report: 'reports',
  'Front CMS': 'front-cms',
  Subscription: 'subscription',
  'System Setting': 'system-setting',
};

/** Explicit submenu allow-lists for restricted roles. `*` = all children of that menu. */
const ROLE_SUBMENU_ALLOW: Record<string, Record<string, string[] | '*'>> = {
  'Super Admin': {
    'Schools & Colleges': [
      'set-institutions',
      'set-logins',
      'set-users',
      'set-roles',
    ],
    'System Setting': [
      'set-institutions',
      'set-logins',
      'set-roles',
      'set-users',
      'set-backup',
      'set-configurations',
      'set-general',
    ],
    Subscription: '*',
    Report: ['rep-activity', 'rep-app-login'],
  },
  Parent: {
    'Student Info': ['student-details'],
    Attendance: ['attendance-report'],
    Academics: ['class-timetable', 'daily-timetable'],
    // Only scoped fee ledger (auth + admissionNo filter). Aggregate reports stay staff-only.
    'Fees Collection': ['collect-fee'],
    Examinations: ['report-card', 'admit-card'],
    Communicate: ['comm-notice'],
  },
  Student: {
    'Student Info': ['student-details'],
    Attendance: ['attendance-report'],
    Academics: ['class-timetable', 'daily-timetable', 'student-subjects'],
    Examinations: ['report-card', 'admit-card', 'exam-schedule'],
    'Online Exam': ['online-exam', 'online-exam-result'],
    'Online Class': ['online-class'],
    Assignment: ['assign-eval'],
    'Download Center': [
      'dc-assignments',
      'dc-study-material',
      'dc-syllabus',
      'dc-other',
      'dc-videos',
    ],
    'Fees Collection': ['collect-fee'],
    'Digital Notice Board': ['dnb-board'],
  },
  Teacher: {
    'Student Info': ['student-details', 'student-reports', 'batch'],
    Attendance: ['student-attendance', 'attendance-report', 'approve-leave'],
    Academics: '*',
    Examinations: '*',
    'Online Exam': '*',
    'Online Class': '*',
    'Question Paper': '*',
    'Lesson Planner': '*',
    Assignment: '*',
    'Download Center': '*',
    Communicate: ['comm-notice', 'comm-send'],
  },
  Accountant: {
    'Fees Collection': '*',
    Income: '*',
    Expense: '*',
    'Student Wallet': '*',
    'Bank Info': '*',
    'Student Info': ['student-details', 'student-reports'],
    Report: ['rep-transaction', 'rep-tally'],
  },
  Receptionist: {
    'Front Office': '*',
    'Student Info': [
      'student-admission',
      'online-admission',
      'student-details',
      'student-category',
      'batch',
    ],
    Communicate: '*',
    'Digital Notice Board': '*',
  },
  Librarian: {
    Library: '*',
    'Student Info': ['student-details'],
  },
  'Transport Manager': {
    Transport: '*',
    'Student Info': ['student-details'],
    'Human Resource': ['hr-staff'],
    Report: ['rep-activity'],
  },
  'Hostel Warden': {
    Hostel: '*',
    'Student Info': ['student-details', 'inactive-students'],
    Attendance: ['student-attendance', 'attendance-report'],
    Communicate: ['comm-notice', 'comm-send'],
  },
  'Exam Controller': {
    Examinations: '*',
    'Online Exam': '*',
    'Question Paper': '*',
    Academics: ['course', 'semester', 'subjects', 'subject-group'],
    'Student Info': ['student-details', 'student-reports', 'batch'],
    Report: ['rep-activity'],
  },
  'Medical Officer': {
    'Student Info': ['student-details', 'student-reports'],
    'Human Resource': ['hr-staff'],
    Communicate: ['comm-notice', 'comm-send'],
    'Front Office': ['visitors-book', 'gate-pass'],
  },
};

const SUPER_ADMIN_MENUS = new Set([
  'Schools & Colleges',
  'System Setting',
  'Subscription',
  'Report',
]);

const CAMPUS_ADMIN_HIDDEN_MENUS = new Set(['Schools & Colleges', 'Subscription']);

const CAMPUS_ADMIN_SYSTEM_CHILDREN_HIDDEN = new Set(['set-institutions']);

function roleKey(user: AdminUser | null | undefined): string {
  return (user?.role || '').trim();
}

function allowedMenusForRole(user: AdminUser | null | undefined): Set<string> | 'all-campus' {
  if (!user) return new Set();
  if (isSuperAdminUser(user)) return SUPER_ADMIN_MENUS;
  if (isInstitutionAdminUser(user)) return 'all-campus';

  const role = roleKey(user);

  // Prefer explicit role menu map (stable even if DB permissions are stale)
  if (ROLE_SUBMENU_ALLOW[role]) {
    return new Set(Object.keys(ROLE_SUBMENU_ALLOW[role]));
  }

  // Custom roles: build from permission matrix
  const allowed = new Set<string>();
  for (const [menuName, moduleKey] of Object.entries(MENU_MODULE_MAP)) {
    if (menuName === 'Schools & Colleges') continue;
    if (hasPermission(user, moduleKey, 'view')) {
      allowed.add(menuName);
    }
  }
  return allowed;
}

function childAllowed(
  user: AdminUser | null | undefined,
  menuName: string,
  childId: string,
): boolean {
  if (!user) return false;

  if (isSuperAdminUser(user)) {
    const allow = ROLE_SUBMENU_ALLOW['Super Admin']?.[menuName];
    if (!allow) return false;
    return allow === '*' || allow.includes(childId);
  }

  if (isInstitutionAdminUser(user)) {
    if (CAMPUS_ADMIN_SYSTEM_CHILDREN_HIDDEN.has(childId)) return false;
    return true;
  }

  // Parent/Student never see System Setting
  if (isChildScopedUser(user) && menuName === 'System Setting') return false;

  const role = roleKey(user);
  const allow = ROLE_SUBMENU_ALLOW[role]?.[menuName];
  if (allow) {
    return allow === '*' || allow.includes(childId);
  }

  // Roles without explicit submenu map: hide System Setting unless permission says so
  if (menuName === 'System Setting') {
    return hasPermission(user, 'system-setting', 'view');
  }

  // Default: if top-level module is visible, show all its children
  return true;
}

/**
 * Filter full menu tree to only menus/submenus the signed-in role may see.
 */
export function filterMenusForUser<T extends MenuItem>(
  menus: T[],
  user: AdminUser | null | undefined,
  searchTerm = '',
): T[] {
  if (!user) return [];

  const allowedMenus = allowedMenusForRole(user);
  const q = searchTerm.trim().toLowerCase();

  return menus
    .map((item) => {
      const children = (item.children || []).filter((child) =>
        childAllowed(user, item.name, child.id),
      );
      return { ...item, children };
    })
    .filter((item) => {
      if (item.children.length === 0) return false;

      if (allowedMenus === 'all-campus') {
        if (CAMPUS_ADMIN_HIDDEN_MENUS.has(item.name)) return false;
      } else if (!allowedMenus.has(item.name)) {
        return false;
      }

      // Double-check module permission (except dedicated Super Admin Schools menu)
      const modKey = MENU_MODULE_MAP[item.name];
      if (modKey && item.name !== 'Schools & Colleges') {
        if (!hasPermission(user, modKey, 'view')) return false;
      }

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.children.some((c) => c.label.toLowerCase().includes(q))
      );
    }) as T[];
}

/** True if the active view id is allowed for this user. */
export function canAccessView(
  user: AdminUser | null | undefined,
  viewId: string,
  menus: MenuItem[],
): boolean {
  if (!user) return false;
  if (viewId === 'dashboard') {
    return !isSuperAdminUser(user) && !isChildScopedUser(user);
  }
  if (isSuperAdminUser(user) && viewId === 'set-institutions') return true;

  const filtered = filterMenusForUser(menus, user);
  return filtered.some((m) => m.children.some((c) => c.id === viewId));
}

export function firstAllowedView(
  user: AdminUser | null | undefined,
  menus: MenuItem[],
): string {
  if (!user) return 'dashboard';
  if (isSuperAdminUser(user)) return 'set-institutions';

  const filtered = filterMenusForUser(menus, user);
  if (filtered[0]?.children?.[0]?.id) return filtered[0].children[0].id;
  return 'dashboard';
}
