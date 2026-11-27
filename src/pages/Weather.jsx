import { CloudSun, Droplets, Wind, Thermometer, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const forecast = [
  { day: 'Fri', temp: 24, rain: '10%', wind: '12 km/h', condition: 'Partly cloudy' },
  { day: 'Sat', temp: 22, rain: '40%', wind: '18 km/h', condition: 'Light rain' },
  { day: 'Sun', temp: 26, rain: '5%', wind: '10 km/h', condition: 'Sunny' },
  { day: 'Mon', temp: 27, rain: '0%', wind: '8 km/h', condition: 'Clear' },
  { day: 'Tue', temp: 25, rain: '15%', wind: '14 km/h', condition: 'Cloudy' },
];

export default function Weather() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t('weather.title')} subtitle={t('weather.demoLabel')} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Thermometer} label={t('weather.temperature')} value="24°C" tone="brand" />
        <StatCard icon={Droplets} label={t('weather.humidity')} value="58%" tone="blue" />
        <StatCard icon={Wind} label={t('weather.wind')} value="12 km/h NE" tone="amber" />
        <StatCard icon={CloudSun} label={t('weather.rainfall')} value="2.4 mm" tone="rose" />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="card p-5 xl:col-span-2">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{t('weather.forecast')}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {forecast.map((f) => (
              <div key={f.day} className="rounded-lg bg-gray-50 dark:bg-gray-800/50 p-4 text-center">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{f.day}</p>
                <CloudSun className="mx-auto my-2 text-brand-600" size={24} />
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{f.temp}°C</p>
                <p className="text-xs text-gray-500 mt-1">{f.condition}</p>
                <p className="text-xs text-gray-400 mt-1">Rain {f.rain}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{t('weather.alerts')}</h3>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-medium text-sm"><AlertTriangle size={16} />Rain advisory</div>
              <p className="text-xs text-amber-700/80 dark:text-amber-400/80 mt-1">Light rain expected Saturday. Consider delaying field treatment.</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Irrigation window</p>
              <p className="text-xs text-blue-700/80 dark:text-blue-400/80 mt-1">Low wind Sunday morning - favorable for irrigation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
