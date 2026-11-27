import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';

export default function Settings() {
  const { t, i18n } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const { mode, setMode, lightStart, darkStart, setSchedule } = useThemeStore();
  const [name, setName] = useState(user?.name || '');
  const [region, setRegion] = useState(user?.region || '');
  const [ls, setLs] = useState(lightStart);
  const [ds, setDs] = useState(darkStart);
  const [saved, setSaved] = useState(false);

  const save = (e) => {
    e.preventDefault();
    updateProfile({ name, region });
    setSchedule(ls, ds);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <PageHeader title={t('settings.title')} subtitle={t('modulesExtra.settingsSub')} />
      <form onSubmit={save} className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{t('settings.profile')}</h3>
          <div><label className="label">{t('common.name')}</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div><label className="label">{t('common.email')}</label><input className="input" value={user?.email || ''} disabled /></div>
          <div><label className="label">{t('common.region')}</label><input className="input" value={region} onChange={(e) => setRegion(e.target.value)} /></div>
          <div><label className="label">{t('common.role')}</label><input className="input" value={user?.role || ''} disabled /></div>
        </div>
        <div className="card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{t('settings.preferences')}</h3>
          <div>
            <label className="label">{t('settings.languageSettings')}</label>
            <div className="flex gap-2">
              {[{code:'uz',label:"O'zbek"},{code:'ru',label:'Русский'},{code:'en',label:'English'}].map((l) => (
                <button type="button" key={l.code} onClick={() => i18n.changeLanguage(l.code)} className={`px-3 py-2 rounded-lg text-sm border ${i18n.language===l.code ? 'bg-brand-700 text-white border-brand-700' : 'border-gray-200 dark:border-gray-700'}`}>{l.label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">{t('settings.themeSettings')}</label>
            <div className="flex gap-2">
              {['light','dark','auto'].map((m) => (
                <button type="button" key={m} onClick={() => setMode(m)} className={`px-3 py-2 rounded-lg text-sm border capitalize ${mode===m ? 'bg-brand-700 text-white border-brand-700' : 'border-gray-200 dark:border-gray-700'}`}>{t(`common.${m}`)}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">{t('settings.lightStart')}</label><input className="input" type="time" value={ls} onChange={(e) => setLs(e.target.value)} /></div>
            <div><label className="label">{t('settings.darkStart')}</label><input className="input" type="time" value={ds} onChange={(e) => setDs(e.target.value)} /></div>
          </div>
          <div className="pt-2 flex items-center gap-3">
            <button className="btn-primary" type="submit">{t('common.save')}</button>
            {saved && <span className="text-sm text-brand-700 dark:text-brand-400">{t('settings.saveSuccess')}</span>}
          </div>
        </div>
      </form>
    </div>
  );
}
