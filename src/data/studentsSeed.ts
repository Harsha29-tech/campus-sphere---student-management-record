import { DepartmentMeta, Student } from '../types/student';

export const DEPARTMENTS: DepartmentMeta[] = [
  {
    code: 'CSE',
    name: 'Computer Science & Engineering',
    colorHex: '#2563EB',
    badgeBg: 'bg-blue-50 border-blue-200',
    badgeText: 'text-blue-700'
  },
  {
    code: 'ISE',
    name: 'Information Science & Engineering',
    colorHex: '#06B6D4',
    badgeBg: 'bg-cyan-50 border-cyan-200',
    badgeText: 'text-cyan-700'
  },
  {
    code: 'AIDS',
    name: 'Artificial Intelligence & Data Science',
    colorHex: '#4F46E5',
    badgeBg: 'bg-indigo-50 border-indigo-200',
    badgeText: 'text-indigo-700'
  },
  {
    code: 'ECE',
    name: 'Electronics & Communication',
    colorHex: '#0284C7',
    badgeBg: 'bg-sky-50 border-sky-200',
    badgeText: 'text-sky-700'
  },
  {
    code: 'ME',
    name: 'Mechanical Engineering',
    colorHex: '#0F2145',
    badgeBg: 'bg-slate-100 border-slate-300',
    badgeText: 'text-slate-800'
  },
  {
    code: 'CV',
    name: 'Civil Engineering',
    colorHex: '#0D9488',
    badgeBg: 'bg-teal-50 border-teal-200',
    badgeText: 'text-teal-700'
  }
];

export const YEAR_SEMESTERS: string[] = [
  '1st Year / 1st Sem',
  '1st Year / 2nd Sem',
  '2nd Year / 3rd Sem',
  '2nd Year / 4th Sem',
  '3rd Year / 5th Sem',
  '3rd Year / 6th Sem',
  '4th Year / 7th Sem',
  '4th Year / 8th Sem'
];

