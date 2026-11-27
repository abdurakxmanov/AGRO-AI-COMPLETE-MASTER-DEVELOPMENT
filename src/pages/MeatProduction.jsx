import { Drumstick, Factory, Truck, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'M-01', product: 'Beef', producer: 'Chorvoq Livestock', batch: 'MB-2026-044', qty: '800 kg', produced: '2026-11-26', storage: 'Cold chain 0-4°C', status: 'Available' },
  { id: 'M-02', product: 'Lamb', producer: 'Nurobod Farm', batch: 'MB-2026-045', qty: '350 kg', produced: '2026-11-27', storage: 'Cold chain 0-4°C', status: 'Available' },
  { id: 'M-03', product: 'Poultry', producer: 'Qashqadaryo Poultry', batch: 'MB-2026-046', qty: '1200 kg', produced: '2026-11-27', storage: 'Cold chain 0-4°C', status: 'Processing' },
];

export default function MeatProduction() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.meatProduction')}
      subtitle={t('modulesExtra.meatSub')}
      icon={Drumstick}
      stats={[
        { label: 'Active batches', value: '16', icon: Factory, tone: 'brand' },
        { label: 'Output/mo', value: '24 t', icon: Drumstick, tone: 'blue' },
        { label: 'Deliveries', value: '11', icon: Truck, tone: 'amber' },
        { label: 'Revenue/mo', value: '420M UZS', icon: TrendingUp, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'product', label: t('table.product') }, { key: 'producer', label: 'Producer' },
        { key: 'batch', label: t('table.batch') }, { key: 'qty', label: t('common.quantity') }, { key: 'storage', label: t('table.storage') }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={(s) => s === 'Available' ? 'green' : s === 'Processing' ? 'yellow' : 'gray'}
    />
  );
}
