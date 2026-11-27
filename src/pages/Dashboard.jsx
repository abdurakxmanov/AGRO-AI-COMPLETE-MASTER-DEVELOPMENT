import { useTranslation } from 'react-i18next';
import { Sprout, Map, Warehouse, Beef, Flower2, Bug, ShoppingBag, Package, Briefcase, Globe } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from 'recharts';
import StatCard from '@/components/common/StatCard';
import PageHeader from '@/components/common/PageHeader';
import Badge from '@/components/common/Badge';
import { stats, productionData, yieldTrend, recentActivity, alerts } from '@/data/demo';

export default function Dashboard() {
  const { t } = useTranslation();
  const cards = [
    { icon: Sprout, label: t('dashboard.farms'), value: stats.farms.toLocaleString(), tone: 'brand' },
    { icon: Map, label: t('dashboard.activeFields'), value: stats.fields.toLocaleString(), tone: 'blue' },
    { icon: Warehouse, label: t('dashboard.greenhouses'), value: stats.greenhouses, tone: 'amber' },
    { icon: Beef, label: t('dashboard.livestockFarms'), value: stats.livestockFarms, tone: 'rose' },
    { icon: Flower2, label: t('dashboard.apiaries'), value: stats.apiaries, tone: 'brand' },
    { icon: Bug, label: t('dashboard.silkBatches'), value: stats.silkBatches, tone: 'blue' },
    { icon: ShoppingBag, label: t('dashboard.products'), value: stats.products, tone: 'amber' },
    { icon: Package, label: t('dashboard.foodOrders'), value: stats.foodOrders.toLocaleString(), tone: 'rose' },
    { icon: Briefcase, label: t('dashboard.jobs'), value: stats.jobs, tone: 'brand' },
    { icon: Globe, label: t('dashboard.importExport'), value: stats.tradeVolume, tone: 'blue' },
  ];

  return (
    <div>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.subtitle')} eyebrow={t('app.demo')} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">
        {cards.map((c) => <StatCard key={c.label} {...c} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="card p-5 xl:col-span-2">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{t('dashboard.productionChart')}</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#059669" stopOpacity={0.25}/><stop offset="95%" stopColor="#059669" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip />
                <Area type="monotone" dataKey="crops" stroke="#059669" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="livestock" stroke="#2563eb" fill="transparent" strokeWidth={2} />
                <Area type="monotone" dataKey="greenhouse" stroke="#d97706" fill="transparent" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{t('dashboard.yieldTrend')}</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yieldTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip />
                <Line type="monotone" dataKey="wheat" stroke="#059669" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="cotton" stroke="#2563eb" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="card p-5 xl:col-span-2">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{t('dashboard.recentActivity')}</h3>
          <div className="space-y-3">
            {recentActivity.map((a) => (
              <div key={a.id} className="flex items-start justify-between gap-4 py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                <p className="text-sm text-gray-700 dark:text-gray-300">{a.text}</p>
                <span className="text-xs text-gray-400 whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{t('dashboard.alerts')}</h3>
          <div className="space-y-3">
            {alerts.map((a) => (
              <div key={a.id} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{a.title}</p>
                  <Badge tone={a.tone === 'red' ? 'red' : a.tone === 'yellow' ? 'yellow' : 'blue'}>{t(`safety.${a.level.toLowerCase()}`, { defaultValue: a.level })}</Badge>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
