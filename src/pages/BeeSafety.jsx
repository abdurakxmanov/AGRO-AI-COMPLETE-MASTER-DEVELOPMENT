import { ShieldAlert, AlertTriangle, MapPin, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import Badge from '@/components/common/Badge';

const treatments = [
  { id: 'TR-01', field: 'F-21 Cotton', region: 'Fargona', product: 'Product A (demo)', date: '2026-11-28 07:00', risk: 'High', status: 'PLANNED' },
  { id: 'TR-02', field: 'F-09 Orchard', region: 'Samarqand', product: 'Product B (demo)', date: '2026-11-29 06:30', risk: 'Medium', status: 'PLANNED' },
  { id: 'TR-03', field: 'F-03 Tomato', region: 'Buxoro', product: 'Product C (demo)', date: '2026-11-25 08:00', risk: 'Low', status: 'CLEARED' },
];

const riskTone = { High: 'red', Medium: 'yellow', Low: 'green', 'Awaiting verification': 'gray' };
const statusTone = { PLANNED: 'yellow', RESTRICTED: 'red', CLEARED: 'green', 'Awaiting safety verification': 'gray' };

export default function BeeSafety() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t('modules.beeSafety')} subtitle={t('modulesExtra.beeSafetySub')} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={MapPin} label={t('dashboard.apiaries')} value="164" tone="brand" />
        <StatCard icon={AlertTriangle} label={t('common.highRisk')} value="2" tone="rose" />
        <StatCard icon={ShieldAlert} label={t('common.plannedTreatments')} value="5" tone="amber" />
        <StatCard icon={CheckCircle} label={t('common.cleared')} value="18" tone="blue" />
      </div>
      <div className="card p-4 mb-4 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20">
        <p className="text-sm text-amber-800 dark:text-amber-300"><strong>Safety notice:</strong> {t('safety.disclaimer')}</p>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400">
            <tr>{['ID', t('table.field'), t('common.region'), t('table.product'), t('common.date'), t('table.risk'), t('common.status')].map((h) => <th key={h} className="text-left px-4 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {treatments.map((r) => (
              <tr key={r.id} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-4 py-3">{r.id}</td>
                <td className="px-4 py-3">{r.field}</td>
                <td className="px-4 py-3">{r.region}</td>
                <td className="px-4 py-3">{r.product}</td>
                <td className="px-4 py-3">{r.date}</td>
                <td className="px-4 py-3"><Badge tone={riskTone[r.risk]}>{t(`safety.${r.risk.toLowerCase()}`, { defaultValue: r.risk })}</Badge></td>
                <td className="px-4 py-3"><Badge tone={statusTone[r.status] || 'gray'}>{t(`status.${r.status}`, { defaultValue: r.status })}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
