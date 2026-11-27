import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { X, Leaf } from 'lucide-react';
import { NAV_ITEMS } from '@/constants/navigation';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/utils/cn';

export default function Sidebar({ open, onClose }) {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const role = user?.role;
  const items = NAV_ITEMS.filter((item) => !role || item.roles.includes(role));

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto',
        open ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between h-16 px-5 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-brand-700 text-white flex items-center justify-center">
              <Leaf size={20} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white leading-tight">AGRO AI</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-tight">Smart Farming</p>
            </div>
          </div>
          <button className="lg:hidden p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <nav className="p-3 space-y-0.5 overflow-y-auto h-[calc(100vh-4rem)]">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-800 dark:bg-brand-500/15 dark:text-brand-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                <Icon size={18} />
                <span>{t(`nav.${item.id}`)}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
