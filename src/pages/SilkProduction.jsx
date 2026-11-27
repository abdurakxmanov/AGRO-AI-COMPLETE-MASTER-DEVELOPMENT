import { Bug, Leaf, Package, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'S-12', farm: 'Margilan Silk', stage: 'Cocoon', quantity: '120,000 worms', feed: 'Mulberry leaves', output: '320 kg', status: 'Active' },
  { id: 'S-13', farm: 'Fargona Silk', stage: 'Feeding', quantity: '85,000 worms', feed: 'Mulberry leaves', output: '-', status: 'Active' },
  { id: 'S-14', farm: 'Namangan Silk', stage: 'Hatching', quantity: '60,000 worms', feed: 'Mulberry leaves', output: '-', status: 'Planned' },
];

export default function SilkProduction() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.silk')}
      subtitle={t('modulesExtra.silkSub')}
      icon={Bug}
      stats={[
        { label: 'Active batches', value: '38', icon: Bug, tone: 'brand' },
        { label: 'Feed stock', value: '4.2 t', icon: Leaf, tone: 'blue' },
        { label: 'Cocoon output', value: '1.8 t', icon: Package, tone: 'amber' },
        { label: 'Yield trend', value: '+6%', icon: TrendingUp, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: t('table.batch') }, { key: 'farm', label: t('table.farm') }, { key: 'stage', label: t('table.stage') },
        { key: 'quantity', label: t('common.quantity') }, { key: 'feed', label: 'Feed' }, { key: 'output', label: t('table.output') }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={(s) => s === 'Active' ? 'green' : 'yellow'}
    />
  );
}
