import React, { useEffect, useState } from 'react';
import { AlertCircle, Save, UserPlus, X } from 'lucide-react';
import { DEPARTMENTS, YEAR_SEMESTERS } from '../data/studentsSeed';
import { Student, StudentInput } from '../types/student';
import { validateStudentInput } from '../utils/studentStorage';

interface StudentFormModalProps {
  isOpen: boolean;
  editingStudent: Student | null;
  existingStudents: Student[];
  onClose: () => void;
  onSubmit: (input: StudentInput, editingId?: string) => void;
}

const EMPTY_FORM: StudentInput = {
  usn: '',
  fullName: '',
  department: DEPARTMENTS[0].name,
  yearSemester: YEAR_SEMESTERS[0],
  email: '',
  phone: '',
  address: ''
};

export const StudentFormModal: React.FC<StudentFormModalProps> = ({
  isOpen,
  editingStudent,
  existingStudents,
  onClose,
  onSubmit
}) => {
  const [form, setForm] = useState<StudentInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;
    if (editingStudent) {
      setForm({
        usn: editingStudent.usn,
        fullName: editingStudent.fullName,
        department: editingStudent.department,
        yearSemester: editingStudent.yearSemester,
        email: editingStudent.email,
        phone: editingStudent.phone,
        address: editingStudent.address
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [isOpen, editingStudent]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFieldChange = (field: keyof StudentInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateStudentInput(form, existingStudents, editingStudent?.id);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form, editingStudent?.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060E1F]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-form-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-up max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="campus-navy-surface px-6 py-4 flex items-center justify-between gap-4 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shrink-0">
              {editingStudent ? <Save className="w-4 h-4 text-white" /> : <UserPlus className="w-4 h-4 text-white" />}
            </div>
            <div>
              <h2 id="student-form-title" className="text-base font-bold text-white">
                {editingStudent ? 'Edit Student Record' : 'Enroll New Student'}
              </h2>
              <p className="text-xs text-cyan-200/85">
                {editingStudent
                  ? `Updating profile for ${editingStudent.usn}`
                  : 'Complete all 7 institutional student fields below'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* USN */}
            <div>
              <label htmlFor="student-usn" className="block text-xs font-semibold text-slate-700 mb-1.5">
                USN (University Seat Number) *
              </label>
              <input
                id="student-usn"
                type="text"
                value={form.usn}
                onChange={(e) => handleFieldChange('usn', e.target.value.toUpperCase())}
                placeholder="e.g. 1CS24CS042"
                className={`w-full px-3.5 py-2.5 text-sm font-mono uppercase rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  errors.usn ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                }`}
              />
              {errors.usn && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.usn}</span>
                </p>
              )}
            </div>

            {/* Full Name */}
            <div>
              <label htmlFor="student-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Student Full Name *
              </label>
              <input
                id="student-name"
                type="text"
                value={form.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                placeholder="e.g. Aditi Sharma"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  errors.fullName ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* Department */}
            <div>
              <label htmlFor="student-dept" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Department / Branch *
              </label>
              <select
                id="student-dept"
                value={form.department}
                onChange={(e) => handleFieldChange('department', e.target.value)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  errors.department ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                }`}
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.code} value={d.name}>
                    {d.name} ({d.code})
                  </option>
                ))}
              </select>
              {errors.department && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.department}</span>
                </p>
              )}
            </div>

            {/* Year / Semester */}
            <div>
              <label htmlFor="student-year" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Year / Semester *
              </label>
              <select
                id="student-year"
                value={form.yearSemester}
                onChange={(e) => handleFieldChange('yearSemester', e.target.value)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  errors.yearSemester ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                }`}
              >
                {YEAR_SEMESTERS.map((ys) => (
                  <option key={ys} value={ys}>
                    {ys}
                  </option>
                ))}
              </select>
              {errors.yearSemester && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.yearSemester}</span>
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="student-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address *
              </label>
              <input
                id="student-email"
                type="email"
                value={form.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="name@campussphere.edu"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  errors.email ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="student-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Phone Number *
              </label>
              <input
                id="student-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder="10-digit mobile number"
                className={`w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  errors.phone ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* Address */}
          <div>
            <label htmlFor="student-address" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Residential Address *
            </label>
            <textarea
              id="student-address"
              rows={3}
              value={form.address}
              onChange={(e) => handleFieldChange('address', e.target.value)}
              placeholder="House/Flat No., Street, Locality, City, PIN"
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none ${
                errors.address ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
              }`}
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.address}</span>
              </p>
            )}
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="btn-press px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-press px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 rounded-lg inline-flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>{editingStudent ? 'Save Changes' : 'Register Student'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
