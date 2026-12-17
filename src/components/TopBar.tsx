import React from 'react';
import { Menu, Plus } from 'lucide-react';
import { CampusView } from './Sidebar';

interface TopBarProps {
  activeView: CampusView;
  onOpenMobileMenu: () => void;
  onToggleDesktopCollapse: () => void;
  onOpenAddModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onOpenMobileMenu,
  onToggleDesktopCollapse,
  onOpenAddModal
}) => {
  const viewTitles: Record<CampusView, string> = {
    dashboard: 'Dashboard',
    students: 'Student Directory',
    departments: 'Departments'
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/85 backdrop-blur-md border-b border-slate-200/90 px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden btn-press p-2 -ml-1 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={onToggleDesktopCollapse}
          className="hidden lg:inline-flex btn-press p-2 -ml-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer"
          aria-label="Toggle sidebar width"
          title="Toggle sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="font-semibold text-slate-900 whitespace-nowrap">CampusSphere</span>
          <span className="text-slate-400" aria-hidden="true">/</span>
          <span className="font-medium text-blue-700 truncate">{viewTitles[activeView]}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenAddModal}
          className="btn-press px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Student</span>
        </button>
      </div>
    </header>
  );
};
