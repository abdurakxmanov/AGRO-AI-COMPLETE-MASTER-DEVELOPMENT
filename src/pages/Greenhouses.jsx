import { Warehouse, Thermometer, Droplets, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';
import { greenhouses } from '@/data/demo';

export default function Greenhouses() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.greenhouses')}
      subtitle={t('modulesExtra.greenhousesSub')}
      icon={Warehouse}
      stats={[
        { label: 'Greenhouses', value: '286', icon: Warehouse, tone: 'brand' },
        { label: 'Avg temp', value: '24°C', icon: Thermometer, tone: 'blue' },
        { label: 'Avg humidity', value: '68%', icon: Droplets, tone: 'amber' },
        { label: 'Alerts', value: '3', icon: AlertTriangle, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'name', label: t('common.name') }, { key: 'region', label: t('common.region') },
        { key: 'crop', label: t('table.crop') }, { key: 'temp', label: 'Temp °C' }, { key: 'humidity', label: 'Humidity %' }, { key: 'status', label: t('common.status') },
      ]}
      rows={greenhouses}
      statusTone={(s) => s === 'Normal' ? 'green' : s === 'Warning' ? 'yellow' : 'red'}
    />
  );
}
