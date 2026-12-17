import React, { useState } from 'react';
import { Download, Eye, Pencil, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { DEPARTMENTS, YEAR_SEMESTERS } from '../data/studentsSeed';
import { Student } from '../types/student';

interface StudentsDirectoryViewProps {
  students: Student[];
  selectedDepartment: string;
  onSelectDepartment: (dept: string) => void;
  onOpenAddModal: () => void;
  onViewStudent: (student: Student) => void;
  onEditStudent: (student: Student) => void;
  onRequestDelete: (student: Student) => void;
  onExportCsv: () => void;
  onResetSampleData: () => void;
}

export const StudentsDirectoryView: React.FC<StudentsDirectoryViewProps> = ({
  students,
  selectedDepartment,
  onSelectDepartment,
  onOpenAddModal,
  onViewStudent,
  onEditStudent,
  onRequestDelete,
  onExportCsv,
  onResetSampleData
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [sortBy, setSortBy] = useState<'recent' | 'name' | 'usn'>('recent');

  const filtered = students
    .filter((s) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        s.fullName.toLowerCase().includes(q) ||
        s.usn.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q);
      const matchesDept = selectedDepartment === 'all' || s.department === selectedDepartment;
      const matchesYear = selectedYear === 'all' || s.yearSemester === selectedYear;
      return matchesSearch && matchesDept && matchesYear;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.fullName.localeCompare(b.fullName);
      if (sortBy === 'usn') return a.usn.localeCompare(b.usn);
      return b.createdAt.localeCompare(a.createdAt);
    });

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Student Directory</h1>
          <p className="text-sm text-slate-600 mt-1">
            Showing <span className="font-mono font-semibold text-slate-900">{filtered.length}</span> of{' '}
            <span className="font-mono font-semibold text-slate-900">{students.length}</span> student records
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onResetSampleData}
            className="btn-press px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sample Data</span>
          </button>
          <button
            type="button"
            onClick={onExportCsv}
            className="btn-press px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="btn-press px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 rounded-lg inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Search & Multi-Filter Toolbar */}
      <div className="bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3 shadow-sm">
        <div className="relative md:col-span-5">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Student Name or USN..."
            aria-label="Search students by name or USN"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedDepartment}
            onChange={(e) => onSelectDepartment(e.target.value)}
            aria-label="Filter by Department"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600"
          >
            <option value="all">All Departments</option>
            {DEPARTMENTS.map((d) => (
              <option key={d.code} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            aria-label="Filter by Year and Semester"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600"
          >
            <option value="all">All Semesters</option>
            {YEAR_SEMESTERS.map((ys) => (
              <option key={ys} value={ys}>
                {ys}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'recent' | 'name' | 'usn')}
            aria-label="Sort students"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600"
          >
            <option value="recent">Newest First</option>
            <option value="name">Name (A–Z)</option>
            <option value="usn">USN (Asc)</option>
          </select>
        </div>
      </div>

      {/* High-Density Student Data Grid */}
      <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-base font-semibold text-slate-900">No matching student records found</p>
            <p className="text-sm text-slate-500 mt-1">
              Adjust your search query or department filters, or add a new student record.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onSelectDepartment('all');
                  setSelectedYear('all');
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Clear Filters
              </button>
              <button
                type="button"
                onClick={onOpenAddModal}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 cursor-pointer"
              >
                + Add Student
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3.5 px-4">USN</th>
                  <th className="py-3.5 px-4">Student Name</th>
                  <th className="py-3.5 px-4">Department / Branch</th>
                  <th className="py-3.5 px-4">Year / Semester</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Phone</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((student) => (
                  <tr key={student.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-blue-700 whitespace-nowrap">
                      {student.usn}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onViewStudent(student)}
                        className="font-semibold text-slate-900 hover:text-blue-700 text-left cursor-pointer"
                      >
                        {student.fullName}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{student.department}</td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{student.yearSemester}</td>
                    <td className="py-3 px-4 text-slate-600">{student.email}</td>
                    <td className="py-3 px-4 font-mono text-slate-700 whitespace-nowrap">{student.phone}</td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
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
                        <button
                          type="button"
                          onClick={() => onRequestDelete(student)}
                          className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="Delete Student"
                          aria-label={`Delete ${student.fullName}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
