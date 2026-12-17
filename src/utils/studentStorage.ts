import { SEED_STUDENTS } from '../data/studentsSeed';
import { AdminUser, Student, StudentInput } from '../types/student';

const STUDENTS_KEY = 'cs_students_v1';
const ADMIN_SESSION_KEY = 'cs_admin_session_v1';

const DEFAULT_ADMIN: AdminUser = {
  username: 'registrar',
  fullName: 'Dr. Kavita Menon',
  role: 'Chief Registrar',
  email: 'registrar@campussphere.edu'
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore restricted storage errors
  }
}

export function getStoredStudents(): Student[] {
  const existing = readJson<Student[] | null>(STUDENTS_KEY, null);
  if (existing === null) {
    writeJson(STUDENTS_KEY, SEED_STUDENTS);
    return SEED_STUDENTS;
  }
  return existing;
}

export function validateStudentInput(
  input: StudentInput,
  existingStudents: Student[],
  editingId?: string
): Record<string, string> {
  const errors: Record<string, string> = {};
  const cleanUsn = input.usn.trim().toUpperCase();
  const cleanEmail = input.email.trim().toLowerCase();
  const digitsPhone = input.phone.replace(/[^0-9]/g, '');

  if (!/^[A-Z0-9]{6,15}$/.test(cleanUsn)) {
    errors.usn = 'USN must be 6–15 alphanumeric characters (e.g. 1CS24CS001).';
  } else if (
    existingStudents.some((s) => s.usn.toUpperCase() === cleanUsn && s.id !== editingId)
  ) {
    errors.usn = 'This USN is already registered to another student.';
  }

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Student full name must be at least 2 characters.';
  }

  if (!input.department.trim()) {
    errors.department = 'Please select a department / branch.';
  }

  if (!input.yearSemester.trim()) {
    errors.yearSemester = 'Please select year / semester.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.';
  } else if (
    existingStudents.some((s) => s.email.toLowerCase() === cleanEmail && s.id !== editingId)
  ) {
    errors.email = 'This email address is already associated with another record.';
  }

  if (!/^[0-9]{10,15}$/.test(digitsPhone)) {
    errors.phone = 'Phone number must contain 10 to 15 digits.';
  }

  if (input.address.trim().length < 6) {
    errors.address = 'Please enter a complete residential address.';
  }

  return errors;
}

export function createStudentRecord(input: StudentInput): {
  ok: boolean;
  students: Student[];
  created?: Student;
  error?: string;
} {
  const current = getStoredStudents();
  const errors = validateStudentInput(input, current);
  const firstError = Object.values(errors)[0];
  if (firstError) {
    return { ok: false, students: current, error: firstError };
  }

  const now = new Date().toISOString();
  const created: Student = {
    id: 'stu-' + Date.now(),
    usn: input.usn.trim().toUpperCase(),
    fullName: input.fullName.trim(),
    department: input.department.trim(),
    yearSemester: input.yearSemester.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.replace(/[^0-9]/g, ''),
    address: input.address.trim(),
    createdAt: now,
    updatedAt: now
  };

  const next = [created, ...current];
  writeJson(STUDENTS_KEY, next);
  return { ok: true, students: next, created };
}

export function updateStudentRecord(
  id: string,
  input: StudentInput
): {
  ok: boolean;
  students: Student[];
  updated?: Student;
  error?: string;
} {
  const current = getStoredStudents();
  const errors = validateStudentInput(input, current, id);
  const firstError = Object.values(errors)[0];
  if (firstError) {
    return { ok: false, students: current, error: firstError };
  }

  const now = new Date().toISOString();
  let updated: Student | undefined;
  const next = current.map((s) => {
    if (s.id === id) {
      updated = {
        ...s,
        usn: input.usn.trim().toUpperCase(),
        fullName: input.fullName.trim(),
        department: input.department.trim(),
        yearSemester: input.yearSemester.trim(),
        email: input.email.trim().toLowerCase(),
        phone: input.phone.replace(/[^0-9]/g, ''),
        address: input.address.trim(),
        updatedAt: now
      };
      return updated;
    }
    return s;
  });

  writeJson(STUDENTS_KEY, next);
  return { ok: true, students: next, updated };
}

export function deleteStudentRecord(id: string): Student[] {
  const current = getStoredStudents();
  const next = current.filter((s) => s.id !== id);
  writeJson(STUDENTS_KEY, next);
  return next;
}

export function resetSeedStudents(): Student[] {
  writeJson(STUDENTS_KEY, SEED_STUDENTS);
  return SEED_STUDENTS;
}

export function exportStudentsToCsv(students: Student[]): void {
  const headers = ['USN', 'Student Name', 'Department', 'Year / Semester', 'Email', 'Phone', 'Address'];
  const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = students.map((s) =>
    [s.usn, s.fullName, s.department, s.yearSemester, s.email, s.phone, s.address].map(escape).join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `campussphere-students-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getAdminSession(): AdminUser | null {
  const status = localStorage.getItem(ADMIN_SESSION_KEY);
  if (status === 'logged_out') return null;
  return DEFAULT_ADMIN;
}

export function loginAdminSession(username: string, password: string): { ok: boolean; user?: AdminUser; error?: string } {
  const u = username.trim().toLowerCase();
  if ((u === 'registrar' || u === 'registrar@campussphere.edu') && password === 'admin123') {
    localStorage.setItem(ADMIN_SESSION_KEY, 'logged_in');
    return { ok: true, user: DEFAULT_ADMIN };
  }
  return { ok: false, error: 'Invalid credentials. Try registrar / admin123.' };
}

export function logoutAdminSession(): void {
  localStorage.setItem(ADMIN_SESSION_KEY, 'logged_out');
}
