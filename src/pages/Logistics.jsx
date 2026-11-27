import { Truck, MapPin, Clock, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';
import { shipments } from '@/data/demo';

export default function Logistics() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.logistics')}
      subtitle={t('modulesExtra.logisticsSub')}
      icon={Truck}
      stats={[
        { label: 'Active shipments', value: '24', icon: Truck, tone: 'brand' },
        { label: 'Destinations', value: '18', icon: MapPin, tone: 'blue' },
        { label: 'In transit', value: '9', icon: Clock, tone: 'amber' },
        { label: 'Delivered', value: '156', icon: CheckCircle, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'Shipment' }, { key: 'order', label: 'Order' }, { key: 'origin', label: t('table.origin') },
        { key: 'destination', label: t('table.destination') }, { key: 'vehicle', label: t('table.vehicle') }, { key: 'status', label: t('common.status') }, { key: 'eta', label: t('table.eta') },
      ]}
      rows={shipments}
      statusTone={(s) => s === 'DELIVERED' ? 'green' : s === 'SHIPPED' ? 'blue' : s === 'PREPARING' ? 'yellow' : 'gray'}
    />
  );
}
