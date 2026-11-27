import { Briefcase, Users, Clock, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ModulePage from '@/components/common/ModulePage';
import { jobs } from '@/data/demo';

export default function Employment() {
  const { t } = useTranslation();
  return (
    <ModulePage
      title={t('modules.employment')}
      subtitle={t('modulesExtra.employmentSub')}
      icon={Briefcase}
      stats={[
        { label: 'Open jobs', value: '327', icon: Briefcase, tone: 'brand' },
        { label: 'Applicants', value: '1,240', icon: Users, tone: 'blue' },
        { label: 'Seasonal', value: '142', icon: Clock, tone: 'amber' },
        { label: 'Hired', value: '89', icon: CheckCircle, tone: 'rose' },
      ]}
      columns={[
        { key: 'id', label: 'ID' }, { key: 'title', label: t('table.job') }, { key: 'employer', label: t('table.employer') },
        { key: 'region', label: t('common.region') }, { key: 'type', label: t('common.type') }, { key: 'salary', label: t('table.salary') }, { key: 'status', label: t('common.status') },
      ]}
      rows={jobs}
      statusTone={(s) => s === 'Open' ? 'green' : 'gray'}
    />
  );
}
