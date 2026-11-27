import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Search, Bell, Sun, Moon, Monitor, MapPin, ChevronDown, LogOut, User } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';
import { useNotificationStore } from '@/store/notificationStore';
import { NAV_ITEMS } from '@/constants/navigation';
import { cn } from '@/utils/cn';

export default function Topbar({ onMenu }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const { mode, setMode } = useThemeStore();
  const unread = useNotificationStore((s) => s.items.filter((n) => !n.read).length);
  const [userOpen, setUserOpen] = useState(false);

  const current = NAV_ITEMS.find((n) => n.path === location.pathname);
  const crumb = current ? t(`nav.${current.id}`) : '';

  const langs = [{ code: 'uz', label: 'UZ' }, { code: 'ru', label: 'RU' }, { code: 'en', label: 'EN' }];
  const themes = [{ id: 'light', icon: Sun }, { id: 'dark', icon: Moon }, { id: 'auto', icon: Monitor }];

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="h-full px-4 sm:px-6 flex items-center gap-3">
        <button className="lg:hidden p-2 -ml-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800" onClick={onMenu}>
          <Menu size={20} />
        </button>
        <div className="hidden md:block min-w-0">
          <p className="text-xs text-gray-500 dark:text-gray-400">AGRO AI / {crumb}</p>
          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{crumb}</p>
        </div>
        <div className="flex-1 max-w-md ml-auto md:ml-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-9 py-2" placeholder={t('common.search')} />
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 px-2">
          <MapPin size={14} />
          <span>{user?.region || 'Uzbekistan'}</span>
        </div>
        <div className="flex items-center rounded-lg border border-gray-200 dark:border-gray-700 p-0.5">
          {langs.map((l) => (
            <button key={l.code} onClick={() => i18n.changeLanguage(l.code)}
              className={cn('px-2 py-1 text-xs font-medium rounded-md transition-colors', i18n.language === l.code ? 'bg-brand-700 text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white')}>
              {l.label}
            </button>
          ))}
        </div>
        <div className="hidden md:flex items-center rounded-lg border border-gray-200 dark:border-gray-700 p-0.5">
          {themes.map((th) => {
            const Icon = th.icon;
            return (
              <button key={th.id} onClick={() => setMode(th.id)} title={t(`common.${th.id}`)}
                className={cn('p-1.5 rounded-md transition-colors', mode === th.id ? 'bg-brand-700 text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white')}>
                <Icon size={14} />
              </button>
            );
          })}
        </div>
        <button onClick={() => navigate('/notifications')} className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <Bell size={18} />
          {unread > 0 && <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-red-500 text-white rounded-full flex items-center justify-center">{unread}</span>}
        </button>
        <div className="relative">
          <button onClick={() => setUserOpen((v) => !v)} className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <div className="w-8 h-8 rounded-full bg-brand-700 text-white flex items-center justify-center text-sm font-semibold">
              {(user?.name || 'U').charAt(0)}
            </div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>
          {userOpen && (
            <div className="absolute right-0 mt-2 w-56 card p-1.5 shadow-panel">
              <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-800 mb-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
              <button onClick={() => { setUserOpen(false); navigate('/settings'); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200">
                <User size={16} /> {t('common.profile')}
              </button>
              <button onClick={() => { logout(); navigate('/login'); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-red-50 dark:hover:bg-red-500/10 text-red-600">
                <LogOut size={16} /> {t('common.logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
