import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from './PageHeader';
import StatCard from './StatCard';
import Badge from './Badge';
import EmptyState from './EmptyState';

export default function ModulePage({ title, subtitle, icon, stats = [], columns = [], rows = [], statusTone }) {
  const { t } = useTranslation();
  const [q, setQ] = useState('');
  const filtered = rows.filter((r) => !q || Object.values(r).some((v) => String(v).toLowerCase().includes(q.toLowerCase())));

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={<button className="btn-primary"><Plus size={16} />{t('common.add')}</button>}
      />
      {stats.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {stats.map((s) => <StatCard key={s.label} {...s} icon={s.icon || icon} />)}
        </div>
      )}
      <div className="card">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative max-w-xs w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-9 py-2" placeholder={t('common.search')} value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <p className="text-xs text-gray-500">{filtered.length} {t('common.total').toLowerCase()}</p>
        </div>
        {filtered.length === 0 ? <EmptyState /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400">
                <tr>{columns.map((c) => <th key={c.key} className="text-left px-4 py-3 font-medium">{c.label}</th>)}</tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => (
                  <tr key={row.id || i} className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                    {columns.map((c) => (
                      <td key={c.key} className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {c.key === 'status' && statusTone ? <Badge tone={statusTone(row[c.key])}>{t(`status.${row[c.key]}`, { defaultValue: row[c.key] })}</Badge> : (c.key === 'status' ? t(`status.${row[c.key]}`, { defaultValue: row[c.key] }) : row[c.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
