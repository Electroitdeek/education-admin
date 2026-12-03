export type DemoLogin = {
  role: string;
  name: string;
  email: string;
  password: string;
  scope: 'platform' | 'campus';
  notes?: string;
};

/** Seeded demo accounts for each user type (GINOPAS campus + platform Super Admin). */
export const DEMO_USER_TYPE_LOGINS: DemoLogin[] = [
  {
    role: 'Super Admin',
    name: 'Super Admin',
    email: 'admin@ginopas.edu.in',
    password: 'Admin@123',
    scope: 'platform',
    notes: 'Manages schools & colleges',
  },
  {
    role: 'Admin',
    name: 'Dr. R. K. Sharma (Principal)',
    email: 'principal@ginopas.edu.in',
    password: 'Principal@123',
    scope: 'campus',
    notes: 'Campus Admin — staff & students',
  },
  {
    role: 'Teacher',
    name: 'Prof. Ananya Sen',
    email: 'teacher@ginopas.edu.in',
    password: 'Teacher@123',
    scope: 'campus',
  },
  {
    role: 'Teacher',
    name: 'Dr. Vikramaditya Rathore (HOD)',
    email: 'anatomy.hod@ginopas.edu.in',
    password: 'Doctor@123',
    scope: 'campus',
  },
  {
    role: 'Accountant',
    name: 'Rajesh Verma',
    email: 'accountant@ginopas.edu.in',
    password: 'Account@123',
    scope: 'campus',
  },
  {
    role: 'Receptionist',
    name: 'Pooja Rawat',
    email: 'receptionist@ginopas.edu.in',
    password: 'Reception@123',
    scope: 'campus',
  },
  {
    role: 'Librarian',
    name: 'Manish Joshi',
    email: 'librarian@ginopas.edu.in',
    password: 'Library@123',
    scope: 'campus',
  },
  {
    role: 'Transport Manager',
    name: 'Satish Gurjar',
    email: 'transport@ginopas.edu.in',
    password: 'Transport@123',
    scope: 'campus',
  },
  {
    role: 'Hostel Warden',
    name: 'Sarla Devi',
    email: 'warden@ginopas.edu.in',
    password: 'Warden@123',
    scope: 'campus',
  },
  {
    role: 'Exam Controller',
    name: 'Anil Kumar Gupta',
    email: 'exam@ginopas.edu.in',
    password: 'Exam@123',
    scope: 'campus',
  },
  {
    role: 'Medical Officer',
    name: 'Dr. Neha Joshi',
    email: 'medical@ginopas.edu.in',
    password: 'Medical@123',
    scope: 'campus',
  },
  {
    role: 'Student',
    name: 'Aarav Sharma',
    email: 'student@ginopas.edu.in',
    password: 'Student@123',
    scope: 'campus',
    notes: 'Linked child: GIN-BSCN-2025-001',
  },
  {
    role: 'Student',
    name: 'Priya Verma',
    email: 'student2@ginopas.edu.in',
    password: 'Student@123',
    scope: 'campus',
    notes: 'Linked child: GIN-GNM-2025-014',
  },
  {
    role: 'Parent',
    name: 'Suresh Sharma',
    email: 'parent@ginopas.edu.in',
    password: 'Parent@123',
    scope: 'campus',
    notes: 'Sees only GIN-BSCN-2025-001',
  },
];
