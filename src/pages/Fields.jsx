import { Map, Sprout, Calendar, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';
import { fields } from '@/data/demo';
import DemoMap from '@/components/maps/DemoMap';

export default function Fields() {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <ModulePage
        title={t('modules.fields')}
        subtitle={t('modulesExtra.fieldsSub')}
        icon={Map}
        stats={[
          { label: 'Total fields', value: '3,420', icon: Map, tone: 'brand' },
          { label: 'Active', value: '2,980', icon: Activity, tone: 'blue' },
          { label: 'Crops', value: '24', icon: Sprout, tone: 'amber' },
          { label: 'Tasks today', value: '14', icon: Calendar, tone: 'rose' },
        ]}
        columns={[
          { key: 'id', label: 'ID' }, { key: 'name', label: t('table.field') }, { key: 'owner', label: t('table.owner') },
          { key: 'region', label: t('common.region') }, { key: 'area', label: 'Ha' }, { key: 'crop', label: t('table.crop') }, { key: 'status', label: t('common.status') },
        ]}
        rows={fields}
        statusTone={(st) => st === 'Active' ? 'green' : st === 'Harvesting' ? 'blue' : 'yellow'}
      />
      <DemoMap />
    </div>
  );
}
