import { Flower2, MapPin, Boxes, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'A-01', name: 'Buloqboshi Apiary', owner: 'Jamshid A.', region: 'Andijon', hives: 120, flowering: 'Cotton, Sunflower', status: 'Active' },
  { id: 'A-02', name: 'Chorvoq Honey', owner: 'Dilnoza R.', region: 'Toshkent', hives: 80, flowering: 'Mountain herbs', status: 'Active' },
  { id: 'A-03', name: 'Fargona Bee Farm', owner: 'Olim T.', region: 'Fargona', hives: 150, flowering: 'Orchard blossoms', status: 'Monitoring' },
];

export default function Beekeeping() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.beekeeping')}
      subtitle={t('modulesExtra.beekeepingSub')}
      icon={Flower2}
      stats={[
        { label: 'Apiaries', value: '164', icon: Flower2, tone: 'brand' },
        { label: 'Total hives', value: '12,400', icon: Boxes, tone: 'blue' },
        { label: 'Regions', value: '13', icon: MapPin, tone: 'amber' },
        { label: 'Honey est.', value: '48 t', icon: TrendingUp, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'name', label: 'Apiary' }, { key: 'owner', label: t('table.owner') },
        { key: 'region', label: t('common.region') }, { key: 'hives', label: 'Hives' }, { key: 'flowering', label: 'Flowering' }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={(s) => s === 'Active' ? 'green' : 'yellow'}
    />
  );
}
