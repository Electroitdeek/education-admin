'use client';

import React, { useState, useEffect } from 'react';
import AdmissionEnquiryView from '@/components/front-office/AdmissionEnquiryView';
import VisitorsView from '@/components/front-office/VisitorsView';
import PostalDispatchView from '@/components/front-office/PostalDispatchView';
import PostalReceiveView from '@/components/front-office/PostalReceiveView';
import ComplainView from '@/components/front-office/ComplainView';
import SetupFrontOfficeView from '@/components/front-office/SetupFrontOfficeView';
import GatePassView from '@/components/front-office/GatePassView';
import FormView from '@/components/front-office/FormView';
import CollectFeeView from '@/components/fees-collection/CollectFeeView';
import PaymentReceiptView from '@/components/fees-collection/PaymentReceiptView';
import DemandNoticeView from '@/components/fees-collection/DemandNoticeView';
import FeesOpeningBalanceView from '@/components/fees-collection/FeesOpeningBalanceView';
import FeeDiscountView from '@/components/fees-collection/FeeDiscountView';
import FeeMasterView from '@/components/fees-collection/FeeMasterView';
import FeeGroupView from '@/components/fees-collection/FeeGroupView';
import FeesTypesView from '@/components/fees-collection/FeesTypesView';
import FeeFollowUpView from '@/components/fees-collection/FeeFollowUpView';
import ChequesView from '@/components/fees-collection/ChequesView';
import AdvancePaymentView from '@/components/fees-collection/AdvancePaymentView';
import OnlineAdmissionFeeView from '@/components/fees-collection/OnlineAdmissionFeeView';
import FeesReportsView from '@/components/fees-collection/FeesReportsView';
import AddIncomeView from '@/components/income/AddIncomeView';
import SearchIncomeView from '@/components/income/SearchIncomeView';
import IncomeHeadView from '@/components/income/IncomeHeadView';
import AddExpenseView from '@/components/expense/AddExpenseView';
import SearchExpenseView from '@/components/expense/SearchExpenseView';
import ExpenseHeadView from '@/components/expense/ExpenseHeadView';
import StudentDetailsView from '@/components/student-info/StudentDetailsView';
import StudentAdmissionView from '@/components/student-info/StudentAdmissionView';
import StudentCategoriesView from '@/components/student-info/StudentCategoriesView';
import StudentHouseView from '@/components/student-info/StudentHouseView';
import DisabledStudentsView from '@/components/student-info/DisabledStudentsView';
import OnlineAdmissionView from '@/components/student-info/OnlineAdmissionView';
import BatchView from '@/components/student-info/BatchView';
import StudentReferralView from '@/components/student-info/StudentReferralView';
import LinkSiblingsView from '@/components/student-info/LinkSiblingsView';
import StudentUpdateView from '@/components/student-info/StudentUpdateView';
import ImportExportStudentView from '@/components/student-info/ImportExportStudentView';
import StudentReportsView from '@/components/student-info/StudentReportsView';
import InactiveStudentsView from '@/components/student-info/InactiveStudentsView';
import StudentAttendanceView from '@/components/attendance/StudentAttendanceView';
import AttendanceReportView from '@/components/attendance/AttendanceReportView';
import ApproveLeaveView from '@/components/attendance/ApproveLeaveView';
import ClassTimetableView from '@/components/academics/ClassTimetableView';
import TeacherTimetableView from '@/components/academics/TeacherTimetableView';
import DailyTimetableView from '@/components/academics/DailyTimetableView';
import CoCurricularSubjectView from '@/components/academics/CoCurricularSubjectView';
import AssignClassTeacherView from '@/components/academics/AssignClassTeacherView';
import SubjectGroupView from '@/components/academics/SubjectGroupView';
import SubjectsView from '@/components/academics/SubjectsView';
import CourseView from '@/components/academics/CourseView';
import SemesterView from '@/components/academics/SemesterView';
import AdmissionConfigView from '@/components/academics/AdmissionConfigView';
import StudentSubjectsView from '@/components/academics/StudentSubjectsView';
import PromoteStudentsView from '@/components/academics/PromoteStudentsView';
import ExamGroupView from '@/components/examinations/ExamGroupView';
import TermListView from '@/components/examinations/TermListView';
import ExamListView from '@/components/examinations/ExamListView';
import ExamScheduleView from '@/components/examinations/ExamScheduleView';
import MarksRegisterView from '@/components/examinations/MarksRegisterView';
import MarksGradeView from '@/components/examinations/MarksGradeView';
import AdmitCardView from '@/components/examinations/AdmitCardView';
import CoCurricularGradeView from '@/components/examinations/CoCurricularGradeView';
import TeacherCommentView from '@/components/examinations/TeacherCommentView';
import DivisionView from '@/components/examinations/DivisionView';
import ExamAttendanceView from '@/components/examinations/ExamAttendanceView';
import ReportCardView from '@/components/examinations/ReportCardView';
import ExaminationReportsView from '@/components/examinations/ExaminationReportsView';
import OnlineExamListView from '@/components/online-exam/OnlineExamListView';
import QuestionBankView from '@/components/online-exam/QuestionBankView';
import OnlineExamResultView from '@/components/online-exam/OnlineExamResultView';
import { BATCH1_VIEW_IDS, Batch1ViewRenderer } from '@/components/batch1/Batch1Views';
import { BATCH2_VIEW_IDS, Batch2ViewRenderer } from '@/components/batch2/Batch2Views';
import { BATCH3_VIEW_IDS, Batch3ViewRenderer } from '@/components/batch3/Batch3Views';
import { BATCH4_VIEW_IDS, Batch4ViewRenderer } from '@/components/batch4/Batch4Views';
import { BATCH5_VIEW_IDS, Batch5ViewRenderer } from '@/components/batch5/Batch5Views';
import AccessManagementView from '@/components/system-setting/AccessManagementView';
import {
  isSuperAdminUser,
  isChildScopedUser,
  getDefaultLandingView,
} from '@/lib/permissions';
import {
  filterMenusForUser,
  canAccessView,
  firstAllowedView,
} from '@/lib/menu-access';
import AdminLoginView, { AdminUser } from '@/components/auth/AdminLoginView';
import { API_BASE } from '@/components/shared/ErpCrudView';
import {
  Menu,
  Search,
  Maximize2,
  LayoutDashboard,
  MessageSquare,
  Globe,
  Sun,
  Moon,
  Check,
  X,
  Shield,
  Bell,
  ChevronDown,
  ChevronRight,
  Briefcase,
  Wallet,
  Banknote,
  CreditCard,
  GraduationCap,
  CalendarCheck,
  RotateCw,
  Clock,
  Users,
  FileText,
  BookOpen,
  Award,
  Bus,
  Bed,
  Settings,
  Laptop,
  Video,
  FileSpreadsheet,
  Layers,
  Download,
  ClipboardList,
  FileCheck,
  Megaphone,
  Package,
  Library,
  FileSignature,
  Monitor,
  Landmark,
  BarChart3,
  LayoutGrid,
  Receipt,
  LogOut,
  Building2,
} from 'lucide-react';

// Custom SVG Illustrations matching the friendly 3D/flat ERP aesthetic
const HeadsetIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="72" rx="28" ry="8" fill="#F1F5F9" />
    <circle cx="50" cy="40" r="28" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
    <path
      d="M26 42C26 26.536 36.745 14 50 14C63.255 14 74 26.536 74 42"
      stroke="#E11D48"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <rect x="20" y="36" width="10" height="18" rx="5" fill="#E11D48" />
    <rect x="70" y="36" width="10" height="18" rx="5" fill="#E11D48" />
    <path
      d="M72 50C72 61 62 64 54 64H50"
      stroke="#0284C7"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <circle cx="48" cy="64" r="4.5" fill="#0284C7" />
    <circle cx="50" cy="33" r="3.5" fill="#0284C7" />
    <rect x="47" y="39" width="6" height="13" rx="3" fill="#0284C7" />
  </svg>
);

const FollowUpIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="72" rx="28" ry="8" fill="#F1F5F9" />
    {/* Left user */}
    <circle cx="34" cy="36" r="12" fill="#F59E0B" />
    <path d="M20 62C20 52 26 48 34 48C42 48 48 52 48 62" fill="#F59E0B" opacity="0.9" />
    {/* Center user */}
    <circle cx="56" cy="30" r="14" fill="#FBBF24" />
    <path d="M40 62C40 50 47 44 56 44C65 44 72 50 72 62" fill="#FBBF24" />
    {/* Plus badge */}
    <circle cx="68" cy="52" r="10" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M68 47V57M63 52H73" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const StudentIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="74" rx="28" ry="8" fill="#F1F5F9" />
    {/* Head & Face */}
    <circle cx="50" cy="40" r="14" fill="#FED7AA" />
    <path d="M43 32C45 30 55 30 57 32" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
    {/* Body with uniform */}
    <path d="M35 68C35 56 42 52 50 52C58 52 65 56 65 68" fill="#0284C7" />
    <path d="M47 52L50 63L53 52" fill="#FFFFFF" />
    <path d="M49 56L51 56L50 65Z" fill="#E11D48" />
    {/* Graduation Cap */}
    <path d="M30 26L50 17L70 26L50 34L30 26Z" fill="#1E293B" />
    <rect x="42" y="27" width="16" height="7" rx="3" fill="#0F172A" />
    <path d="M64 27V38" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="64" cy="39" r="2.5" fill="#F59E0B" />
    {/* Diploma book */}
    <rect x="25" y="58" width="14" height="10" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
    <path d="M29 60H35M29 63H34" stroke="#FFFFFF" strokeWidth="1.5" />
  </svg>
);

const PresenceIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="74" rx="28" ry="8" fill="#F1F5F9" />
    {/* Person */}
    <circle cx="48" cy="38" r="14" fill="#FED7AA" />
    <path d="M40 32C42 27 54 27 56 32" fill="#1E293B" />
    <path d="M34 68C34 54 40 50 48 50C56 50 62 54 62 68" fill="#0F766E" />
    <path d="M45 50L48 60L51 50" fill="#FFFFFF" />
    {/* ID / Check badge */}
    <rect x="60" y="44" width="16" height="22" rx="3" fill="#10B981" stroke="#047857" strokeWidth="1.5" />
    <circle cx="68" cy="51" r="3" fill="#FFFFFF" />
    <rect x="64" y="56" width="8" height="2" rx="1" fill="#FFFFFF" />
    <path d="M64 61L67 63L72 59" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const FeesIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="74" rx="28" ry="8" fill="#F1F5F9" />
    {/* Calendar */}
    <rect x="30" y="24" width="38" height="42" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
    <rect x="30" y="24" width="38" height="12" rx="6" fill="#0284C7" />
    <circle cx="38" cy="22" r="2.5" fill="#38BDF8" />
    <circle cx="60" cy="22" r="2.5" fill="#38BDF8" />
    {/* Dates grid */}
    <circle cx="40" cy="44" r="2" fill="#CBD5E1" />
    <circle cx="49" cy="44" r="2" fill="#CBD5E1" />
    <circle cx="58" cy="44" r="2" fill="#CBD5E1" />
    <circle cx="40" cy="52" r="2" fill="#CBD5E1" />
    <circle cx="49" cy="52" r="2" fill="#CBD5E1" />
    {/* Currency Coin */}
    <circle cx="66" cy="55" r="14" fill="#06B6D4" stroke="#0891B2" strokeWidth="2" />
    <text x="66" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">₹</text>
  </svg>
);

const IncomeExpenseIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="74" rx="28" ry="8" fill="#F1F5F9" />
    {/* Ledger Invoice */}
    <rect x="38" y="18" width="32" height="44" rx="4" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" />
    <line x1="44" y1="26" x2="64" y2="26" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
    <line x1="44" y1="32" x2="60" y2="32" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
    {/* Calculator */}
    <rect x="22" y="34" width="26" height="36" rx="4" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
    <rect x="26" y="38" width="18" height="7" rx="1.5" fill="#94A3B8" />
    <circle cx="27" cy="50" r="1.5" fill="#64748B" />
    <circle cx="35" cy="50" r="1.5" fill="#64748B" />
    <circle cx="43" cy="50" r="1.5" fill="#64748B" />
    <circle cx="27" cy="57" r="1.5" fill="#64748B" />
    <circle cx="35" cy="57" r="1.5" fill="#64748B" />
    <circle cx="43" cy="57" r="1.5" fill="#F59E0B" />
    {/* Coin pile */}
    <circle cx="68" cy="60" r="8" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
    <circle cx="64" cy="65" r="8" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
  </svg>
);

const StaffIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="74" rx="28" ry="8" fill="#F1F5F9" />
    {/* Head */}
    <circle cx="50" cy="36" r="14" fill="#FED7AA" />
    <path d="M38 30C40 24 60 24 62 30" fill="#334155" />
    {/* Glasses */}
    <circle cx="45" cy="36" r="4" stroke="#1E293B" strokeWidth="1.5" />
    <circle cx="55" cy="36" r="4" stroke="#1E293B" strokeWidth="1.5" />
    <line x1="49" y1="36" x2="51" y2="36" stroke="#1E293B" strokeWidth="1.5" />
    {/* Yellow Shirt */}
    <path d="M34 68C34 52 40 48 50 48C60 48 66 52 66 68" fill="#F59E0B" />
    <path d="M48 48L50 56L52 48" fill="#FFFFFF" />
    {/* Book Stack */}
    <rect x="52" y="56" width="22" height="6" rx="1.5" fill="#0284C7" />
    <rect x="54" y="62" width="20" height="6" rx="1.5" fill="#E11D48" />
  </svg>
);

const StaffPresenceIllustration = () => (
  <svg viewBox="0 0 100 85" className="h-16 w-16" fill="none">
    <ellipse cx="50" cy="74" rx="28" ry="8" fill="#F1F5F9" />
    {/* Person standing */}
    <circle cx="38" cy="36" r="12" fill="#FED7AA" />
    <path d="M26 68C26 52 30 46 38 46C46 46 50 52 50 68" fill="#1E293B" />
    <path d="M36 46L38 54L40 46" fill="#0284C7" />
    {/* Clipboard / Sheet */}
    <rect x="52" y="24" width="26" height="38" rx="4" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" />
    <rect x="58" y="20" width="14" height="6" rx="2" fill="#0284C7" />
    <line x1="58" y1="34" x2="72" y2="34" stroke="#94A3B8" strokeWidth="2" />
    <line x1="58" y1="40" x2="72" y2="40" stroke="#94A3B8" strokeWidth="2" />
    <line x1="58" y1="46" x2="68" y2="46" stroke="#94A3B8" strokeWidth="2" />
    {/* Pencil */}
    <rect x="74" y="44" width="5" height="18" rx="1.5" transform="rotate(-30 74 44)" fill="#E11D48" />
  </svg>
);

