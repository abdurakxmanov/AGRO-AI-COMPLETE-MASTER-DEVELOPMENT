import { Shield, Users, ShoppingBag, AlertTriangle, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import Badge from '@/components/common/Badge';

const users = [
  { id: 'U-001', name: 'Aziz Karimov', role: 'ADMIN', region: 'Toshkent', status: 'Active' },
  { id: 'U-002', name: 'Dilshod Ergashev', role: 'FARMER', region: 'Samarqand', status: 'Active' },
  { id: 'U-003', name: 'Malika Rustamova', role: 'AGRONOMIST', region: 'Fargona', status: 'Active' },
  { id: 'U-004', name: 'Jamshid Aliyev', role: 'BEEKEEPER', region: 'Andijon', status: 'Pending' },
];

const logs = [
  { id: 'L-01', action: 'User role updated', actor: 'Admin', time: '2026-11-27 10:12', status: 'OK' },
  { id: 'L-02', action: 'Marketplace listing moderated', actor: 'Admin', time: '2026-11-27 09:40', status: 'OK' },
  { id: 'L-03', action: 'Pesticide alert reviewed', actor: 'Admin', time: '2026-11-26 18:22', status: 'Review' },
];

export default function Administration() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t('modules.administration')} subtitle={t('modulesExtra.adminSub')} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label={t('common.users')} value="1,284" tone="brand" />
        <StatCard icon={ShoppingBag} label={t('common.listings')} value="956" tone="blue" />
        <StatCard icon={AlertTriangle} label={t('common.pendingModeration')} value="7" tone="amber" />
        <StatCard icon={Activity} label={t('common.auditEvents')} value="324" tone="rose" />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card overflow-x-auto">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800 font-medium text-sm text-gray-900 dark:text-white flex items-center gap-2"><Shield size={16} />{t('common.users')}</div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500"><tr>{['ID','Name','Role','Region','Status'].map(h => <th key={h} className="text-left px-4 py-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>{users.map(u => <tr key={u.id} className="border-t border-gray-100 dark:border-gray-800"><td className="px-4 py-3">{u.id}</td><td className="px-4 py-3">{u.name}</td><td className="px-4 py-3">{u.role}</td><td className="px-4 py-3">{u.region}</td><td className="px-4 py-3"><Badge tone={u.status === 'Active' ? 'green' : 'yellow'}>{t(`status.${u.status}`, { defaultValue: u.status })}</Badge></td></tr>)}</tbody>
          </table>
        </div>
        <div className="card overflow-x-auto">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800 font-medium text-sm text-gray-900 dark:text-white">Activity log</div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500"><tr>{['ID','Action','Actor','Time','Status'].map(h => <th key={h} className="text-left px-4 py-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>{logs.map(l => <tr key={l.id} className="border-t border-gray-100 dark:border-gray-800"><td className="px-4 py-3">{l.id}</td><td className="px-4 py-3">{l.action}</td><td className="px-4 py-3">{l.actor}</td><td className="px-4 py-3">{l.time}</td><td className="px-4 py-3"><Badge tone={l.status === 'OK' ? 'green' : 'yellow'}>{l.status}</Badge></td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
