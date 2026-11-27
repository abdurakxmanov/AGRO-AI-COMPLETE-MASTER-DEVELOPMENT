import { Sprout, Map, Droplets, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';
import { fields } from '@/data/demo';

export default function Agriculture() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.agriculture')}
      subtitle={t('modulesExtra.agricultureSub')}
      icon={Sprout}
      stats={[
        { label: 'Active crops', value: '12', icon: Sprout, tone: 'brand' },
        { label: 'Total hectares', value: '1,240', icon: Map, tone: 'blue' },
        { label: 'Irrigation tasks', value: '18', icon: Droplets, tone: 'amber' },
        { label: 'Avg yield est.', value: '+8%', icon: TrendingUp, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'name', label: t('common.name') }, { key: 'crop', label: t('table.crop') },
        { key: 'area', label: 'Ha' }, { key: 'stage', label: t('table.stage') }, { key: 'irrigation', label: t('table.irrigation') }, { key: 'status', label: t('common.status') },
      ]}
      rows={fields}
      statusTone={(s) => s === 'Active' ? 'green' : s === 'Harvesting' ? 'blue' : 'yellow'}
    />
  );
}
