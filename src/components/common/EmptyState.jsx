import { Inbox } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function EmptyState({ title, description, icon: Icon = Inbox }) {
  const { t } = useTranslation();
  const tTitle = title || t('common.noData');
  const tDesc = description || t('common.noData');
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="rounded-full bg-gray-100 dark:bg-gray-800 p-4 mb-4">
        <Icon size={28} className="text-gray-400" />
      </div>
      <p className="text-sm font-medium text-gray-900 dark:text-white">{tTitle}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-sm">{tDesc}</p>
    </div>
  );
}
