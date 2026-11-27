import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('admin@agroai.uz');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) { setError(t('auth.invalid')); return; }
    navigate('/');
  };

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 dark:text-white">{t('auth.welcomeBack')}</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-6">{t('auth.signInDesc')}</p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="label">{t('common.email')}</label>
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="label">{t('common.password')}</label>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="btn-primary w-full" type="submit">{t('auth.signIn')}</button>
      </form>
      <p className="text-xs text-gray-500 mt-4 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">{t('auth.demoHint')}</p>
      <p className="text-sm text-gray-500 mt-5 text-center">
        {t('auth.noAccount')} <Link to="/register" className="text-brand-700 dark:text-brand-400 font-medium hover:underline">{t('auth.signUp')}</Link>
      </p>
    </div>
  );
}
