import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  GraduationCap,
  Pencil,
  Plus,
  UserPlus,
  Users
} from 'lucide-react';
import { DEPARTMENTS, YEAR_SEMESTERS } from '../data/studentsSeed';
import { Student, StudentInput } from '../types/student';
import { validateStudentInput } from '../utils/studentStorage';
import { CampusView } from './Sidebar';

interface DashboardViewProps {
  students: Student[];
  onNavigate: (view: CampusView) => void;
  onFilterDepartment: (deptName: string) => void;
  onOpenAddModal: () => void;
  onQuickAddStudent: (input: StudentInput) => boolean;
  onViewStudent: (student: Student) => void;
  onEditStudent: (student: Student) => void;
  onExportCsv: () => void;
}

const EMPTY_QUICK_FORM: StudentInput = {
  usn: '',
  fullName: '',
  department: DEPARTMENTS[0].name,
  yearSemester: YEAR_SEMESTERS[0],
  email: '',
  phone: '',
  address: ''
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  students,
  onNavigate,
  onFilterDepartment,
  onOpenAddModal,
  onQuickAddStudent,
  onViewStudent,
  onEditStudent,
  onExportCsv
}) => {
  const [quickAddOpen, setQuickAddOpen] = useState(true);
  const [quickForm, setQuickForm] = useState<StudentInput>(EMPTY_QUICK_FORM);
  const [quickErrors, setQuickErrors] = useState<Record<string, string>>({});

  const handleQuickField = (field: keyof StudentInput, value: string) => {
    setQuickForm((prev) => ({ ...prev, [field]: value }));
    if (quickErrors[field]) {
      setQuickErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateStudentInput(quickForm, students);
    if (Object.keys(errs).length > 0) {
      setQuickErrors(errs);
      return;
    }
    const saved = onQuickAddStudent(quickForm);
    if (saved) {
      setQuickForm(EMPTY_QUICK_FORM);
      setQuickErrors({});
    }
  };
  const totalStudents = students.length;

  const deptStats = DEPARTMENTS.map((dept) => {
    const count = students.filter((s) => s.department === dept.name).length;
    const pct = totalStudents > 0 ? Math.round((count * 1000) / totalStudents) / 10 : 0;
    return { ...dept, count, pct };
  }).sort((a, b) => b.count - a.count);

  const activeDeptCount = deptStats.filter((d) => d.count > 0).length;
  const finalYearCount = students.filter((s) => s.yearSemester.startsWith('4th Year')).length;
  const firstYearCount = students.filter((s) => s.yearSemester.startsWith('1st Year')).length;
  const maxDeptCount = Math.max(1, ...deptStats.map((d) => d.count));

  const yearCohorts = ['1st Year', '2nd Year', '3rd Year', '4th Year'].map((yearLabel) => {
    const count = students.filter((s) => s.yearSemester.startsWith(yearLabel)).length;
    const pct = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
    return { yearLabel, count, pct };
  });

  const recentStudents = [...students]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  // Build SVG Donut chart segments
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativeFraction = 0;
  const donutSegments = deptStats
    .filter((d) => d.count > 0)
    .map((d) => {
      const fraction = d.count / Math.max(1, totalStudents);
      const length = fraction * circumference;
      const offset = -cumulativeFraction * circumference;
      cumulativeFraction += fraction;
      return { ...d, length, offset };
    });

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Midnight Navy + Electric Blue + Cyan Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl campus-navy-surface p-6 sm:p-8 text-white shadow-xl shadow-slate-900/15">
        <div
          className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/4 w-72 h-72 rounded-full bg-blue-500/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-300 tracking-wide mb-2">
              Student Record Management · Enrollment &amp; Analytics
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              CampusSphere Student Management Overview
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Monitor enrollment across engineering departments, add new students, inspect student profiles, and maintain accurate academic records in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenAddModal}
              className="btn-press px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 rounded-xl inline-flex items-center gap-2 cursor-pointer shadow-md shadow-cyan-950/30 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Add Student</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('students')}
              className="btn-press px-4 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Student Directory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onExportCsv}
              className="btn-press px-4 py-2.5 text-sm font-semibold text-cyan-200 bg-white/5 hover:bg-white/15 border border-white/15 rounded-xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label="Enrollment KPIs" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="campus-card-hover bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Students</p>
            <p className="font-mono text-3xl font-bold text-[#071124] mt-1">{totalStudents}</p>
            <p className="text-xs text-slate-500 mt-1">Active enrolled records</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="campus-card-hover bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Active Departments</p>
            <p className="font-mono text-3xl font-bold text-blue-700 mt-1">{activeDeptCount}</p>
            <p className="text-xs text-slate-500 mt-1">Across {DEPARTMENTS.length} branches</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700">
            <Building2 className="w-5 h-5" />
          </div>
        </div>

        <div className="campus-card-hover bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Final Year Cohort</p>
            <p className="font-mono text-3xl font-bold text-cyan-700 mt-1">{finalYearCount}</p>
            <p className="text-xs text-slate-500 mt-1">4th Year / 7th–8th Sem</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>

        <div className="campus-card-hover bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">First Year Intake</p>
            <p className="font-mono text-3xl font-bold text-indigo-700 mt-1">{firstYearCount}</p>
            <p className="text-xs text-slate-500 mt-1">1st Year / 1st–2nd Sem</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
            <Users className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Inline Add Student Panel */}
      <section
        aria-label="Add Student Form"
        className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden"
      >
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200/80 flex items-center justify-between gap-4 bg-gradient-to-r from-[#060E1F]/[0.03] via-blue-50/40 to-cyan-50/40">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shrink-0 shadow-sm">
              <UserPlus className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">Add Student</h2>
              <p className="text-xs text-slate-500 truncate">
                Register a new student record directly from the dashboard
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setQuickAddOpen((prev) => !prev)}
            className="btn-press px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>{quickAddOpen ? 'Hide Form' : 'Show Form'}</span>
            {quickAddOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {quickAddOpen && (
          <form onSubmit={handleQuickSubmit} className="p-5 sm:p-6 space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="dash-usn" className="block text-xs font-semibold text-slate-700 mb-1">
                  USN *
                </label>
                <input
                  id="dash-usn"
                  type="text"
                  value={quickForm.usn}
                  onChange={(e) => handleQuickField('usn', e.target.value.toUpperCase())}
                  placeholder="e.g. 1CS25CS050"
                  className={`w-full px-3 py-2 text-sm font-mono uppercase rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    quickErrors.usn ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                  }`}
                />
                {quickErrors.usn && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{quickErrors.usn}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="dash-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Student Name *
                </label>
                <input
                  id="dash-name"
                  type="text"
                  value={quickForm.fullName}
                  onChange={(e) => handleQuickField('fullName', e.target.value)}
                  placeholder="Full name"
                  className={`w-full px-3 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    quickErrors.fullName ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                  }`}
                />
                {quickErrors.fullName && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{quickErrors.fullName}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="dash-dept" className="block text-xs font-semibold text-slate-700 mb-1">
                  Department / Branch *
                </label>
                <select
                  id="dash-dept"
                  value={quickForm.department}
                  onChange={(e) => handleQuickField('department', e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d.code} value={d.name}>
                      {d.name} ({d.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="dash-year" className="block text-xs font-semibold text-slate-700 mb-1">
                  Year / Semester *
                </label>
                <select
                  id="dash-year"
                  value={quickForm.yearSemester}
                  onChange={(e) => handleQuickField('yearSemester', e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  {YEAR_SEMESTERS.map((ys) => (
                    <option key={ys} value={ys}>
                      {ys}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="dash-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="dash-email"
                  type="email"
                  value={quickForm.email}
                  onChange={(e) => handleQuickField('email', e.target.value)}
                  placeholder="student@campussphere.edu"
                  className={`w-full px-3 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    quickErrors.email ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                  }`}
                />
                {quickErrors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{quickErrors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="dash-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number *
                </label>
                <input
                  id="dash-phone"
                  type="tel"
                  value={quickForm.phone}
                  onChange={(e) => handleQuickField('phone', e.target.value)}
                  placeholder="10-digit mobile"
                  className={`w-full px-3 py-2 text-sm font-mono rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    quickErrors.phone ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                  }`}
                />
                {quickErrors.phone && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{quickErrors.phone}</span>
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="dash-address" className="block text-xs font-semibold text-slate-700 mb-1">
                  Address *
                </label>
                <input
                  id="dash-address"
                  type="text"
                  value={quickForm.address}
                  onChange={(e) => handleQuickField('address', e.target.value)}
                  placeholder="House/Flat No., Street, Locality, City"
                  className={`w-full px-3 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    quickErrors.address ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                  }`}
                />
                {quickErrors.address && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{quickErrors.address}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setQuickForm(EMPTY_QUICK_FORM);
                  setQuickErrors({});
                }}
                className="btn-press px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
              >
                Clear
              </button>
              <button
                type="submit"
                className="btn-press px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 rounded-lg inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <UserPlus className="w-4 h-4" />
                <span>Add Student</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Department-Wise Analytics Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Bar Chart */}
        <div className="lg:col-span-7 bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Department-Wise Enrollment</h2>
              <p className="text-xs text-slate-500 mt-0.5">Click any department bar to view its student records</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('departments')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer whitespace-nowrap"
            >
              View Branches
            </button>
          </div>

          <div className="space-y-4">
            {deptStats.map((dept) => {
              const barWidth = Math.round((dept.count / maxDeptCount) * 100);
              return (
                <button
                  key={dept.code}
                  type="button"
                  onClick={() => onFilterDepartment(dept.name)}
                  className="w-full text-left group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-slate-800 group-hover:text-blue-700 transition-colors">
                      {dept.name} <span className="font-mono text-slate-400">({dept.code})</span>
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {dept.count} <span className="text-slate-400 font-normal">({dept.pct}%)</span>
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${barWidth}%`,
                        backgroundColor: dept.colorHex
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* SVG Donut Share & Year Breakdown */}
        <div className="lg:col-span-5 bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Branch Distribution Share</h2>
            <p className="text-xs text-slate-500 mt-0.5">Proportional share across active departments</p>

            <div className="mt-5 flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-36 h-36 shrink-0">
                <svg className="w-36 h-36 -rotate-90" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="14" />
                  {donutSegments.map((seg) => (
                    <circle
                      key={seg.code}
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke={seg.colorHex}
                      strokeWidth="14"
                      strokeDasharray={`${seg.length} ${circumference}`}
                      strokeDashoffset={seg.offset}
                      className="transition-all duration-500"
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-2xl font-bold text-[#071124]">{totalStudents}</span>
                  <span className="text-[11px] text-slate-500">Students</span>
                </div>
              </div>

              <div className="flex-1 w-full space-y-2">
                {deptStats.map((dept) => (
                  <div key={dept.code} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-slate-700 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: dept.colorHex }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{dept.code}</span>
                    </span>
                    <span className="font-mono font-semibold text-slate-900">{dept.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-700 mb-3">Academic Year Distribution</p>
            <div className="grid grid-cols-4 gap-2">
              {yearCohorts.map((y) => (
                <div key={y.yearLabel} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
                  <p className="text-[11px] text-slate-500">{y.yearLabel}</p>
                  <p className="font-mono text-base font-bold text-slate-900 mt-0.5">{y.count}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recently Added Students */}
      <section className="bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recently Added Students</h2>
            <p className="text-xs text-slate-500 mt-0.5">Latest admissions and updated student profiles</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('students')}
            className="text-xs font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>Open Full Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentStudents.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-semibold text-slate-900">No student records yet</p>
            <button
              type="button"
              onClick={onOpenAddModal}
              className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg cursor-pointer"
            >
              Add First Student
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3 px-5">USN</th>
                  <th className="py-3 px-5">Student Name</th>
                  <th className="py-3 px-5">Department / Branch</th>
                  <th className="py-3 px-5">Year / Semester</th>
                  <th className="py-3 px-5">Email</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {recentStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3 px-5 font-mono font-semibold text-blue-700 whitespace-nowrap">
                      {student.usn}
                    </td>
                    <td className="py-3 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      {student.fullName}
                    </td>
                    <td className="py-3 px-5 text-slate-600">{student.department}</td>
                    <td className="py-3 px-5 text-slate-600 whitespace-nowrap">{student.yearSemester}</td>
                    <td className="py-3 px-5 text-slate-600">{student.email}</td>
                    <td className="py-3 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onViewStudent(student)}
                          className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg cursor-pointer"
                          title="View Details"
                          aria-label={`View ${student.fullName}`}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditStudent(student)}
                          className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg cursor-pointer"
                          title="Edit Student"
                          aria-label={`Edit ${student.fullName}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
