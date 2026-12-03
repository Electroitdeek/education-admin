export type DemoLogin = {
  role: string;
  name: string;
  email: string;
  password: string;
  scope: 'platform' | 'campus';
  notes?: string;
};

/** Seeded demo accounts for each user type (EINOPAS campus + platform roles). */
export const DEMO_USER_TYPE_LOGINS: DemoLogin[] = [
  {
    role: 'Super Admin',
    name: 'Super Admin',
    email: 'admin@einopas.edu.in',
    password: 'Admin@123',
    scope: 'platform',
    notes: 'Complete admin panel — all schools/colleges',
  },
  {
    role: 'System Admin',
    name: 'System Admin',
    email: 'systemadmin@einopas.edu.in',
    password: 'System@123',
    scope: 'platform',
    notes: 'Complete admin panel — all schools/colleges',
  },
  {
    role: 'System Admin Manager',
    name: 'System Admin Manager',
    email: 'sysmanager@einopas.edu.in',
    password: 'Manager@123',
    scope: 'platform',
    notes: 'Complete admin panel — all schools/colleges',
  },
  {
    role: 'Admin',
    name: 'Dr. R. K. Sharma (Principal)',
    email: 'principal@einopas.edu.in',
    password: 'Principal@123',
    scope: 'campus',
    notes: 'Campus Admin — own school/college only',
  },
  {
    role: 'Teacher',
    name: 'Prof. Ananya Sen',
    email: 'teacher@einopas.edu.in',
    password: 'Teacher@123',
    scope: 'campus',
  },
  {
    role: 'Teacher',
    name: 'Dr. Vikramaditya Rathore (HOD)',
    email: 'anatomy.hod@einopas.edu.in',
    password: 'Doctor@123',
    scope: 'campus',
  },
  {
    role: 'Accountant',
    name: 'Rajesh Verma',
    email: 'accountant@einopas.edu.in',
    password: 'Account@123',
    scope: 'campus',
  },
  {
    role: 'Receptionist',
    name: 'Pooja Rawat',
    email: 'receptionist@einopas.edu.in',
    password: 'Reception@123',
    scope: 'campus',
  },
  {
    role: 'Librarian',
    name: 'Manish Joshi',
    email: 'librarian@einopas.edu.in',
    password: 'Library@123',
    scope: 'campus',
  },
  {
    role: 'Transport Manager',
    name: 'Satish Gurjar',
    email: 'transport@einopas.edu.in',
    password: 'Transport@123',
    scope: 'campus',
  },
  {
    role: 'Hostel Warden',
    name: 'Sarla Devi',
    email: 'warden@einopas.edu.in',
    password: 'Warden@123',
    scope: 'campus',
  },
  {
    role: 'Exam Controller',
    name: 'Anil Kumar Gupta',
    email: 'exam@einopas.edu.in',
    password: 'Exam@123',
    scope: 'campus',
  },
  {
    role: 'Medical Officer',
    name: 'Dr. Neha Joshi',
    email: 'medical@einopas.edu.in',
    password: 'Medical@123',
    scope: 'campus',
  },
  {
    role: 'Student',
    name: 'Aarav Sharma',
    email: 'student@einopas.edu.in',
    password: 'Student@123',
    scope: 'campus',
    notes: 'Linked child: GIN-BSCN-2025-001',
  },
  {
    role: 'Student',
    name: 'Priya Verma',
    email: 'student2@einopas.edu.in',
    password: 'Student@123',
    scope: 'campus',
    notes: 'Linked child: GIN-GNM-2025-014',
  },
  {
    role: 'Parent',
    name: 'Suresh Sharma',
    email: 'parent@einopas.edu.in',
    password: 'Parent@123',
    scope: 'campus',
    notes: 'Sees only GIN-BSCN-2025-001',
  },
];