export const SEED_STUDENTS: Student[] = [
  {
    id: 'stu-1',
    usn: '1CS25CS033',
    fullName: 'Tanvi Joshi',
    department: 'Computer Science & Engineering',
    yearSemester: '1st Year / 1st Sem',
    email: 'tanvi.joshi@campussphere.edu',
    phone: '9845011206',
    address: '91 HSR Layout Sector 2, Bengaluru, Karnataka 560102',
    createdAt: '2026-12-16T09:15:00Z',
    updatedAt: '2026-12-16T09:15:00Z'
  },
  {
    id: 'stu-2',
    usn: '1CS24AI019',
    fullName: 'Ishita Nair',
    department: 'Artificial Intelligence & Data Science',
    yearSemester: '2nd Year / 3rd Sem',
    email: 'ishita.nair@campussphere.edu',
    phone: '9845011204',
    address: '104 Malleswaram 8th Cross, Bengaluru, Karnataka 560003',
    createdAt: '2026-12-15T14:30:00Z',
    updatedAt: '2026-12-15T14:30:00Z'
  },
  {
    id: 'stu-3',
    usn: '1CS23CS001',
    fullName: 'Aarav Deshmukh',
    department: 'Computer Science & Engineering',
    yearSemester: '3rd Year / 5th Sem',
    email: 'aarav.deshmukh@campussphere.edu',
    phone: '9845011201',
    address: '42 Indiranagar 2nd Stage, Bengaluru, Karnataka 560038',
    createdAt: '2026-12-14T11:20:00Z',
    updatedAt: '2026-12-14T11:20:00Z'
  },
  {
    id: 'stu-4',
    usn: '1CS23CS014',
    fullName: 'Neha Kulkarni',
    department: 'Computer Science & Engineering',
    yearSemester: '3rd Year / 5th Sem',
    email: 'neha.kulkarni@campussphere.edu',
    phone: '9845011202',
    address: '18 Jayanagar 4th Block, Bengaluru, Karnataka 560011',
    createdAt: '2026-12-13T16:10:00Z',
    updatedAt: '2026-12-13T16:10:00Z'
  },
  {
    id: 'stu-5',
    usn: '1CS22IS008',
    fullName: 'Rohan Verma',
    department: 'Information Science & Engineering',
    yearSemester: '4th Year / 7th Sem',
    email: 'rohan.verma@campussphere.edu',
    phone: '9845011203',
    address: '77 Koramangala 6th Block, Bengaluru, Karnataka 560095',
    createdAt: '2026-12-12T10:05:00Z',
    updatedAt: '2026-12-12T10:05:00Z'
  },
  {
    id: 'stu-6',
    usn: '1CS23EC027',
    fullName: 'Siddharth Rao',
    department: 'Electronics & Communication',
    yearSemester: '3rd Year / 6th Sem',
    email: 'siddharth.rao@campussphere.edu',
    phone: '9845011205',
    address: '25 Basavanagudi Bull Temple Rd, Bengaluru, Karnataka 560004',
    createdAt: '2026-12-11T15:40:00Z',
    updatedAt: '2026-12-11T15:40:00Z'
  },
  {
    id: 'stu-7',
    usn: '1CS24IS022',
    fullName: 'Anjali Iyer',
    department: 'Information Science & Engineering',
    yearSemester: '2nd Year / 4th Sem',
    email: 'anjali.iyer@campussphere.edu',
    phone: '9845011208',
    address: '63 Whitefield ITPL Main Rd, Bengaluru, Karnataka 560066',
    createdAt: '2026-12-10T12:15:00Z',
    updatedAt: '2026-12-10T12:15:00Z'
  },
  {
    id: 'stu-8',
    usn: '1CS23AI005',
    fullName: 'Kabir Malhotra',
    department: 'Artificial Intelligence & Data Science',
    yearSemester: '3rd Year / 5th Sem',
    email: 'kabir.malhotra@campussphere.edu',
    phone: '9845011209',
    address: '30 JP Nagar 3rd Phase, Bengaluru, Karnataka 560078',
    createdAt: '2026-12-09T09:50:00Z',
    updatedAt: '2026-12-09T09:50:00Z'
  },
  {
    id: 'stu-9',
    usn: '1CS22ME011',
    fullName: 'Vikramaditya Hegde',
    department: 'Mechanical Engineering',
    yearSemester: '4th Year / 8th Sem',
    email: 'vikram.hegde@campussphere.edu',
    phone: '9845011207',
    address: '14 Sadashivanagar Main Rd, Bengaluru, Karnataka 560080',
    createdAt: '2026-12-08T17:00:00Z',
    updatedAt: '2026-12-08T17:00:00Z'
  },
  {
    id: 'stu-10',
    usn: '1CS24CV016',
    fullName: 'Meera Bhat',
    department: 'Civil Engineering',
    yearSemester: '2nd Year / 3rd Sem',
    email: 'meera.bhat@campussphere.edu',
    phone: '9845011210',
    address: '55 Rajajinagar 1st Block, Bengaluru, Karnataka 560010',
    createdAt: '2026-12-07T11:25:00Z',
    updatedAt: '2026-12-07T11:25:00Z'
  },
  {
    id: 'stu-11',
    usn: '1CS22CS045',
    fullName: 'Devika Menon',
    department: 'Computer Science & Engineering',
    yearSemester: '4th Year / 7th Sem',
    email: 'devika.menon@campussphere.edu',
    phone: '9845011211',
    address: '118 Richmond Town Langford Rd, Bengaluru, Karnataka 560025',
    createdAt: '2026-12-06T13:10:00Z',
    updatedAt: '2026-12-06T13:10:00Z'
  },
  {
    id: 'stu-12',
    usn: '1CS25EC009',
    fullName: 'Pranav Shetty',
    department: 'Electronics & Communication',
    yearSemester: '1st Year / 2nd Sem',
    email: 'pranav.shetty@campussphere.edu',
    phone: '9845011212',
    address: '29 Yelahanka New Town, Bengaluru, Karnataka 560064',
    createdAt: '2026-12-05T10:35:00Z',
    updatedAt: '2026-12-05T10:35:00Z'
  }
];
