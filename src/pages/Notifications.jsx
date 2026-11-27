import { Bell, CheckCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import Badge from '@/components/common/Badge';
import { useNotificationStore } from '@/store/notificationStore';
import { formatDate } from '@/utils/format';

const tone = { weather: 'blue', bee: 'red', order: 'green', inventory: 'yellow' };

export default function Notifications() {
  const { t } = useTranslation();
  const { items, markRead, markAllRead } = useNotificationStore();
  return (
    <div>
      <PageHeader title={t('modules.notifications')} subtitle={t('modulesExtra.notificationsSub')} actions={<button className="btn-secondary" onClick={markAllRead}><CheckCheck size={16} />{t('common.markAllRead')}</button>} />
      <div className="card divide-y divide-gray-100 dark:divide-gray-800">
        {items.map((n) => (
          <div key={n.id} className={`p-4 flex gap-4 ${!n.read ? 'bg-brand-50/30 dark:bg-brand-500/5' : ''}`}>
            <div className="mt-0.5 w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0"><Bell size={16} className="text-gray-500" /></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{n.title}</p>
                <Badge tone={tone[n.type] || 'gray'}>{n.type}</Badge>
                {!n.read && <span className="w-2 h-2 rounded-full bg-brand-600" />}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{n.message}</p>
              <p className="text-xs text-gray-400 mt-1">{formatDate(n.createdAt, 'dd MMM yyyy, HH:mm')}</p>
            </div>
            {!n.read && <button className="text-xs text-brand-700 dark:text-brand-400 hover:underline shrink-0" onClick={() => markRead(n.id)}>{t('common.markRead')}</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
