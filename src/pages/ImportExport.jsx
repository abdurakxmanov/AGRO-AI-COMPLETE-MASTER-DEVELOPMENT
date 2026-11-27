import { Globe, ArrowUpRight, ArrowDownLeft, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';

const rows = [
  { id: 'TR-01', type: 'Export', product: 'Dried fruits', partner: 'UAE Buyer', volume: '20 t', status: 'In progress', docs: 'Checklist 4/6' },
  { id: 'TR-02', type: 'Import', product: 'Drip irrigation system', partner: 'Turkey Supplier', volume: '1 set', status: 'Pending', docs: 'Checklist 2/5' },
  { id: 'TR-03', type: 'Export', product: 'Cotton fiber', partner: 'China Buyer', volume: '100 t', status: 'Completed', docs: 'Complete' },
];

export default function ImportExport() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.importExport')}
      subtitle={t('modulesExtra.importExportSub')}
      icon={Globe}
      stats={[
        { label: 'Export deals', value: '34', icon: ArrowUpRight, tone: 'brand' },
        { label: 'Import deals', value: '21', icon: ArrowDownLeft, tone: 'blue' },
        { label: 'Active shipments', value: '12', icon: Globe, tone: 'amber' },
        { label: 'Docs pending', value: '9', icon: FileText, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'type', label: t('common.type') }, { key: 'product', label: t('table.product') },
        { key: 'partner', label: t('table.partner') }, { key: 'volume', label: t('table.volume') }, { key: 'docs', label: t('table.docs') }, { key: 'status', label: t('common.status') },
      ]}
      rows={rows}
      statusTone={(s) => s === 'Completed' ? 'green' : s === 'In progress' ? 'blue' : 'yellow'}
    />
  );
}
