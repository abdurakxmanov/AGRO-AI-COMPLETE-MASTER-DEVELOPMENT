import { Recycle, Leaf, Truck, Scale } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'FR-01', product: 'Watermelon vines', seller: 'Samarqand Farm', region: 'Samarqand', qty: '3.5 t', price: 'Free collection', suitability: 'Cattle/Sheep - verify', status: 'Available' },
  { id: 'FR-02', product: 'Melon vines', seller: 'Buxoro Agro', region: 'Buxoro', qty: '2.0 t', price: '150,000 UZS/t', suitability: 'Cattle - verify', status: 'Available' },
  { id: 'FR-03', product: 'Wheat straw', seller: 'Jizzax Grain', region: 'Jizzax', qty: '12 t', price: '400,000 UZS/t', suitability: 'General feed - verify', status: 'Reserved' },
];

export default function FeedRecycling() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.feed')}
      subtitle={t('modulesExtra.feedSub')}
      icon={Recycle}
      stats={[
        { label: 'Listings', value: '84', icon: Recycle, tone: 'brand' },
        { label: 'Available volume', value: '210 t', icon: Scale, tone: 'blue' },
        { label: 'Suppliers', value: '56', icon: Leaf, tone: 'amber' },
        { label: 'Deliveries', value: '19', icon: Truck, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'product', label: t('table.product') }, { key: 'seller', label: t('marketplace.seller') },
        { key: 'region', label: t('common.region') }, { key: 'qty', label: t('common.quantity') }, { key: 'price', label: t('common.price') }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={(s) => s === 'Available' ? 'green' : s === 'Reserved' ? 'yellow' : 'gray'}
    />
  );
}
