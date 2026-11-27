import { FileText, Download, Calendar, Filter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const reports = [
  { id: 'R-01', name: 'Monthly Agricultural Production', type: 'Agriculture', period: 'Nov 2026', status: 'Ready' },
  { id: 'R-02', name: 'Livestock Feed Consumption', type: 'Livestock', period: 'Nov 2026', status: 'Ready' },
  { id: 'R-03', name: 'Marketplace Sales Summary', type: 'Marketplace', period: 'Q4 2026', status: 'Draft' },
  { id: 'R-04', name: 'Bee Safety Incident Log', type: 'Bee Safety', period: 'Nov 2026', status: 'Ready' },
];

export default function Reports() {
  const { t } = useTranslation();
  const exportCsv = () => {
    const header = 'ID,Name,Type,Period,Status\n';
    const body = reports.map((r) => `${r.id},"${r.name}",${r.type},${r.period},${r.status}`).join('\n');
    const blob = new Blob([header + body], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'agro-ai-reports.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div>
      <PageHeader title={t('modules.reports')} subtitle={t('modulesExtra.reportsSub')} actions={<button className="btn-primary" onClick={exportCsv}><Download size={16} />CSV</button>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={FileText} label={t('common.totalReports')} value="24" tone="brand" />
        <StatCard icon={Download} label={t('common.exportsThisMonth')} value="12" tone="blue" />
        <StatCard icon={Calendar} label={t('common.scheduled')} value="5" tone="amber" />
        <StatCard icon={Filter} label={t('common.filtersSaved')} value="8" tone="rose" />
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400">
            <tr>{['ID', t('table.report'), t('common.type'), t('table.period'), t('common.status')].map((h) => <th key={h} className="text-left px-4 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-4 py-3">{r.id}</td>
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{r.name}</td>
                <td className="px-4 py-3">{r.type}</td>
                <td className="px-4 py-3">{r.period}</td>
                <td className="px-4 py-3"><span className={`badge ${r.status === 'Ready' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'}`}>{t(`status.${r.status}`, { defaultValue: r.status })}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
