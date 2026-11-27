import { Package, Store, Calendar, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'SC-01', buyer: 'Green Supermarket', supplier: 'Samarqand Agro', product: 'Tomato', qty: '500 kg/week', schedule: 'Weekly', status: 'Active' },
  { id: 'SC-02', buyer: 'Urban Restaurant', supplier: 'Chorvoq Livestock', product: 'Fresh Milk', qty: '100 L/day', schedule: 'Daily', status: 'Active' },
  { id: 'SC-03', buyer: 'Fresh Market', supplier: 'Buxoro Agro', product: 'Onion', qty: '2 t/month', schedule: 'Monthly', status: 'Pending' },
];

export default function FoodSupply() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.foodSupply')}
      subtitle={t('modulesExtra.foodSupplySub')}
      icon={Package}
      stats={[
        { label: 'Active contracts', value: '142', icon: Package, tone: 'brand' },
        { label: 'Buyers', value: '86', icon: Store, tone: 'blue' },
        { label: 'Recurring orders', value: '64', icon: Calendar, tone: 'amber' },
        { label: 'Volume/mo', value: '320 t', icon: TrendingUp, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'buyer', label: t('table.buyer') }, { key: 'supplier', label: t('table.supplier') },
        { key: 'product', label: t('table.product') }, { key: 'qty', label: t('common.quantity') }, { key: 'schedule', label: t('table.schedule') }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={(s) => s === 'Active' ? 'green' : s === 'Pending' ? 'yellow' : 'gray'}
    />
  );
}
