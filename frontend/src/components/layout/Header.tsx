import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  apiOnline: boolean | null;
  lastUpdated: Date | null;
}

const ROUTE_TITLES: Record<string, string> = {
  '/dashboard': 'Overview',
  '/journeys': 'Journeys',
  '/attribution': 'Attribution',
  '/channels': 'Channels',
  '/customers': 'Customers',
};

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  onRefresh,
  isRefreshing,
  apiOnline,
}) => {
  const location = useLocation();
  const baseRoute = '/' + (location.pathname.split('/')[1] || 'dashboard');
  const pageTitle = ROUTE_TITLES[baseRoute] || 'Overview';

  return (
    <header className="sticky top-0 z-30 h-14 bg-[#fafafa]/90 backdrop-blur-sm border-b border-[#171717]/[0.08] px-6 md:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-1.5 rounded-lg text-[#525252] hover:bg-[#f4f4f5] transition-colors duration-150"
          aria-label="Open menu"
        >
          <Menu className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <h1 className="text-lg font-medium text-[#171717] truncate">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="hidden md:inline-flex items-center gap-2 text-[13px] text-[#737373] tabular-nums">
          <span>All campaigns</span>
          <span className="text-[#d4d4d8]">·</span>
          <span className="font-mono text-xs text-[#525252]">500 customers</span>
        </span>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#525252]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              apiOnline === true
                ? 'bg-[#16a34a]'
                : apiOnline === false
                ? 'bg-[#dc2626]'
                : 'bg-[#d97706]'
            }`}
          />
          <span>
            {apiOnline === true ? 'Connected' : apiOnline === false ? 'Offline' : 'Connecting'}
          </span>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={onRefresh}
          disabled={isRefreshing}
          icon={
            <RotateCw
              className={`w-3.5 h-3.5 text-[#525252] ${isRefreshing ? 'animate-spin' : ''}`}
              strokeWidth={1.5}
            />
          }
        >
          <span className="hidden sm:inline">Refresh</span>
        </Button>
      </div>
    </header>
  );
};
