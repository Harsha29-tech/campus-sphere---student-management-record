import React from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  UserPlus,
  Users,
  X
} from 'lucide-react';

export type CampusView = 'dashboard' | 'students' | 'departments';

interface SidebarProps {
  activeView: CampusView;
  collapsed: boolean;
  mobileOpen: boolean;
  totalStudents: number;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onNavigate: (view: CampusView) => void;
  onOpenAddModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  collapsed,
  mobileOpen,
  totalStudents,
  onToggleCollapse,
  onCloseMobile,
  onNavigate,
  onOpenAddModal
}) => {
  const navItems: { id: CampusView; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5 shrink-0" /> },
    { id: 'students', label: 'Student Directory', icon: <Users className="w-5 h-5 shrink-0" />, count: totalStudents },
    { id: 'departments', label: 'Departments', icon: <Building2 className="w-5 h-5 shrink-0" /> }
  ];

  const handleNav = (view: CampusView) => {
    onNavigate(view);
    onCloseMobile();
  };

  const sidebarBody = (isMobileDrawer: boolean) => {
    const isNarrow = collapsed && !isMobileDrawer;
    return (
      <div className="campus-navy-surface text-white h-full flex flex-col justify-between border-r border-slate-800/80 select-none">
        <div className="p-4 space-y-6">
          {/* Brand Row */}
          <div className={`flex items-center ${isNarrow ? 'justify-center' : 'justify-between'} gap-2 pb-4 border-b border-white/10`}>
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="flex items-center gap-2.5 cursor-pointer min-w-0"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shrink-0 shadow-md shadow-cyan-500/20">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              {!isNarrow && (
                <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap truncate">
                  CampusSphere
                </span>
              )}
            </button>

            {isMobileDrawer ? (
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
                aria-label="Close navigation drawer"
              >
                <X className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onToggleCollapse}
                className={`p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer transition-colors ${
                  isNarrow ? 'hidden' : 'block'
                }`}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
          </div>

          {isNarrow && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={onToggleCollapse}
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
                aria-label="Expand sidebar"
                title="Expand sidebar"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Primary Navigation */}
          <nav className="space-y-1.5" aria-label="Main Sidebar Navigation">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  title={isNarrow ? item.label : undefined}
                  className={`btn-press w-full flex items-center ${
                    isNarrow ? 'justify-center px-2' : 'justify-between px-3.5'
                  } py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-950/40'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {item.icon}
                    {!isNarrow && <span className="whitespace-nowrap truncate">{item.label}</span>}
                  </span>
                  {!isNarrow && typeof item.count === 'number' && (
                    <span className="font-mono text-xs text-cyan-100/90">{item.count}</span>
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onOpenAddModal();
              }}
              title={isNarrow ? 'Add Student' : undefined}
              className={`btn-press w-full flex items-center ${
                isNarrow ? 'justify-center px-2' : 'gap-3 px-3.5'
              } py-2.5 rounded-xl text-sm font-medium text-cyan-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer mt-2`}
            >
              <UserPlus className="w-5 h-5 shrink-0" />
              {!isNarrow && <span className="whitespace-nowrap">Add Student</span>}
            </button>
          </nav>
        </div>

        {/* Bottom Summary */}
        {!isNarrow && (
          <div className="p-4 border-t border-white/10">
            <div className="px-2">
              <p className="text-xs font-semibold text-white">Student Records</p>
              <p className="text-xs text-cyan-300/90 mt-0.5 font-mono">{totalStudents} enrolled</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-[width] duration-200 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{sidebarBody(false)}</div>
      </aside>

      {/* Mobile / Tablet Slide-Over Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#060E1F]/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-68 max-w-[85vw] h-full">
            {sidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
};
