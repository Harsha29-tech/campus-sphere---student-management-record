export interface Student {
  id: string;
  usn: string;
  fullName: string;
  department: string;
  yearSemester: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export type StudentInput = Omit<Student, 'id' | 'createdAt' | 'updatedAt'>;

export interface DepartmentMeta {
  code: string;
  name: string;
  colorHex: string;
  badgeBg: string;
  badgeText: string;
}

export interface AdminUser {
  username: string;
  fullName: string;
  role: string;
  email: string;
}

export interface ToastNotice {
  id: string;
  type: 'success' | 'error';
  message: string;
}
