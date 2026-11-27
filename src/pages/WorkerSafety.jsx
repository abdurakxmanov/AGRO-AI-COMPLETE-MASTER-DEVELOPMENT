import { ShieldCheck, AlertTriangle, Users, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import Badge from '@/components/common/Badge';

const zones = [
  { id: 'WZ-01', field: 'F-21 Cotton', region: 'Fargona', treatment: 'Product A (demo)', status: 'RESTRICTED', responsible: 'A. Karimov', date: '2026-11-28' },
  { id: 'WZ-02', field: 'F-09 Orchard', region: 'Samarqand', treatment: 'Product B (demo)', status: 'AWAITING VERIFICATION', responsible: 'M. Rustamova', date: '2026-11-29' },
  { id: 'WZ-03', field: 'F-03 Tomato', region: 'Buxoro', treatment: 'Product C (demo)', status: 'CLEARED BY AUTHORIZED PERSONNEL', responsible: 'S. Aliyev', date: '2026-11-25' },
];

const tone = { PLANNED: 'yellow', SCHEDULED: 'yellow', RESTRICTED: 'red', 'AWAITING VERIFICATION': 'yellow', 'CLEARED BY AUTHORIZED PERSONNEL': 'green' };

export default function WorkerSafety() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t('modules.workerSafety')} subtitle={t('modulesExtra.workerSafetySub')} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={ShieldCheck} label={t('common.activeZones')} value="7" tone="brand" />
        <StatCard icon={AlertTriangle} label={t('common.restricted')} value="2" tone="rose" />
        <StatCard icon={Users} label={t('common.workersNotified')} value="34" tone="blue" />
        <StatCard icon={CheckCircle} label={t('common.cleared')} value="18" tone="amber" />
      </div>
      <div className="card p-4 mb-4 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20">
        <p className="text-sm text-red-800 dark:text-red-300"><strong>{t('common.status')}:</strong> {t('safety.disclaimer')}</p>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400">
            <tr>{['ID', t('table.field'), t('common.region'), t('table.treatment'), t('table.responsible'), t('common.date'), t('common.status')].map((h) => <th key={h} className="text-left px-4 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {zones.map((z) => (
              <tr key={z.id} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-4 py-3">{z.id}</td><td className="px-4 py-3">{z.field}</td><td className="px-4 py-3">{z.region}</td>
                <td className="px-4 py-3">{z.treatment}</td><td className="px-4 py-3">{z.responsible}</td><td className="px-4 py-3">{z.date}</td>
                <td className="px-4 py-3"><Badge tone={tone[z.status] || 'gray'}>{t(`status.${z.status}`, { defaultValue: z.status })}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
