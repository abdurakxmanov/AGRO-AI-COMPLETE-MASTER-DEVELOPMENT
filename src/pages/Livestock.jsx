import { Beef, Milk, TrendingUp, HeartPulse } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';
import { livestock } from '@/data/demo';

export default function Livestock() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.livestock')}
      subtitle={t('modulesExtra.livestockSub')}
      icon={Beef}
      stats={[
        { label: 'Livestock farms', value: '412', icon: Beef, tone: 'brand' },
        { label: 'Total animals', value: '48,200', icon: TrendingUp, tone: 'blue' },
        { label: 'Milk/day', value: '12,400 L', icon: Milk, tone: 'amber' },
        { label: 'Vet checks', value: '8 pending', icon: HeartPulse, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'farm', label: t('table.farm') }, { key: 'region', label: t('common.region') },
        { key: 'type', label: t('common.type') }, { key: 'count', label: 'Count' }, { key: 'milk', label: 'Production' }, { key: 'status', label: t('common.status') },
      ]}
      rows={livestock}
      statusTone={() => 'green'}
    />
  );
}
