import React from 'react';
import { motion } from 'motion/react';
import { FileText, Home, Music2, Plus, User } from 'lucide-react';
import { AppRoute } from '../../types/app';

interface BottomNavProps {
  activeRoute: AppRoute;
  quickActionsOpen: boolean;
  onNavigate: (route: AppRoute) => void;
  onToggleQuickActions: () => void;
}

const LEFT_NAV_ITEMS: {
  id: AppRoute;
  label: string;
  shortLabel: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', Icon: Home },
  { id: 'notes', label: 'Notes', shortLabel: 'Notes', Icon: FileText },
];

const RIGHT_NAV_ITEMS: {
  id: AppRoute;
  label: string;
  shortLabel: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'music', label: 'Music Player', shortLabel: 'Music', Icon: Music2 },
  { id: 'profile', label: 'Profile', shortLabel: 'Profile', Icon: User },
];

const PROFILE_ROUTES = new Set<AppRoute>([
  'profile',
  'edit-profile',
  'about',
  'version',
  'faq',
  'guide',
  'privacy',
  'terms',
  'storage',
  'download-app',
  'share',
  'rate',
  'reset-app',
]);

export const BottomNav: React.FC<BottomNavProps> = ({
  activeRoute,
  quickActionsOpen,
  onNavigate,
  onToggleQuickActions,
}) => {
  const renderNavButton = ({
    id,
    label,
    shortLabel,
    Icon,
  }: {
    id: AppRoute;
    label: string;
    shortLabel: string;
    Icon: React.ComponentType<{ className?: string }>;
  }) => {
    const isActive =
      id === 'profile' ? PROFILE_ROUTES.has(activeRoute) : activeRoute === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => onNavigate(id)}
        aria-label={label}
        aria-current={isActive ? 'page' : undefined}
        className={`relative min-h-[46px] sm:min-h-[44px] w-full flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 rounded-full px-1.5 sm:px-3 py-1 transition-colors duration-150 whitespace-nowrap cursor-pointer ${
          isActive
            ? 'text-[#111311] font-bold'
            : 'text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white font-medium'
        }`}
      >
        {isActive && (
          <motion.span
            layoutId="bottom-nav-accent-pill"
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="absolute inset-0 rounded-full bg-accent-300 shadow-xs"
          />
        )}
        <Icon className="relative z-10 h-[18px] w-[18px] sm:h-5 sm:w-5 shrink-0" />
        <span className="relative z-10 text-[10px] sm:text-xs md:text-sm leading-none tracking-tight">
          {shortLabel}
        </span>
      </button>
    );
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 px-3 sm:px-6 pb-safe pointer-events-none"
    >
      <div className="mx-auto w-full max-w-[440px] sm:max-w-[560px] mb-2.5 sm:mb-4 pointer-events-auto rounded-full bg-white/95 dark:bg-[#151815]/95 backdrop-blur-md shadow-[0_10px_32px_rgba(0,0,0,0.10)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.48)] border border-black/[0.06] dark:border-white/10 px-1.5 sm:px-2.5 py-1.5 flex items-center gap-1 sm:gap-2">
        {/* Symmetrical Left Wing: Home & Notes */}
        <div className="flex-1 min-w-0 grid grid-cols-2 items-center gap-1">
          {LEFT_NAV_ITEMS.map(renderNavButton)}
        </div>

        {/* Dead-Center Raised Plus (+) Launcher Button */}
        <motion.button
          type="button"
          onClick={onToggleQuickActions}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          aria-label={quickActionsOpen ? 'Close Quick Actions' : 'Open Quick Actions'}
          aria-expanded={quickActionsOpen}
          style={{
            boxShadow: quickActionsOpen
              ? '0 8px 20px rgba(0, 0, 0, 0.25)'
              : '0 10px 24px var(--aio-accent-shadow)',
          }}
          className={`relative -mt-5 mx-0.5 sm:mx-1.5 h-[50px] w-[50px] sm:h-[54px] sm:w-[54px] shrink-0 rounded-full flex items-center justify-center ring-4 ring-[#F4F5F2] dark:ring-[#0C0E0C] transition-colors duration-200 cursor-pointer ${
            quickActionsOpen
              ? 'bg-[#111311] dark:bg-white text-white dark:text-[#111311]'
              : 'bg-gradient-to-br from-accent-200 via-accent-300 to-accent-500 text-[#111311]'
          }`}
        >
          <motion.span
            animate={{ rotate: quickActionsOpen ? 45 : 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="flex items-center justify-center"
          >
            <Plus className="h-6 w-6 stroke-[2.6]" />
          </motion.span>
        </motion.button>

        {/* Symmetrical Right Wing: Music & Profile */}
        <div className="flex-1 min-w-0 grid grid-cols-2 items-center gap-1">
          {RIGHT_NAV_ITEMS.map(renderNavButton)}
        </div>
      </div>
    </nav>
  );
};
