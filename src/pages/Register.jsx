import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { ROLE_LIST, ROLE_LABELS } from '@/constants/roles';

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'FARMER', region: 'Toshkent' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    const res = register(form);
    if (!res.ok) { setError(t('auth.emailExists')); return; }
    navigate('/');
  };

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 dark:text-white">{t('common.register')}</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-6">{t('auth.signUpDesc')}</p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div><label className="label">{t('common.name')}</label><input className="input" value={form.name} onChange={set('name')} required /></div>
        <div><label className="label">{t('common.email')}</label><input className="input" type="email" value={form.email} onChange={set('email')} required /></div>
        <div><label className="label">{t('common.password')}</label><input className="input" type="password" value={form.password} onChange={set('password')} required /></div>
        <div>
          <label className="label">{t('common.role')}</label>
          <select className="input" value={form.role} onChange={set('role')}>
            {ROLE_LIST.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
          </select>
        </div>
        <div><label className="label">{t('common.region')}</label><input className="input" value={form.region} onChange={set('region')} /></div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="btn-primary w-full" type="submit">{t('auth.signUp')}</button>
      </form>
      <p className="text-sm text-gray-500 mt-5 text-center">
        {t('auth.haveAccount')} <Link to="/login" className="text-brand-700 dark:text-brand-400 font-medium hover:underline">{t('auth.signIn')}</Link>
      </p>
    </div>
  );
}
