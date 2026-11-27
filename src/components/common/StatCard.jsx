import { cn } from '@/utils/cn';

export default function StatCard({ icon: Icon, label, value, change, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400',
    blue: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
    amber: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
    rose: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400',
  };
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">{value}</p>
          {change && <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{change}</p>}
        </div>
        {Icon && (
          <div className={cn('rounded-lg p-2.5', tones[tone] || tones.brand)}>
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  );
}
