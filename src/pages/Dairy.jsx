import { Milk, Factory, Truck, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'D-01', product: 'Fresh Milk', producer: 'Chorvoq Livestock', batch: 'B-2026-112', qty: '1200 L', produced: '2026-11-27', expiry: '2026-11-30', status: 'Available' },
  { id: 'D-02', product: 'Qatiq', producer: 'Samarqand Dairy', batch: 'B-2026-108', qty: '400 kg', produced: '2026-11-26', expiry: '2026-12-03', status: 'Available' },
  { id: 'D-03', product: 'Butter', producer: 'Fargona Milk Co', batch: 'B-2026-095', qty: '150 kg', produced: '2026-11-24', expiry: '2026-12-24', status: 'Reserved' },
];

export default function Dairy() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.dairy')}
      subtitle={t('modulesExtra.dairySub')}
      icon={Milk}
      stats={[
        { label: 'Active batches', value: '24', icon: Factory, tone: 'brand' },
        { label: 'Daily milk', value: '12,400 L', icon: Milk, tone: 'blue' },
        { label: 'Deliveries', value: '18', icon: Truck, tone: 'amber' },
        { label: 'Revenue/mo', value: '280M UZS', icon: TrendingUp, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'product', label: t('table.product') }, { key: 'producer', label: 'Producer' },
        { key: 'batch', label: t('table.batch') }, { key: 'qty', label: t('common.quantity') }, { key: 'produced', label: t('table.produced') }, { key: 'expiry', label: t('table.expiry') }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={(s) => s === 'Available' ? 'green' : s === 'Reserved' ? 'yellow' : 'gray'}
    />
  );
}
