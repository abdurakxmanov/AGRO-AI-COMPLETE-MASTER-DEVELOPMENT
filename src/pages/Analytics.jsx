import { BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RPie, Pie, Cell } from 'recharts';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const regionData = [
  { name: 'Samarqand', value: 4200 }, { name: 'Fargona', value: 3800 }, { name: 'Toshkent', value: 3600 },
  { name: 'Buxoro', value: 2900 }, { name: 'Andijon', value: 2600 },
];
const pieData = [{ name: 'Crops', value: 45 }, { name: 'Livestock', value: 25 }, { name: 'Greenhouse', value: 15 }, { name: 'Other', value: 15 }];
const COLORS = ['#059669', '#2563eb', '#d97706', '#64748b'];

export default function Analytics() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t('modules.analytics')} subtitle={t('modulesExtra.analyticsSub')} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={BarChart3} label={t('common.productionIndex')} value="112.4" tone="brand" />
        <StatCard icon={TrendingUp} label={t('common.yoyGrowth')} value="+8.2%" tone="blue" />
        <StatCard icon={PieChart} label={t('common.categories')} value="12" tone="amber" />
        <StatCard icon={Activity} label={t('common.activeReports')} value="24" tone="rose" />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Regional production (demo)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip />
                <Bar dataKey="value" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Production mix (demo)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RPie><Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100} label>{pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></RPie>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
