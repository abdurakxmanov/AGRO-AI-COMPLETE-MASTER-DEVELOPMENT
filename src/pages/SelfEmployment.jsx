import { UserPlus, Sprout, Truck, Store } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'SE-01', opportunity: 'Beekeeping starter', category: 'Beekeeping', region: 'Andijon', investment: 'Medium', support: 'Training available', status: 'Open' },
  { id: 'SE-02', opportunity: 'Seedling nursery', category: 'Greenhouse', region: 'Toshkent', investment: 'Medium', support: 'Market linkage', status: 'Open' },
  { id: 'SE-03', opportunity: 'Agricultural transport service', category: 'Logistics', region: 'Samarqand', investment: 'High', support: 'Contracts available', status: 'Open' },
  { id: 'SE-04', opportunity: 'Milk collection point', category: 'Dairy', region: 'Fargona', investment: 'Low', support: 'Cooperative model', status: 'Open' },
];

export default function SelfEmployment() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.selfEmployment')}
      subtitle={t('modulesExtra.selfEmploymentSub')}
      icon={UserPlus}
      stats={[
        { label: 'Opportunities', value: '48', icon: UserPlus, tone: 'brand' },
        { label: 'Agriculture', value: '22', icon: Sprout, tone: 'blue' },
        { label: 'Logistics', value: '9', icon: Truck, tone: 'amber' },
        { label: 'Market services', value: '17', icon: Store, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'opportunity', label: t('table.opportunity') }, { key: 'category', label: t('common.category') },
        { key: 'region', label: t('common.region') }, { key: 'investment', label: 'Investment' }, { key: 'support', label: 'Support' }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={() => 'green'}
    />
  );
}
