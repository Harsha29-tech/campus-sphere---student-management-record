import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { DashboardView } from './components/DashboardView';
import { DepartmentsView } from './components/DepartmentsView';
import { CampusView, Sidebar } from './components/Sidebar';
import { StudentDetailModal } from './components/StudentDetailModal';
import { StudentFormModal } from './components/StudentFormModal';
import { StudentsDirectoryView } from './components/StudentsDirectoryView';
import { TopBar } from './components/TopBar';
import { Student, StudentInput, ToastNotice } from './types/student';
import {
  createStudentRecord,
  deleteStudentRecord,
  exportStudentsToCsv,
  getStoredStudents,
  resetSeedStudents,
  updateStudentRecord
} from './utils/studentStorage';

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => getStoredStudents());
  const [activeView, setActiveView] = useState<CampusView>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  const [deletingStudent, setDeletingStudent] = useState<Student | null>(null);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const pushToast = useCallback((type: 'success' | 'error', message: string) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
  }, []);

  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = window.setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setFormOpen(true);
  };

  const handleOpenEditModal = (student: Student) => {
    setEditingStudent(student);
    setFormOpen(true);
  };

  const handleSaveStudent = (input: StudentInput, editingId?: string) => {
    if (editingId) {
      const result = updateStudentRecord(editingId, input);
      if (!result.ok) {
        pushToast('error', result.error || 'Could not update student record.');
        return;
      }
      setStudents(result.students);
      setFormOpen(false);
      setEditingStudent(null);
      pushToast('success', `Updated record for ${input.fullName.trim()} (${input.usn.trim().toUpperCase()}).`);
    } else {
      const result = createStudentRecord(input);
      if (!result.ok) {
        pushToast('error', result.error || 'Could not add student record.');
        return;
      }
      setStudents(result.students);
      setFormOpen(false);
      pushToast('success', `Enrolled ${input.fullName.trim()} (${input.usn.trim().toUpperCase()}).`);
    }
  };

  const handleConfirmDelete = (student: Student) => {
    const next = deleteStudentRecord(student.id);
    setStudents(next);
    setDeletingStudent(null);
    if (viewingStudent?.id === student.id) {
      setViewingStudent(null);
    }
    pushToast('success', `Removed ${student.fullName} (${student.usn}) from records.`);
  };

  const handleFilterDepartment = (department: string) => {
    setSelectedDepartment(department);
    setActiveView('students');
  };

  const handleExportCsv = (records: Student[]) => {
    if (records.length === 0) {
      pushToast('error', 'No student records available to export.');
      return;
    }
    exportStudentsToCsv(records);
    pushToast('success', `Exported ${records.length} student record${records.length === 1 ? '' : 's'} to CSV.`);
  };

  const handleQuickAddStudent = (input: StudentInput): boolean => {
    const result = createStudentRecord(input);
    if (!result.ok) {
      pushToast('error', result.error || 'Could not add student record.');
      return false;
    }
    setStudents(result.students);
    pushToast('success', `Enrolled ${input.fullName.trim()} (${input.usn.trim().toUpperCase()}).`);
    return true;
  };

  const handleResetSampleData = () => {
    const fresh = resetSeedStudents();
    setStudents(fresh);
    setSelectedDepartment('all');
    pushToast('success', `Restored ${fresh.length} sample student records.`);
  };

  return (
    <div className="min-h-screen campus-canvas-bg flex text-slate-900">
      <Sidebar
        activeView={activeView}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        totalStudents={students.length}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNavigate={(view) => {
          if (view === 'students' && activeView !== 'students') {
            setSelectedDepartment('all');
          }
          setActiveView(view);
        }}
        onOpenAddModal={handleOpenAddModal}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activeView={activeView}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onToggleDesktopCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onOpenAddModal={handleOpenAddModal}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {activeView === 'dashboard' && (
            <DashboardView
              students={students}
              onNavigate={setActiveView}
              onFilterDepartment={handleFilterDepartment}
              onOpenAddModal={handleOpenAddModal}
              onQuickAddStudent={handleQuickAddStudent}
              onViewStudent={setViewingStudent}
              onEditStudent={handleOpenEditModal}
              onExportCsv={() => handleExportCsv(students)}
            />
          )}

          {activeView === 'students' && (
            <StudentsDirectoryView
              students={students}
              selectedDepartment={selectedDepartment}
              onSelectDepartment={setSelectedDepartment}
              onOpenAddModal={handleOpenAddModal}
              onViewStudent={setViewingStudent}
              onEditStudent={handleOpenEditModal}
              onRequestDelete={setDeletingStudent}
              onExportCsv={() => handleExportCsv(students)}
              onResetSampleData={handleResetSampleData}
            />
          )}

          {activeView === 'departments' && (
            <DepartmentsView
              students={students}
              onFilterDepartment={handleFilterDepartment}
            />
          )}
        </main>
      </div>

      <StudentFormModal
        isOpen={formOpen}
        editingStudent={editingStudent}
        existingStudents={students}
        onClose={() => {
          setFormOpen(false);
          setEditingStudent(null);
        }}
        onSubmit={handleSaveStudent}
      />

      <StudentDetailModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={handleOpenEditModal}
        onRequestDelete={setDeletingStudent}
      />

      <ConfirmDeleteModal
        student={deletingStudent}
        onCancel={() => setDeletingStudent(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

function ToastStack({
  toasts,
  onDismiss
}: {
  toasts: ToastNotice[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-xl border px-4 py-3 shadow-lg flex items-start gap-2.5 text-sm animate-fade-up ${
              isSuccess
                ? 'bg-[#060E1F] border-cyan-500/40 text-white'
                : 'bg-red-950 border-red-500/50 text-white'
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
            )}
            <p className="flex-1 text-xs sm:text-sm leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-0.5 text-slate-300 hover:text-white cursor-pointer shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
