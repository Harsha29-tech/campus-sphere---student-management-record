import React from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { DEPARTMENTS } from '../data/studentsSeed';
import { Student } from '../types/student';

interface DepartmentsViewProps {
  students: Student[];
  onFilterDepartment: (deptName: string) => void;
}

export const DepartmentsView: React.FC<DepartmentsViewProps> = ({
  students,
  onFilterDepartment
}) => {
  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Academic Departments</h1>
        <p className="text-sm text-slate-600 mt-1">
          Departmental student headcounts and year-wise distribution across all academic branches.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {DEPARTMENTS.map((dept) => {
          const deptStudents = students.filter((s) => s.department === dept.name);
          const count = deptStudents.length;
          const pct = students.length > 0 ? Math.round((count * 1000) / students.length) / 10 : 0;

          const yearBreakdown = ['1st Year', '2nd Year', '3rd Year', '4th Year'].map((yr) => ({
            label: yr,
            count: deptStudents.filter((s) => s.yearSemester.startsWith(yr)).length
          }));

          return (
            <div
              key={dept.code}
              className="campus-card-hover bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center ${dept.badgeBg} ${dept.badgeText}`}
                  >
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {dept.code} · {pct}% share
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 mb-1">{dept.name}</h2>
                <p className="font-mono text-2xl font-bold text-blue-700 mt-2">
                  {count} <span className="text-xs font-sans font-normal text-slate-500">enrolled students</span>
                </p>

                <div className="grid grid-cols-4 gap-2 mt-5 pt-4 border-t border-slate-100">
                  {yearBreakdown.map((y) => (
                    <div key={y.label} className="text-center">
                      <p className="text-[11px] text-slate-500">{y.label}</p>
                      <p className="font-mono text-sm font-semibold text-slate-900 mt-0.5">{y.count}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onFilterDepartment(dept.name)}
                  className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>View {dept.code} Students</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
