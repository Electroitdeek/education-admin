import type { AdminUser } from '@/components/auth/AdminLoginView';
import {
  hasPermission,
  isChildScopedUser,
  isInstitutionAdminUser,
  isInstitutionCreatorUser,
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

/** Explicit submenu allow-lists for restricted campus roles. `*` = all children of that menu. */
const ROLE_SUBMENU_ALLOW: Record<string, Record<string, string[] | '*'>> = {
  Parent: {
    'Student Info': ['student-details'],
    Attendance: ['attendance-report'],
    Academics: ['class-timetable', 'daily-timetable'],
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

const CAMPUS_ADMIN_HIDDEN_MENUS = new Set(['Schools & Colleges', 'Subscription']);

const CAMPUS_ADMIN_SYSTEM_CHILDREN_HIDDEN = new Set(['set-institutions']);

/** Platform admins manage institutions/users — not day-to-day campus ops menus. */
const PLATFORM_ADMIN_MENUS = new Set(['Schools & Colleges', 'Subscription', 'System Setting']);

/** Fallback System Setting children when login payload has none yet. */
const PLATFORM_SS_FALLBACK = [
  'set-payment',
  'set-firebase',
  'set-front-cms',
  'set-backup',
  'set-configurations',
  'set-meta-data',
  'set-language',
];

const CAMPUS_ADMIN_SS_FALLBACK = [
  'set-general',
  'set-custom-columns',
  'set-document-master',
  'set-meta-data',
  'set-language',
  'set-session',
  'set-institute-times',
  'set-referral',
  'set-template',
  'set-staff-slots',
  'set-communication',
  'set-biometric',
  'set-payment',
  'set-student-delete',
  'set-remove-session',
  'set-logins',
  'set-roles',
  'set-backup',
  'set-disabled-status',
  'set-users',
  'set-configurations',
  'set-student-privilege',
  'set-staff-privilege',
];

const STAFF_SS_FALLBACK: Record<string, string[]> = {
  Teacher: ['set-session', 'set-staff-slots', 'set-communication'],
  Accountant: ['set-payment', 'set-configurations'],
  Receptionist: ['set-communication', 'set-general'],
  Librarian: ['set-general'],
  'Transport Manager': ['set-general', 'set-communication'],
  'Hostel Warden': ['set-general', 'set-communication', 'set-session'],
  'Exam Controller': ['set-session', 'set-configurations'],
  'Medical Officer': ['set-general', 'set-communication'],
};

function roleKey(user: AdminUser | null | undefined): string {
  return (user?.role || '').trim();
}

function systemSettingChildrenFor(user: AdminUser | null | undefined): string[] {
  if (!user) return [];
  if (Array.isArray(user.systemSettingChildren)) {
    return user.systemSettingChildren;
  }
  if (isInstitutionCreatorUser(user)) return PLATFORM_SS_FALLBACK;
  if (isInstitutionAdminUser(user)) return CAMPUS_ADMIN_SS_FALLBACK;
  const role = roleKey(user);
  if (role === 'Parent' || role === 'Student') return [];
  return STAFF_SS_FALLBACK[role] || [];
}

function allowedMenusForRole(
  user: AdminUser | null | undefined,
): Set<string> | 'platform' | 'all-campus' {
  if (!user) return new Set();
  // Super Admin / System Admin / System Admin Manager → platform panel only
  if (isInstitutionCreatorUser(user)) return 'platform';
  // School/college Admin → campus modules for their institution only
  if (isInstitutionAdminUser(user)) return 'all-campus';

  const role = roleKey(user);

  if (ROLE_SUBMENU_ALLOW[role]) {
    const menus = new Set(Object.keys(ROLE_SUBMENU_ALLOW[role]));
    if (systemSettingChildrenFor(user).length > 0) {
      menus.add('System Setting');
    }
    return menus;
  }

  const allowed = new Set<string>();
  for (const [menuName, moduleKey] of Object.entries(MENU_MODULE_MAP)) {
    if (menuName === 'Schools & Colleges') continue;
    if (hasPermission(user, moduleKey, 'view')) {
      allowed.add(menuName);
    }
  }
  if (systemSettingChildrenFor(user).length > 0) {
    allowed.add('System Setting');
  }
  return allowed;
}

function childAllowed(
  user: AdminUser | null | undefined,
  menuName: string,
  childId: string,
): boolean {
  if (!user) return false;

  // System Setting children are always role-specific (from DB / fallbacks).
  if (menuName === 'System Setting') {
    if (CAMPUS_ADMIN_SYSTEM_CHILDREN_HIDDEN.has(childId) && !isInstitutionCreatorUser(user)) {
      return false;
    }
    const allowed = systemSettingChildrenFor(user);
    return allowed.includes(childId);
  }

  if (isInstitutionCreatorUser(user)) {
    return true;
  }

  if (isInstitutionAdminUser(user)) {
    return true;
  }

  if (isChildScopedUser(user) && menuName === 'System Setting') return false;

  const role = roleKey(user);
  const allow = ROLE_SUBMENU_ALLOW[role]?.[menuName];
  if (allow) {
    return allow === '*' || allow.includes(childId);
  }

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

      if (allowedMenus === 'platform') {
        if (!PLATFORM_ADMIN_MENUS.has(item.name)) return false;
      } else if (allowedMenus === 'all-campus') {
        if (CAMPUS_ADMIN_HIDDEN_MENUS.has(item.name)) return false;
      } else if (!allowedMenus.has(item.name)) {
        return false;
      }

      const modKey = MENU_MODULE_MAP[item.name];
      if (
        modKey &&
        item.name !== 'Schools & Colleges' &&
        allowedMenus !== 'platform' &&
        allowedMenus !== 'all-campus'
      ) {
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
    return !isChildScopedUser(user);
  }
  if (isInstitutionCreatorUser(user) && viewId === 'set-institutions') return true;

  const filtered = filterMenusForUser(menus, user);
  return filtered.some((m) => m.children.some((c) => c.id === viewId));
}

export function firstAllowedView(
  user: AdminUser | null | undefined,
  menus: MenuItem[],
): string {
  if (!user) return 'dashboard';
  if (isInstitutionCreatorUser(user)) return 'set-institutions';

  const filtered = filterMenusForUser(menus, user);
  if (filtered[0]?.children?.[0]?.id) return filtered[0].children[0].id;
  return 'dashboard';
}