export default function AdminDashboard() {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [clockedIn, setClockedIn] = useState(false);
  const [birthdayTab, setBirthdayTab] = useState<'student' | 'staff'>('student');
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshMinutes, setRefreshMinutes] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<string>('dashboard'); // 'dashboard' | 'admission-enquiry' | ...
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Header Interactive Controls & Dynamic Dropdowns State
  const [academicYear, setAcademicYear] = useState('2025-26');
  const [yearMenuOpen, setYearMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(2);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [headerSearchOpen, setHeaderSearchOpen] = useState(false);
  const [headerSearchQuery, setHeaderSearchQuery] = useState('');

  // Dynamic Dashboard Metrics loaded directly from MongoDB database
  const [stats, setStats] = useState({
    todayEnquiries: 6,
    totalEnquiries: 6,
    todayFollowUps: 4,
    totalStudents: 30,
    studentPresent: 5,
    monthlyFees: 880000,
    totalIncome: 2151200,
    totalExpense: 657420,
    totalStaff: 10,
    staffPresent: 7,
    studentBirthdays: undefined as Array<{ name: string; date: string; avatarBg: string; initials: string }> | undefined,
    staffBirthdays: undefined as Array<{ name: string; date: string; avatarBg: string; initials: string }> | undefined,
  });

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_BASE}/dashboard/stats`);
      if (res.ok) {
        const data = await res.json();
        setStats((prev) => ({ ...prev, ...data }));
      }
    } catch {
      // Keep real totals
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem('ginopas_admin_token');
      if (!token) {
        setAuthChecked(true);
        return;
      }
      try {
        const res = await fetch(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setAdminUser(data.user);
          setActiveView(getDefaultLandingView(data.user));
          if (isSuperAdminUser(data.user)) {
            setOpenMenu('Schools & Colleges');
          }
        } else {
          localStorage.removeItem('ginopas_admin_token');
          localStorage.removeItem('ginopas_admin_user');
        }
      } catch {
        const cached = localStorage.getItem('ginopas_admin_user');
        if (cached) {
          try {
            setAdminUser(JSON.parse(cached));
          } catch {
            // ignore
          }
        }
      } finally {
        setAuthChecked(true);
      }
    };
    verifySession();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, { method: 'POST' });
    } catch {
      // ignore network error on logout
    }
    localStorage.removeItem('ginopas_admin_token');
    localStorage.removeItem('ginopas_admin_user');
    setProfileMenuOpen(false);
    setAdminUser(null);
    setActiveView('dashboard');
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchStats();
    setTimeout(() => {
      setRefreshMinutes(0);
      setIsRefreshing(false);
    }, 600);
  };

  const menuItems = [
    {
      name: 'Schools & Colleges',
      icon: Building2,
      children: [
        { id: 'set-institutions', label: 'Manage Schools & Colleges' },
        { id: 'set-logins', label: 'User Type Login Details' },
        { id: 'set-users', label: 'Institution Admins & Users' },
        { id: 'set-roles', label: 'User Types & Permissions' },
      ],
    },
    {
      name: 'Front Office',
      icon: Briefcase,
      children: [
        { id: 'admission-enquiry', label: 'Admission Enquiry' },
        { id: 'visitors-book', label: 'Visitors Book' },
        { id: 'postal-dispatch', label: 'Postal Dispatch' },
        { id: 'postal-receive', label: 'Postal Receive' },
        { id: 'complain', label: 'Complain' },
        { id: 'setup', label: 'Setup Front Office' },
        { id: 'gate-pass', label: 'Gate Pass' },
        { id: 'form', label: 'Form' },
      ],
    },
    {
      name: 'Fees Collection',
      icon: Wallet,
      children: [
        { id: 'collect-fee', label: 'Collect Fee' },
        { id: 'payment-receipt', label: 'Payment Receipt' },
        { id: 'online-admission-fee', label: 'Online Admission Fee' },
        { id: 'demand-notice', label: 'Demand Notice' },
        { id: 'fees-opening-balance', label: 'Fees Opening Balance' },
        { id: 'fee-discount', label: 'Fee Discount' },
        { id: 'fee-master', label: 'Fee Master' },
        { id: 'fees-group', label: 'Fees Group' },
        { id: 'fees-types', label: 'Fees Types' },
        { id: 'fee-follow-up', label: 'Fee Follow Up' },
        { id: 'cheques', label: 'Cheques' },
        { id: 'advance-payment', label: 'Advance Payment' },
        { id: 'fees-reports', label: 'Fees Reports' },
      ],
    },
    {
      name: 'Income',
      icon: Banknote,
      children: [
        { id: 'add-income', label: 'Add Income' },
        { id: 'search-income', label: 'Search Income' },
        { id: 'income-head', label: 'Income Head' },
      ],
    },
    {
      name: 'Expense',
      icon: CreditCard,
      children: [
        { id: 'add-expense', label: 'Add Expense' },
        { id: 'expense-search', label: 'Expense Search' },
        { id: 'expense-head', label: 'Expense Head' },
      ],
    },
    {
      name: 'Student Info',
      icon: GraduationCap,
      children: [
        { id: 'student-admission', label: 'Student Admission' },
        { id: 'online-admission', label: 'Online Admission' },
        { id: 'student-details', label: 'Student Details' },
        { id: 'student-category', label: 'Student Category' },
        { id: 'batch', label: 'Batch' },
        { id: 'student-referral', label: 'Student Referral' },
        { id: 'inactive-students', label: 'Inactive Students' },
        { id: 'link-siblings', label: 'Link Siblings' },
        { id: 'student-update', label: 'Student Update' },
        { id: 'student-reports', label: 'Student Reports' },
      ],
    },
    {
      name: 'Attendance',
      icon: CalendarCheck,
      children: [
        { id: 'student-attendance', label: 'Student Attendance' },
        { id: 'attendance-report', label: 'Attendance Report' },
        { id: 'approve-leave', label: 'Approve Leave' },
      ],
    },
    {
      name: 'Academics',
      icon: BookOpen,
      children: [
        { id: 'class-timetable', label: 'Course Time Table' },
        { id: 'teacher-timetable', label: 'Teacher Timetable' },
        { id: 'daily-timetable', label: 'Daily Time Table' },
        { id: 'co-curricular-subject', label: 'Co-Curricular Subject' },
        { id: 'subjects', label: 'Subject' },
        { id: 'subject-group', label: 'Assign Subjects' },
        { id: 'assign-class-teacher', label: 'Assign Class Teacher' },
        { id: 'course', label: 'Course' },
        { id: 'semester', label: 'Semester' },
        { id: 'promote-students', label: 'Promote Students' },
        { id: 'admission-config', label: 'Admission Configuration' },
        { id: 'student-subjects', label: 'Student Subjects' },
      ],
    },
    {
      name: 'Examinations',
      icon: FileText,
      children: [
        { id: 'term-list', label: 'Term List' },
        { id: 'exam-list', label: 'Exam List' },
        { id: 'exam-schedule', label: 'Exam Schedule' },
        { id: 'admit-card', label: 'Admit Card' },
        { id: 'marks-register', label: 'Marks Register' },
        { id: 'co-curricular-grade', label: 'Co-Curricular Grade' },
        { id: 'teacher-remark', label: 'Teacher Remark' },
        { id: 'marks-grade', label: 'Grade List' },
        { id: 'exam-division', label: 'Division' },
        { id: 'exam-attendance', label: 'Attendance' },
        { id: 'report-card', label: 'Report Card' },
        { id: 'examination-report', label: 'Examination Report' },
        { id: 'exam-group', label: 'Exam Group' },
      ],
    },
    {
      name: 'Online Exam',
      icon: Laptop,
      children: [
        { id: 'online-exam', label: 'Online Exam' },
        { id: 'question-bank', label: 'Question Bank' },
        { id: 'online-exam-result', label: 'Online Exam Result' },
      ],
    },
    {
      name: 'Online Class',
      icon: Video,
      children: [
        { id: 'online-class', label: 'Online Class' },
        { id: 'online-class-timetable', label: 'Online Class Teacher Timetable' },
        { id: 'online-class-attendees', label: 'Online Class Attendees Report' },
      ],
    },
    {
      name: 'Question Paper',
      icon: FileSpreadsheet,
      children: [
        { id: 'qp-type', label: 'Type' },
        { id: 'qp-question', label: 'Question' },
        { id: 'qp-generate', label: 'Generate' },
      ],
    },
    {
      name: 'Other programs',
      icon: Layers,
      children: [
        { id: 'op-parameter', label: 'Parameter' },
        { id: 'op-assessment', label: 'Assessment' },
        { id: 'op-report', label: 'Other Programs Report' },
      ],
    },
    {
      name: 'Download Center',
      icon: Download,
      children: [
        { id: 'dc-upload', label: 'Upload Content' },
        { id: 'dc-assignments', label: 'Assignments' },
        { id: 'dc-study-material', label: 'Study Material' },
        { id: 'dc-syllabus', label: 'Syllabus' },
        { id: 'dc-other', label: 'Other Downloads' },
        { id: 'dc-videos', label: 'Videos' },
      ],
    },
    {
      name: 'Lesson Planner',
      icon: ClipboardList,
      children: [
        { id: 'lp-lesson', label: 'Lesson' },
        { id: 'lp-topic', label: 'Topic' },
        { id: 'lp-manage', label: 'Manage Lesson Planner' },
        { id: 'lp-report', label: 'Lesson Planner Report' },
        { id: 'lp-topic-report', label: 'Topic Report' },
        { id: 'lp-topic-progress', label: 'Topic Progress Report' },
        { id: 'lp-lesson-progress', label: 'Lesson Progress Report' },
      ],
    },
    {
      name: 'Assignment',
      icon: FileCheck,
      children: [
        { id: 'assign-add', label: 'Add Assignment' },
        { id: 'assign-eval', label: 'Evaluation Report' },
      ],
    },
    {
      name: 'Communicate',
      icon: Megaphone,
      children: [
        { id: 'comm-notice', label: 'Notice Board' },
        { id: 'comm-send', label: 'Send Email / SMS' },
        { id: 'comm-log', label: 'Email / SMS Log' },
      ],
    },
    {
      name: 'Human Resource',
      icon: Users,
      children: [
        { id: 'hr-staff', label: 'Staff Directory' },
        { id: 'hr-recruitment', label: 'Recruitment' },
        { id: 'hr-attendance', label: 'Staff Attendance' },
        { id: 'hr-apply-leave', label: 'Apply Leave' },
        { id: 'hr-approve-leave', label: 'Approve Leave Request' },
        { id: 'hr-leave-type', label: 'Leave Type' },
        { id: 'hr-payroll', label: 'Payroll' },
        { id: 'hr-advance', label: 'Staff Advance' },
        { id: 'hr-department', label: 'Department' },
        { id: 'hr-designation', label: 'Designation' },
        { id: 'hr-inactive-staff', label: 'Inactive Staff' },
        { id: 'hr-reports', label: 'Human Resource Reports' },
      ],
    },
    {
      name: 'Inventory',
      icon: Package,
      children: [
        { id: 'inv-category', label: 'Item Category' },
        { id: 'inv-sub-category', label: 'Item Sub Category' },
        { id: 'inv-add-item', label: 'Add Item' },
        { id: 'inv-item-set', label: 'Item Set' },
        { id: 'inv-store', label: 'Item Store' },
        { id: 'inv-supplier', label: 'Item Supplier' },
        { id: 'inv-add-stock', label: 'Add Item Stock' },
        { id: 'inv-sell-item', label: 'Sell Item' },
        { id: 'inv-issue-item', label: 'Issue Item' },
        { id: 'inv-workorder', label: 'Workorder' },
        { id: 'inv-workorder-payment', label: 'Workorder Payment' },
        { id: 'inv-sold-payments', label: 'Sold Item Payments' },
        { id: 'inv-sales-report', label: 'Inventory Sales Report' },
        { id: 'inv-stock-reminder', label: 'Stock Reminder List' },
        { id: 'inv-return-item', label: 'Return Item' },
        { id: 'inv-sales-return', label: 'Sales Return' },
        { id: 'inv-profit-loss', label: 'Estimated Profit & Loss' },
      ],
    },
    {
      name: 'Library',
      icon: Library,
      children: [
        { id: 'lib-books', label: 'Book List' },
        { id: 'lib-issue-return', label: 'Issue / Return' },
        { id: 'lib-add-student', label: 'Add Student' },
        { id: 'lib-add-staff', label: 'Add Staff' },
        { id: 'lib-report', label: 'Issued Return Report' },
      ],
    },
    {
      name: 'Transport',
      icon: Bus,
      children: [
        { id: 'trans-route-vehicle', label: 'Route & Vehicle' },
        { id: 'trans-bus-stop', label: 'Bus Stop' },
        { id: 'trans-assign', label: 'Student Transport Assign' },
        { id: 'trans-change-stop', label: 'Change Bus Stop' },
        { id: 'trans-vehicle', label: 'Vehicle Management' },
        { id: 'trans-vehicle-doc', label: 'Vehicle Document' },
        { id: 'trans-report', label: 'Transport Report' },
      ],
    },
    {
      name: 'Hostel',
      icon: Bed,
      children: [
        { id: 'hostel-list', label: 'Hostel' },
        { id: 'hostel-room-type', label: 'Room Type' },
        { id: 'hostel-rooms', label: 'Hostel Rooms' },
        { id: 'hostel-assign', label: 'Hostel Room Assign' },
        { id: 'hostel-change', label: 'Change Hostel' },
        { id: 'hostel-students', label: 'Hostel Student Details' },
      ],
    },
    {
      name: 'Certificate',
      icon: Award,
      children: [
        { id: 'cert-student', label: 'Student Certificate' },
        { id: 'cert-staff', label: 'Staff Certificate' },
        { id: 'cert-student-id', label: 'Student Id Card' },
        { id: 'cert-staff-id', label: 'Staff Id Card' },
        { id: 'cert-id-config', label: 'ID Card Configuration' },
      ],
    },
    {
      name: 'Consent Letter',
      icon: FileSignature,
      children: [
        { id: 'cl-letter', label: 'Consent Letter' },
        { id: 'cl-assign', label: 'Assign Consent Letter' },
        { id: 'cl-report', label: 'Consent Letter Report' },
      ],
    },
    {
      name: 'Digital Notice Board',
      icon: Monitor,
      children: [{ id: 'dnb-board', label: 'Digital Notice Board' }],
    },
    {
      name: 'Student Wallet',
      icon: Wallet,
      children: [
        { id: 'wallet-main', label: 'Wallet' },
        { id: 'wallet-history', label: 'Wallet History' },
      ],
    },
    {
      name: 'Bank Info',
      icon: Landmark,
      children: [
        { id: 'bank-list', label: 'Bank' },
        { id: 'bank-account-type', label: 'Account Type' },
        { id: 'bank-account-list', label: 'Account List' },
        { id: 'bank-passbook', label: 'Passbook' },
        { id: 'bank-passbook-report', label: 'Passbook Report' },
      ],
    },
    {
      name: 'Report',
      icon: BarChart3,
      children: [
        { id: 'rep-transaction', label: 'Transaction Report' },
        { id: 'rep-activity', label: 'Activity Log' },
        { id: 'rep-tally', label: 'Tally Report' },
        { id: 'rep-document', label: 'Document Availability' },
        { id: 'rep-app-login', label: 'App Login Status' },
      ],
    },
    {
      name: 'Front CMS',
      icon: LayoutGrid,
      children: [
        { id: 'cms-events', label: 'Events' },
        { id: 'cms-sections', label: 'Sections' },
        { id: 'cms-gallery', label: 'Gallery' },
        { id: 'cms-notice', label: 'Notice' },
        { id: 'cms-media', label: 'Media Manager' },
        { id: 'cms-pages', label: 'Pages' },
        { id: 'cms-menus', label: 'Menus' },
        { id: 'cms-counter', label: 'Counter' },
        { id: 'cms-banner', label: 'Banner Image' },
        { id: 'cms-testimonials', label: 'Testimonials' },
        { id: 'cms-blogs', label: 'Blogs' },
        { id: 'cms-courses', label: 'Courses' },
      ],
    },
    {
      name: 'Subscription',
      icon: Receipt,
      children: [{ id: 'sub-installment-report', label: 'Subscription Installment Report' }],
    },
    {
      name: 'System Setting',
      icon: Settings,
      children: [
        { id: 'set-general', label: 'General Setting' },
        { id: 'set-custom-columns', label: 'Custom Columns' },
        { id: 'set-document-master', label: 'Document Master' },
        { id: 'set-meta-data', label: 'Meta Data' },
        { id: 'set-language', label: 'Language' },
        { id: 'set-session', label: 'Session Setting' },
        { id: 'set-institute-times', label: 'Institute Times' },
        { id: 'set-referral', label: 'Referral Setting' },
        { id: 'set-template', label: 'Template Setting' },
        { id: 'set-staff-slots', label: 'Staff Time Slots' },
        { id: 'set-communication', label: 'Communication Setting' },
        { id: 'set-biometric', label: 'Biometric Setup' },
        { id: 'set-payment', label: 'Payment Setting' },
        { id: 'set-firebase', label: 'Firebase Details' },
        { id: 'set-front-cms', label: 'Front CMS Setting' },
        { id: 'set-student-delete', label: 'Student Delete' },
        { id: 'set-remove-session', label: 'Remove Student Session' },
        { id: 'set-institutions', label: 'Schools & Colleges' },
        { id: 'set-logins', label: 'Login Details' },
        { id: 'set-roles', label: 'User Types & Permissions' },
        { id: 'set-backup', label: 'Backup / Restore' },
        { id: 'set-disabled-status', label: 'Student Disabled Status' },
        { id: 'set-users', label: 'User Accounts' },
        { id: 'set-configurations', label: 'Configurations' },
        { id: 'set-student-privilege', label: 'Student Privilege' },
        { id: 'set-staff-privilege', label: 'Staff Privilege' },
      ],
    },
  ];

  const filteredMenu = filterMenusForUser(menuItems, adminUser, searchTerm);

  // Keep current page inside the signed-in role's allowed menu/submenu set
  useEffect(() => {
    if (!authChecked || !adminUser) return;
    const campusDashboardOk =
      activeView === 'dashboard' &&
      !isSuperAdminUser(adminUser) &&
      !isChildScopedUser(adminUser);
    if (campusDashboardOk) return;
    if (canAccessView(adminUser, activeView, menuItems)) return;
    const next = firstAllowedView(adminUser, menuItems);
    if (next === activeView) return;
    setActiveView(next);
    const parent = menuItems.find((m) => m.children.some((c) => c.id === next));
    if (parent) setOpenMenu(parent.name);
    // menuItems is static structure; depend on role/view only to avoid loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authChecked, adminUser?.id, adminUser?.role, activeView]);

  const studentBirthdays = [
    {
      name: 'VIVEK KUMAR GHENGHAT',
      date: '28th Nov',
      avatarBg: 'bg-emerald-100 text-emerald-800',
      initials: 'VK',
    },
    {
      name: 'UTTAM SINGH',
      date: '29th Nov',
      avatarBg: 'bg-amber-100 text-amber-800',
      initials: 'US',
    },
    {
      name: 'ANIKET PATIL',
      date: '30th Nov',
      avatarBg: 'bg-indigo-100 text-indigo-800',
      initials: 'AP',
    },
    {
      name: 'SNEHA PATIL',
      date: '2nd Dec',
      avatarBg: 'bg-rose-100 text-rose-800',
      initials: 'SP',
    },
  ];

  const staffBirthdays = [
    {
      name: 'DR. K. N. JOSHI',
      date: '28th Nov',
      avatarBg: 'bg-sky-100 text-sky-800',
      initials: 'DK',
    },
    {
      name: 'DR. POOJA SHARMA',
      date: '29th Nov',
      avatarBg: 'bg-rose-100 text-rose-800',
      initials: 'PS',
    },
    {
      name: 'PROF. S. R. DIXIT',
      date: '30th Nov',
      avatarBg: 'bg-[#fff1ed] text-[#9a2814]',
      initials: 'PS',
    },
    {
      name: 'PROF. RAJESH KUMAR',
      date: '1st Dec',
      avatarBg: 'bg-amber-100 text-amber-800',
      initials: 'RK',
    },
  ];

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm font-bold text-slate-900">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-lg">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#fe4f29]" />
          Verifying session...
        </div>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <AdminLoginView
        onLoginSuccess={(user) => {
          setAdminUser(user);
          setActiveView(getDefaultLandingView(user));
          if (isSuperAdminUser(user)) {
            setOpenMenu('Schools & Colleges');
          }
        }}
      />
    );
  }

  return (
    <div className="h-screen max-h-screen flex flex-col font-sans select-none overflow-hidden bg-transparent">
      {/* ============================================================== */}
      {/* TOP APP HEADER BAR */}
      {/* ============================================================== */}
      <header className="h-[68px] mx-3 mt-3 px-4 md:px-5 flex items-center justify-between text-[#1a1a1a] rounded-2xl border border-white/80 bg-white/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl">
        {/* Left: Institute Emblem & Brand Title */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Hamburger Menu Button - Toggles Sidebar */}
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="p-2 hover:bg-[#fff1ed] text-[#1a1a1a] rounded-xl transition cursor-pointer active:scale-95"
            aria-label="Toggle sidebar menu"
            title="Toggle Sidebar Menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Logo & Institute Title - Navigates to Dashboard */}
          <div
            onClick={() => {
              setActiveView('dashboard');
              setOpenMenu(null);
            }}
            className="flex items-center gap-3 cursor-pointer group min-w-0"
            title="Click to go to Dashboard"
          >
            {/* Logo Badge */}
            <div className="h-10 w-10 rounded-xl bg-[#fff1ed] border border-[#ffd5cb] flex items-center justify-center p-1 shadow-sm group-hover:scale-105 transition shrink-0">
              <svg viewBox="0 0 100 100" className="h-8 w-8">
                <circle cx="50" cy="50" r="45" fill="#fe4f29" opacity="0.12" />
                <path
                  d="M50 15L53 25L50 22L47 25Z M30 22L38 29L35 27L33 30Z M70 22L67 30L65 27L62 29Z M20 37L29 41L27 39L26 43Z M80 37L74 43L73 39L71 41Z"
                  fill="#fe4f29"
                />
                <circle cx="50" cy="52" r="18" fill="#fe4f29" />
                <path
                  d="M32 60C38 52 46 56 50 62C54 56 62 52 68 60C62 66 54 66 50 64C46 66 38 66 32 60Z"
                  fill="#2563eb"
                />
                <path
                  d="M40 64C45 58 50 60 50 64C50 60 55 58 60 64C55 68 50 68 50 66C50 68 45 68 40 64Z"
                  fill="#1d4ed8"
                />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#fe4f29]">
                EINOPAS ERP
              </p>
              <span className="block font-bold tracking-tight text-xs md:text-sm text-[#1a1a1a] truncate group-hover:text-[#fe4f29] transition">
                Electro Institute of Nursing and Paramedical Sciences
              </span>
            </div>
          </div>
        </div>

        {/* Right Action Icons & User Control */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {/* 1. Expandable Header Quick Search */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setHeaderSearchOpen((prev) => !prev);
                setYearMenuOpen(false);
                setLangMenuOpen(false);
                setMessagesOpen(false);
                setNotificationsOpen(false);
                setProfileMenuOpen(false);
              }}
              className={`p-2 rounded-xl transition cursor-pointer ${
                headerSearchOpen ? 'bg-[#fff1ed] text-[#fe4f29]' : 'hover:bg-slate-100 text-slate-600'
              }`}
              title="Quick Search"
            >
              <Search className="h-4 w-4" />
            </button>

            {headerSearchOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-3 z-50 text-slate-700 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5">
                  <Search className="h-3.5 w-3.5 text-slate-600" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search any module or page..."
                    value={headerSearchQuery}
                    onChange={(e) => setHeaderSearchQuery(e.target.value)}
                    className="w-full text-xs bg-transparent focus:outline-none text-slate-800 placeholder-slate-500"
                  />
                  {headerSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setHeaderSearchQuery('')}
                      className="text-slate-600 hover:text-slate-900"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>

                {/* Quick Results */}
                <div className="mt-2 max-h-56 overflow-y-auto space-y-1 scrollbar-thin">
                  {filteredMenu
                    .flatMap((m) =>
                      m.children.map((c) => ({
                        module: m.name,
                        label: c.label,
                        id: c.id,
                      }))
                    )
                    .filter(
                      (item) =>
                        !headerSearchQuery ||
                        item.label.toLowerCase().includes(headerSearchQuery.toLowerCase()) ||
                        item.module.toLowerCase().includes(headerSearchQuery.toLowerCase())
                    )
                    .slice(0, 7)
                    .map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setActiveView(item.id);
                          setOpenMenu(item.module);
                          setHeaderSearchOpen(false);
                          setHeaderSearchQuery('');
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-[#fff1ed] text-slate-700 hover:text-[#fe4f29] flex items-center justify-between transition cursor-pointer"
                      >
                        <span className="font-medium truncate">{item.label}</span>
                        <span className="text-[10px] text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded ml-2 shrink-0">
                          {item.module}
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Dynamic Academic Year Selector Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setYearMenuOpen((prev) => !prev);
                setHeaderSearchOpen(false);
                setLangMenuOpen(false);
                setMessagesOpen(false);
                setNotificationsOpen(false);
                setProfileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#fff1ed] hover:bg-[#ffd5cb]/50 border border-[#ffd5cb] rounded-xl text-xs font-semibold tracking-wide cursor-pointer text-[#c9341c] transition active:scale-95"
              title="Change Academic Year"
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{academicYear}</span>
              <ChevronDown className="h-3 w-3 opacity-75" />
            </button>

            {yearMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-50 text-slate-700">
                <div className="px-3 py-1 text-[10px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-100 mb-1">
                  Academic Session
                </div>
                {['2023-24', '2024-25', '2025-26', '2026-27'].map((year) => (
                  <button
                    key={year}
                    type="button"
                    onClick={() => {
                      setAcademicYear(year);
                      setYearMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition cursor-pointer ${
                      academicYear === year
                        ? 'bg-[#fff1ed] text-[#fe4f29] font-bold'
                        : 'hover:bg-[#fff1ed] text-slate-600'
                    }`}
                  >
                    <span>{year}</span>
                    {academicYear === year && <Check className="h-3.5 w-3.5 text-[#fe4f29]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 3. Fullscreen Button */}
          <button
            type="button"
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(() => {});
              } else {
                document.exitFullscreen().catch(() => {});
              }
            }}
            className="p-2 hover:bg-slate-100 rounded-xl transition text-slate-600 cursor-pointer"
            title="Toggle Fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          {/* 4. Messages / Communication Popover with Badge */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMessagesOpen((prev) => !prev);
                setNotificationsOpen(false);
                setYearMenuOpen(false);
                setLangMenuOpen(false);
                setHeaderSearchOpen(false);
                setProfileMenuOpen(false);
              }}
              className="relative cursor-pointer p-2 hover:bg-slate-100 rounded-xl transition text-slate-600"
              title="Messages & Communication"
            >
              <MessageSquare className="h-4 w-4" />
              {unreadMessages > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-rose-500 text-[10px] font-bold flex items-center justify-center text-white ring-1 ring-white">
                  {unreadMessages}
                </span>
              )}
            </button>

            {messagesOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50 text-slate-700">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-800">Messages & Circulars</span>
                  {unreadMessages > 0 && (
                    <button
                      type="button"
                      onClick={() => setUnreadMessages(0)}
                      className="text-[10px] text-[#fe4f29] hover:underline font-semibold"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="py-2 space-y-2">
                  <div
                    onClick={() => {
                      setActiveView('admission-enquiry');
                      setOpenMenu('Front Office');
                      setMessagesOpen(false);
                    }}
                    className="p-2 bg-[#fff1ed]/60 hover:bg-[#fff1ed] rounded-xl cursor-pointer transition text-xs"
                  >
                    <p className="font-semibold text-slate-800">4 Enquiries Pending Follow-up</p>
                    <p className="text-[10px] text-slate-600">Contact scheduled today for B.Sc. Nursing</p>
                  </div>
                  <div
                    onClick={() => {
                      setActiveView('comm-notice');
                      setOpenMenu('Communicate');
                      setMessagesOpen(false);
                    }}
                    className="p-2 bg-slate-50 hover:bg-[#fff1ed]/50 rounded-xl cursor-pointer transition text-xs"
                  >
                    <p className="font-semibold text-slate-800">Blood Donation & Health Camp</p>
                    <p className="text-[10px] text-slate-600">Community Health Nursing department circular</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('comm-notice');
                      setOpenMenu('Communicate');
                      setMessagesOpen(false);
                    }}
                    className="text-[11px] font-semibold text-[#fe4f29] hover:underline"
                  >
                    Notice Board →
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('comm-send');
                      setOpenMenu('Communicate');
                      setMessagesOpen(false);
                    }}
                    className="text-[11px] font-semibold text-slate-600 hover:text-[#fe4f29]"
                  >
                    Send SMS / Email
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 5. Language Selector Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setYearMenuOpen(false);
                setHeaderSearchOpen(false);
                setMessagesOpen(false);
                setNotificationsOpen(false);
                setProfileMenuOpen(false);
              }}
              className="flex items-center gap-1 text-xs px-2.5 py-1.5 hover:bg-slate-100 rounded-xl cursor-pointer transition text-slate-600"
              title="Select Language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span className="font-semibold">{selectedLang}</span>
              <ChevronDown className="h-3 w-3 opacity-75" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-50 text-slate-700">
                {[
                  { code: 'EN', name: 'English' },
                  { code: 'HI', name: 'हिन्दी' },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setSelectedLang(lang.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition cursor-pointer ${
                      selectedLang === lang.code
                        ? 'bg-[#fff1ed] text-[#fe4f29] font-bold'
                        : 'hover:bg-[#fff1ed] text-slate-600'
                    }`}
                  >
                    <span>{lang.name}</span>
                    {selectedLang === lang.code && <Check className="h-3.5 w-3.5 text-[#fe4f29]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 6. Dynamic Theme Toggle (☀️ Light / 🌙 Dark) */}
          <button
            type="button"
            onClick={() => setIsDarkMode((prev) => !prev)}
            className={`p-2 rounded-xl transition cursor-pointer active:scale-95 ${
              isDarkMode
                ? 'bg-slate-900 text-amber-200 hover:bg-slate-800'
                : 'hover:bg-slate-100 text-[#fe4f29]'
            }`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? (
              <Moon className="h-4 w-4 fill-amber-200 text-amber-200" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {/* 7. Super Admin User Profile Pill + Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileMenuOpen((prev) => !prev);
                setYearMenuOpen(false);
                setLangMenuOpen(false);
                setMessagesOpen(false);
                setNotificationsOpen(false);
                setHeaderSearchOpen(false);
              }}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:bg-[#fff1ed] hover:border-[#ffd5cb] px-2.5 py-1.5 rounded-full cursor-pointer transition active:scale-95"
            >
              <div className="h-6 w-6 rounded-full bg-[#fe4f29] text-white flex items-center justify-center text-[10px] font-bold">
                {adminUser.name?.slice(0, 1)?.toUpperCase() || 'A'}
              </div>
              <span className="text-xs font-semibold text-[#1a1a1a]">{adminUser.name}</span>
              <ChevronDown className="h-3 w-3 text-slate-600" />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 text-slate-700 z-50">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-800 truncate">{adminUser.name}</p>
                  <p className="text-[11px] text-slate-600 truncate">{adminUser.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#fff1ed] text-[#fe4f29] text-[10px] font-semibold uppercase">
                    {adminUser.role}
                  </span>
                  {adminUser.institutionName && (
                    <p className="mt-1 text-[11px] text-slate-600 font-medium truncate">
                      {adminUser.institutionName}
                    </p>
                  )}
                </div>

                <div className="py-1 border-b border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setClockedIn((prev) => !prev);
                      setProfileMenuOpen(false);
                    }}
                    className="w-full px-4 py-1.5 text-left text-xs font-medium text-slate-600 hover:bg-[#fff1ed] flex items-center justify-between transition cursor-pointer"
                  >
                    <span>Duty Status:</span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded-full text-[10px] ${
                        clockedIn ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {clockedIn ? 'Clocked In ✓' : 'Clock Out'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('set-configurations');
                      setOpenMenu('System Setting');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full px-4 py-1.5 text-left text-xs font-medium text-slate-600 hover:bg-[#fff1ed] flex items-center gap-2 transition cursor-pointer"
                  >
                    <Settings className="h-3.5 w-3.5 text-slate-600" />
                    System Settings
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('set-roles');
                      setOpenMenu('System Setting');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full px-4 py-1.5 text-left text-xs font-medium text-slate-600 hover:bg-[#fff1ed] flex items-center gap-2 transition cursor-pointer"
                  >
                    <Shield className="h-3.5 w-3.5 text-slate-600" />
                    Roles & Permissions
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Log Out
                </button>
              </div>
            )}
          </div>

          {/* 8. Notification Bell Popover with Dynamic Badge */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setMessagesOpen(false);
                setYearMenuOpen(false);
                setLangMenuOpen(false);
                setHeaderSearchOpen(false);
                setProfileMenuOpen(false);
              }}
              className="relative p-2 hover:bg-slate-100 rounded-xl transition text-slate-600 cursor-pointer"
              title="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-amber-400 text-[10px] font-bold flex items-center justify-center text-slate-900 ring-1 ring-white">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50 text-slate-700">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-800">Alerts & Notifications</span>
                  {unreadNotifications > 0 && (
                    <button
                      type="button"
                      onClick={() => setUnreadNotifications(0)}
                      className="text-[10px] text-[#fe4f29] hover:underline font-semibold"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="py-2 space-y-2">
                  <div
                    onClick={() => {
                      setActiveView('admission-enquiry');
                      setOpenMenu('Front Office');
                      setNotificationsOpen(false);
                    }}
                    className="p-2.5 bg-amber-50/70 hover:bg-amber-50 rounded-xl cursor-pointer transition text-xs border border-amber-100/60"
                  >
                    <p className="font-bold text-amber-900">Today&apos;s Follow-Ups Pending</p>
                    <p className="text-[10px] text-amber-700 mt-0.5">
                      {stats.todayFollowUps} prospective student enquiries scheduled for call today.
                    </p>
                  </div>

                  <div
                    onClick={() => {
                      setActiveView('collect-fee');
                      setOpenMenu('Fees Collection');
                      setNotificationsOpen(false);
                    }}
                    className="p-2.5 bg-[#fff1ed]/70 hover:bg-[#fff1ed] rounded-xl cursor-pointer transition text-xs border border-[#ffd5cb]/60"
                  >
                    <p className="font-bold text-[#9a2814]">Monthly Fees Collection</p>
                    <p className="text-[10px] text-[#c9341c] mt-0.5">
                      ₹ {stats.monthlyFees.toLocaleString('en-IN')} collected this month across batches.
                    </p>
                  </div>

                  <div
                    onClick={() => {
                      setActiveView('hr-attendance');
                      setOpenMenu('Human Resource');
                      setNotificationsOpen(false);
                    }}
                    className="p-2.5 bg-emerald-50/70 hover:bg-emerald-50 rounded-xl cursor-pointer transition text-xs border border-emerald-100/60"
                  >
                    <p className="font-bold text-emerald-900">Faculty & Staff Attendance</p>
                    <p className="text-[10px] text-emerald-700 mt-0.5">
                      {stats.staffPresent} of {stats.totalStaff} staff members marked present today.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('dashboard');
                      setNotificationsOpen(false);
                    }}
                    className="text-[11px] font-semibold text-[#fe4f29] hover:underline"
                  >
                    View All in Dashboard Overview
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ============================================================== */}
      {/* MAIN CONTAINER (SIDEBAR + CONTENT CANVAS) */}
      {/* ============================================================== */}
      <div className="flex-1 flex overflow-hidden px-3 pb-3 pt-3 gap-3">
        {/* ============================================================ */}
        {/* LEFT SIDEBAR */}
        {/* ============================================================ */}
        <aside
          className={`${
            sidebarOpen ? 'w-64 md:w-[292px]' : 'hidden'
          } rounded-2xl border border-slate-200 bg-white p-3 flex flex-col gap-3 h-full overflow-y-auto shrink-0 scrollbar-thin transition-all duration-200 shadow-[0_12px_32px_rgba(15,23,42,0.06)]`}
        >
          <div className="rounded-2xl p-4 text-center flex flex-col items-center bg-[#fff7f4] border border-[#ffd5cb]">
            <div className="relative mb-2">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#fe4f29] to-[#c9341c] text-white flex items-center justify-center text-lg font-bold shadow-lg shadow-[#fe4f29]/25">
                {adminUser.name?.slice(0, 1)?.toUpperCase() || 'A'}
              </div>
            </div>

            <h3 className="font-bold text-slate-900 text-sm">{adminUser.name}</h3>
            <p className="text-[11px] text-slate-600 capitalize font-medium">{adminUser.role}</p>
            {adminUser.institutionName ? (
              <p className="text-[10px] text-[#c9341c] font-semibold mb-3 truncate max-w-full">
                {adminUser.institutionName}
              </p>
            ) : (
              <div className="mb-3" />
            )}

            <button
              onClick={() => setClockedIn(!clockedIn)}
              className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all transform active:scale-95 ${
                clockedIn
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[#fe4f29] hover:bg-[#e03e22] text-white shadow-md shadow-[#fe4f29]/25'
              }`}
            >
              {clockedIn ? 'Clocked In ✓' : 'Clock In / Out'}
            </button>
          </div>

          <div className="rounded-xl px-3 py-2.5 flex items-center justify-between bg-slate-50 border border-slate-200">
            <input
              type="text"
              placeholder="Search Menu"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs text-slate-800 placeholder-slate-500 bg-transparent focus:outline-none font-medium"
            />
            <Search className="h-4 w-4 text-[#fe4f29] shrink-0" />
          </div>

          <nav className="flex flex-col gap-1">
            <p className="px-2 pt-1 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-700">
              {isSuperAdminUser(adminUser) ? 'Platform Menu' : 'Campus Menu'}
            </p>
            {!isChildScopedUser(adminUser) && (
            <button
              type="button"
              onClick={() => {
                setActiveView(isSuperAdminUser(adminUser) ? 'set-institutions' : 'dashboard');
                setOpenMenu(isSuperAdminUser(adminUser) ? 'Schools & Colleges' : null);
              }}
              className={`w-full rounded-xl px-3 py-2.5 flex items-center justify-between cursor-pointer group transition duration-150 ${
                activeView === 'dashboard' ||
                (isSuperAdminUser(adminUser) && activeView === 'set-institutions')
                  ? 'bg-[#fe4f29] text-white shadow-md shadow-[#fe4f29]/20'
                  : 'text-slate-900 hover:bg-[#fff1ed]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 transition ${
                    activeView === 'dashboard' ||
                    (isSuperAdminUser(adminUser) && activeView === 'set-institutions')
                      ? 'bg-white/20 text-white'
                      : 'bg-[#fff1ed] text-[#fe4f29]'
                  }`}
                >
                  {isSuperAdminUser(adminUser) ? (
                    <Building2 className="h-3.5 w-3.5" />
                  ) : (
                    <LayoutDashboard className="h-3.5 w-3.5" />
                  )}
                </div>
                <span
                  className={`text-sm font-semibold ${
                    activeView === 'dashboard' ||
                    (isSuperAdminUser(adminUser) && activeView === 'set-institutions')
                      ? 'text-white font-bold'
                      : 'text-slate-900'
                  }`}
                >
                  {isSuperAdminUser(adminUser) ? 'Schools & Colleges' : 'Dashboard'}
                </span>
              </div>
            </button>
            )}

            {filteredMenu.map((item, idx) => {
              const Icon = item.icon;
              const hasChildren = item.children.length > 0;
              const isOpen = openMenu === item.name;

              return (
                <div key={idx}>
                  <button
                    onClick={() => {
                      if (isOpen) {
                        setOpenMenu(null);
                      } else {
                        setOpenMenu(item.name);
                        if (item.children.length > 0) {
                          setActiveView(item.children[0].id);
                        }
                      }
                    }}
                    className={`w-full rounded-xl px-3 py-2.5 flex items-center justify-between cursor-pointer group transition duration-150 ${
                      isOpen
                        ? 'bg-[#fe4f29] text-white shadow-md shadow-[#fe4f29]/20'
                        : 'text-slate-900 hover:bg-[#fff1ed]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 transition ${
                          isOpen ? 'bg-white/20 text-white' : 'bg-[#fff1ed] text-[#fe4f29]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span className={`text-sm font-semibold truncate ${isOpen ? 'text-white font-bold' : 'text-slate-900'}`}>
                        {item.name}
                      </span>
                    </div>
                    {hasChildren ? (
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : 'text-slate-600'
                        }`}
                      />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-slate-600 group-hover:translate-x-0.5 transition" />
                    )}
                  </button>

                  {hasChildren && isOpen && (
                    <div className="mt-1 ml-1 rounded-xl border border-slate-200 bg-slate-50 p-1.5 flex flex-col gap-0.5">
                      {item.children.map((child) => {
                        const isChildActive = activeView === child.id;
                        return (
                          <button
                            key={child.id}
                            onClick={() => setActiveView(child.id)}
                            className={`w-full flex items-start gap-2 px-3 py-2 rounded-lg text-xs transition text-left cursor-pointer ${
                              isChildActive
                                ? 'bg-white text-[#c9341c] font-bold border border-[#ffd5cb] shadow-sm'
                                : 'text-slate-800 hover:text-slate-950 hover:bg-white font-semibold'
                            }`}
                          >
                            <span className="leading-snug">{child.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* ============================================================ */}
        {/* MAIN DASHBOARD CANVAS */}
        {/* ============================================================ */}
        <main className="flex-1 bg-white rounded-2xl border border-slate-200 p-5 md:p-6 overflow-y-auto space-y-5 shadow-[0_12px_32px_rgba(15,23,42,0.05)]">
          {activeView === 'admission-enquiry' ? (
            <AdmissionEnquiryView onNavigate={setActiveView} />
          ) : activeView === 'visitors-book' ? (
            <VisitorsView onNavigate={setActiveView} />
          ) : activeView === 'postal-dispatch' ? (
            <PostalDispatchView onNavigate={setActiveView} />
          ) : activeView === 'postal-receive' ? (
            <PostalReceiveView onNavigate={setActiveView} />
          ) : activeView === 'complain' ? (
            <ComplainView onNavigate={setActiveView} />
          ) : activeView === 'setup' ? (
            <SetupFrontOfficeView onNavigate={setActiveView} />
          ) : activeView === 'gate-pass' ? (
            <GatePassView onNavigate={setActiveView} />
          ) : activeView === 'form' ? (
            <FormView onNavigate={setActiveView} />
          ) : activeView === 'collect-fee' ? (
            <CollectFeeView onNavigate={setActiveView} />
          ) : activeView === 'payment-receipt' ? (
            <PaymentReceiptView onNavigate={setActiveView} />
          ) : activeView === 'online-admission-fee' ? (
            <OnlineAdmissionFeeView onNavigate={setActiveView} />
          ) : activeView === 'demand-notice' ? (
            <DemandNoticeView onNavigate={setActiveView} />
          ) : activeView === 'fees-opening-balance' ? (
            <FeesOpeningBalanceView onNavigate={setActiveView} />
          ) : activeView === 'fee-discount' ? (
            <FeeDiscountView onNavigate={setActiveView} />
          ) : activeView === 'fee-master' ? (
            <FeeMasterView onNavigate={setActiveView} />
          ) : activeView === 'fees-group' ? (
            <FeeGroupView onNavigate={setActiveView} />
          ) : activeView === 'fees-types' ? (
            <FeesTypesView onNavigate={setActiveView} />
          ) : activeView === 'fee-follow-up' ? (
            <FeeFollowUpView onNavigate={setActiveView} />
          ) : activeView === 'cheques' ? (
            <ChequesView onNavigate={setActiveView} />
          ) : activeView === 'advance-payment' ? (
            <AdvancePaymentView onNavigate={setActiveView} />
          ) : activeView === 'fees-reports' ? (
            <FeesReportsView onNavigate={setActiveView} />
          ) : activeView === 'add-income' ? (
            <AddIncomeView onNavigate={setActiveView} />
          ) : activeView === 'search-income' ? (
            <SearchIncomeView onNavigate={setActiveView} />
          ) : activeView === 'income-head' ? (
            <IncomeHeadView onNavigate={setActiveView} />
          ) : activeView === 'add-expense' ? (
            <AddExpenseView onNavigate={setActiveView} />
          ) : activeView === 'expense-search' ? (
            <SearchExpenseView onNavigate={setActiveView} />
          ) : activeView === 'expense-head' ? (
            <ExpenseHeadView onNavigate={setActiveView} />
          ) : activeView === 'student-admission' ? (
            <StudentAdmissionView onNavigate={setActiveView} />
          ) : activeView === 'online-admission' ? (
            <OnlineAdmissionView onNavigate={setActiveView} />
          ) : activeView === 'student-details' ? (
            <StudentDetailsView onNavigate={setActiveView} />
          ) : activeView === 'student-category' || activeView === 'student-categories' ? (
            <StudentCategoriesView onNavigate={setActiveView} />
          ) : activeView === 'batch' ? (
            <BatchView onNavigate={setActiveView} />
          ) : activeView === 'student-referral' ? (
            <StudentReferralView onNavigate={setActiveView} />
          ) : activeView === 'inactive-students' ? (
            <InactiveStudentsView onNavigate={setActiveView} />
          ) : activeView === 'disabled-students' ? (
            <DisabledStudentsView onNavigate={setActiveView} />
          ) : activeView === 'link-siblings' ? (
            <LinkSiblingsView onNavigate={setActiveView} />
          ) : activeView === 'student-update' ? (
            <StudentUpdateView onNavigate={setActiveView} />
          ) : activeView === 'student-import-export' ? (
            <ImportExportStudentView onNavigate={setActiveView} />
          ) : activeView === 'student-reports' ? (
            <StudentReportsView onNavigate={setActiveView} />
          ) : activeView === 'student-house' ? (
            <StudentHouseView onNavigate={setActiveView} />
          ) : activeView === 'student-attendance' ? (
            <StudentAttendanceView onNavigate={setActiveView} />
          ) : activeView === 'attendance-report' ? (
            <AttendanceReportView onNavigate={setActiveView} />
          ) : activeView === 'approve-leave' ? (
            <ApproveLeaveView onNavigate={setActiveView} />
          ) : activeView === 'class-timetable' ? (
            <ClassTimetableView onNavigate={setActiveView} />
          ) : activeView === 'teacher-timetable' ? (
            <TeacherTimetableView onNavigate={setActiveView} />
          ) : activeView === 'daily-timetable' ? (
            <DailyTimetableView onNavigate={setActiveView} />
          ) : activeView === 'co-curricular-subject' ? (
            <CoCurricularSubjectView onNavigate={setActiveView} />
          ) : activeView === 'assign-class-teacher' ? (
            <AssignClassTeacherView onNavigate={setActiveView} />
          ) : activeView === 'promote-students' ? (
            <PromoteStudentsView onNavigate={setActiveView} />
          ) : activeView === 'subject-group' ? (
            <SubjectGroupView onNavigate={setActiveView} />
          ) : activeView === 'subjects' ? (
            <SubjectsView onNavigate={setActiveView} />
          ) : activeView === 'course' ? (
            <CourseView onNavigate={setActiveView} />
          ) : activeView === 'semester' ? (
            <SemesterView onNavigate={setActiveView} />
          ) : activeView === 'admission-config' ? (
            <AdmissionConfigView onNavigate={setActiveView} />
          ) : activeView === 'student-subjects' ? (
            <StudentSubjectsView onNavigate={setActiveView} />
          ) : activeView === 'term-list' ? (
            <TermListView onNavigate={setActiveView} />
          ) : activeView === 'exam-list' ? (
            <ExamListView onNavigate={setActiveView} />
          ) : activeView === 'exam-group' ? (
            <ExamGroupView onNavigate={setActiveView} />
          ) : activeView === 'exam-schedule' ? (
            <ExamScheduleView onNavigate={setActiveView} />
          ) : activeView === 'marks-register' ? (
            <MarksRegisterView onNavigate={setActiveView} />
          ) : activeView === 'marks-grade' ? (
            <MarksGradeView onNavigate={setActiveView} />
          ) : activeView === 'exam-division' ? (
            <DivisionView onNavigate={setActiveView} />
          ) : activeView === 'exam-attendance' ? (
            <ExamAttendanceView onNavigate={setActiveView} />
          ) : activeView === 'report-card' ? (
            <ReportCardView onNavigate={setActiveView} />
          ) : activeView === 'examination-report' ? (
            <ExaminationReportsView onNavigate={setActiveView} />
          ) : activeView === 'admit-card' ? (
            <AdmitCardView onNavigate={setActiveView} />
          ) : activeView === 'co-curricular-grade' ? (
            <CoCurricularGradeView onNavigate={setActiveView} />
          ) : activeView === 'teacher-remark' ? (
            <TeacherCommentView onNavigate={setActiveView} />
          ) : activeView === 'online-exam' ? (
            <OnlineExamListView onNavigate={setActiveView} />
          ) : activeView === 'question-bank' ? (
            <QuestionBankView onNavigate={setActiveView} />
          ) : activeView === 'online-exam-result' ? (
            <OnlineExamResultView onNavigate={setActiveView} />
          ) : (BATCH1_VIEW_IDS as readonly string[]).includes(activeView) ? (
            <Batch1ViewRenderer activeView={activeView} />
          ) : (BATCH2_VIEW_IDS as readonly string[]).includes(activeView) ? (
            <Batch2ViewRenderer activeView={activeView} />
          ) : (BATCH3_VIEW_IDS as readonly string[]).includes(activeView) ? (
            <Batch3ViewRenderer activeView={activeView} />
          ) : (BATCH4_VIEW_IDS as readonly string[]).includes(activeView) ? (
            <Batch4ViewRenderer activeView={activeView} />
          ) : activeView === 'set-institutions' ? (
            <AccessManagementView
              initialTab="institutions"
              onNavigate={setActiveView}
              currentUser={adminUser}
            />
          ) : activeView === 'set-logins' ? (
            <AccessManagementView
              initialTab="logins"
              onNavigate={setActiveView}
              currentUser={adminUser}
            />
          ) : activeView === 'set-roles' ? (
            <AccessManagementView
              initialTab="types"
              onNavigate={setActiveView}
              currentUser={adminUser}
            />
          ) : activeView === 'set-users' ? (
            <AccessManagementView
              initialTab="users"
              onNavigate={setActiveView}
              currentUser={adminUser}
            />
          ) : (BATCH5_VIEW_IDS as readonly string[]).includes(activeView) ? (
            <Batch5ViewRenderer activeView={activeView} />
          ) : activeView !== 'dashboard' ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center space-y-4">
              <div className="h-14 w-14 rounded-2xl bg-[#fff1ed] text-[#fe4f29] flex items-center justify-center text-2xl mx-auto shadow-sm">
                💼
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800 capitalize">
                  {activeView.replace('-', ' ')}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  This module is in progress. You can explore the active Admission Enquiry module below.
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setActiveView('admission-enquiry')}
                  className="px-4 py-2 bg-[#fe4f29] hover:bg-[#e03e22] text-white text-xs font-semibold rounded-lg shadow transition"
                >
                  Open Admission Enquiry
                </button>
                <button
                  onClick={() => setActiveView('dashboard')}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold rounded-lg transition"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          ) : (
            <>
              {isSuperAdminUser(adminUser) ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#fe4f29]">
                      Platform Overview
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-900 tracking-tight mt-1">
                      Super Admin Console
                    </h2>
                    <p className="text-sm text-slate-700 mt-1 font-medium max-w-2xl">
                      Manage schools and colleges from the left menu. Each campus Admin then manages
                      their own staff and students.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveView('set-institutions')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#fe4f29] text-white text-xs font-bold"
                    >
                      <Building2 className="h-4 w-4" />
                      Manage Schools & Colleges
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('set-users')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#ffd5cb] bg-[#fff7f4] text-[#c9341c] text-xs font-bold"
                    >
                      <Users className="h-4 w-4" />
                      Institution Admins
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('set-roles')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-xs font-bold"
                    >
                      User Types & Permissions
                    </button>
                  </div>
                </div>
              ) : null}

              {!isSuperAdminUser(adminUser) && (
              <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#fe4f29]">Overview</p>
                  <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                    {adminUser.institutionName
                      ? `${adminUser.institutionName} Dashboard`
                      : 'Campus Dashboard'}
                  </h2>
                  <p className="text-sm text-slate-700 mt-0.5 font-medium">
                    Manage staff, students, academics, and campus operations.
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <button
                    onClick={handleRefresh}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#fe4f29] hover:text-[#e03e22] transition"
                  >
                    <RotateCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                    <span>Refresh Dashboard</span>
                  </button>
                  <span className="text-[11px] text-slate-600 font-medium">
                    Updated {refreshMinutes} mins ago
                  </span>
                </div>
              </div>

              {(() => {
                const formatLakhs = (val: number) => {
                  if (!val) return '₹ 0';
                  if (val >= 10000000) return `₹ ${(val / 10000000).toFixed(2)} Cr`;
                  if (val >= 100000) return `₹ ${(val / 100000).toFixed(2)} L`;
                  if (val >= 1000) return `₹ ${(val / 1000).toFixed(1)} k`;
                  return `₹ ${val.toLocaleString('en-IN')}`;
                };

                const MetricCard = ({
                  title,
                  value,
                  illustration,
                  onClick,
                  badge,
                  titleHint,
                }: {
                  title: string;
                  value: React.ReactNode;
                  illustration: React.ReactNode;
                  onClick: () => void;
                  badge?: string;
                  titleHint?: string;
                }) => (
                  <button
                    type="button"
                    onClick={onClick}
                    title={titleHint || title}
                    className="metric-card relative w-full text-left p-4 min-h-[132px] flex items-center gap-3 active:scale-[0.99]"
                  >
                    {badge && (
                      <span className="absolute top-3 right-3 rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                        {badge}
                      </span>
                    )}
                    <div className="shrink-0 scale-90 origin-left">{illustration}</div>
                    <div className="min-w-0 flex-1 pr-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-700">{title}</p>
                      <div className="mt-1 text-2xl font-extrabold text-slate-900 tracking-tight">{value}</div>
                    </div>
                  </button>
                );

                return (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                      <MetricCard
                        title="Today's Enquiry"
                        value={stats.todayEnquiries}
                        illustration={<HeadsetIllustration />}
                        onClick={() => {
                          setActiveView('admission-enquiry');
                          setOpenMenu('Front Office');
                        }}
                      />
                      <MetricCard
                        title="Today's Follow Up"
                        value={stats.todayFollowUps}
                        illustration={<FollowUpIllustration />}
                        onClick={() => {
                          setActiveView('admission-enquiry');
                          setOpenMenu('Front Office');
                        }}
                      />
                      <MetricCard
                        title="Students"
                        value={stats.totalStudents}
                        illustration={<StudentIllustration />}
                        onClick={() => {
                          setActiveView('student-details');
                          setOpenMenu('Student Info');
                        }}
                      />
                      <MetricCard
                        title="Student Presence"
                        value={stats.studentPresent}
                        badge="Today"
                        illustration={<PresenceIllustration />}
                        onClick={() => {
                          setActiveView('student-attendance');
                          setOpenMenu('Attendance');
                        }}
                      />
                      <MetricCard
                        title="Monthly Fees"
                        value={stats.monthlyFees.toLocaleString('en-IN')}
                        illustration={<FeesIllustration />}
                        onClick={() => {
                          setActiveView('collect-fee');
                          setOpenMenu('Fees Collection');
                        }}
                      />
                      <MetricCard
                        title="Income / Expense"
                        badge="Monthly"
                        value={
                          <div className="flex flex-wrap items-center gap-1.5 text-sm">
                            <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 font-bold">
                              {formatLakhs(stats.totalIncome)}
                            </span>
                            <span className="text-slate-500 font-semibold">/</span>
                            <span className="text-rose-800 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200 font-bold">
                              {formatLakhs(stats.totalExpense)}
                            </span>
                          </div>
                        }
                        illustration={<IncomeExpenseIllustration />}
                        titleHint={`Total Income: ₹ ${stats.totalIncome.toLocaleString('en-IN')} | Total Expense: ₹ ${stats.totalExpense.toLocaleString('en-IN')}`}
                        onClick={() => {
                          setActiveView('search-income');
                          setOpenMenu('Income');
                        }}
                      />
                      <MetricCard
                        title="Staff"
                        value={stats.totalStaff}
                        illustration={<StaffIllustration />}
                        onClick={() => {
                          setActiveView('hr-staff');
                          setOpenMenu('Human Resource');
                        }}
                      />
                      <MetricCard
                        title="Staff Presence"
                        value={stats.staffPresent}
                        badge="Today"
                        illustration={<StaffPresenceIllustration />}
                        onClick={() => {
                          setActiveView('hr-attendance');
                          setOpenMenu('Human Resource');
                        }}
                      />
                    </div>

                    <div className="metric-card p-4 md:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-sm tracking-tight">Upcoming Birthdays</h4>
                          <p className="text-xs text-slate-700 mt-0.5 font-medium">Next 7 days · notifications active</p>
                        </div>
                        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                          <button
                            onClick={() => setBirthdayTab('student')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                              birthdayTab === 'student'
                                ? 'bg-white text-[#c9341c] shadow-sm border border-[#ffd5cb]'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Student
                          </button>
                          <button
                            onClick={() => setBirthdayTab('staff')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                              birthdayTab === 'staff'
                                ? 'bg-white text-[#c9341c] shadow-sm border border-[#ffd5cb]'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Staff
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {(birthdayTab === 'student'
                          ? stats.studentBirthdays || studentBirthdays
                          : stats.staffBirthdays || staffBirthdays
                        )
                          .slice(0, 3)
                          .map((item, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                if (birthdayTab === 'student') {
                                  setActiveView('student-details');
                                  setOpenMenu('Student Info');
                                } else {
                                  setActiveView('hr-staff');
                                  setOpenMenu('Human Resource');
                                }
                              }}
                              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-[#fff7f4] hover:border-[#ffd5cb] px-3 py-2.5 text-left transition cursor-pointer"
                            >
                              <div className={`h-9 w-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${item.avatarBg}`}>
                                {item.initials}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                                <p className="text-[11px] font-semibold text-slate-700">{item.date} · Birthday</p>
                              </div>
                            </button>
                          ))}
                      </div>
                    </div>
                  </>
                );
              })()}
              </>
              )}
            </>
          )}

          {/* ERP System Footer */}
          <footer className="pt-6 pb-2 text-center text-xs text-slate-700 font-semibold select-none">
            © 2026 Electro Institute · EINOPAS ERP · Powered by Electro AI Lab
          </footer>
        </main>
      </div>
    </div>
  );
}
