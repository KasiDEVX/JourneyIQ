import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  GitFork,
  BarChart3,
  Layers,
  Users,
  Settings,
  HelpCircle,
  Activity,
  X,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  apiOnline: boolean | null;
}

const navItems = [
  { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Journeys', path: '/journeys', icon: GitFork },
  { name: 'Attribution', path: '/attribution', icon: BarChart3 },
  { name: 'Channels', path: '/channels', icon: Layers },
  { name: 'Customers', path: '/customers', icon: Users },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, apiOnline }) => {
  const location = useLocation();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity duration-150"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#0f0f10] text-[#ededed] flex flex-col justify-between transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] border-r border-[#ededed]/[0.08] ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top: Brand & Nav */}
        <div>
          <div className="h-14 flex items-center justify-between px-4 border-b border-[#ededed]/[0.08]">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-[#19191b] border border-[#ededed]/[0.1] flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#e54d1e]" />
              </div>
              <span className="text-base font-medium text-[#ededed] leading-none">
                JourneyIQ
              </span>
            </div>

            <button
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-[#85858b] hover:text-[#ededed] hover:bg-[#19191b] transition-colors duration-150"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="px-3 py-4">
            <div className="px-3 mb-2 text-xs font-medium text-[#85858b]">
              Analytics
            </div>
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  location.pathname === item.path ||
                  (item.path === '/dashboard' && location.pathname === '/');

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={onClose}
                    className={`h-9 flex items-center gap-2.5 px-3 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'sidebar-row-active'
                        : 'text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#19191b]'
                    }`}
                  >
                    <span className="w-4 h-4 flex items-center justify-center shrink-0">
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-[#e54d1e]' : 'text-[#85858b]'
                        }`}
                        strokeWidth={1.5}
                      />
                    </span>
                    <span className="truncate">{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-[#ededed]/[0.08] space-y-3">
          <div className="h-9 px-3 rounded-lg bg-[#19191b] border border-[#ededed]/[0.08] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#85858b]" strokeWidth={1.5} />
              <span className="text-[#a1a1a6] font-medium">API engine</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  apiOnline === true
                    ? 'bg-[#4cc38a]'
                    : apiOnline === false
                    ? 'bg-[#e5484d]'
                    : 'bg-[#d97706]'
                }`}
              />
              <span className="text-xs text-[#a1a1a6] font-mono tabular-nums">
                {apiOnline === true ? 'Live' : apiOnline === false ? 'Offline' : 'Connecting'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[#85858b] px-1 text-xs">
            <button className="flex items-center gap-1.5 py-1 px-2 rounded-md hover:text-[#ededed] hover:bg-[#19191b] transition-colors duration-150">
              <Settings className="w-4 h-4" strokeWidth={1.5} />
              <span>Config</span>
            </button>
            <button className="flex items-center gap-1.5 py-1 px-2 rounded-md hover:text-[#ededed] hover:bg-[#19191b] transition-colors duration-150">
              <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>Docs</span>
            </button>
          </div>

          <div className="pt-3 border-t border-[#ededed]/[0.08] flex items-center gap-2.5 px-1">
            <div className="w-8 h-8 rounded-lg bg-[#232325] border border-[#ededed]/[0.08] flex items-center justify-center text-xs font-medium text-[#ededed] shrink-0">
              GA
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-[#ededed] truncate">Marketing Ops</p>
              <p className="text-xs text-[#85858b] truncate">demo@journeyiq.io</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
