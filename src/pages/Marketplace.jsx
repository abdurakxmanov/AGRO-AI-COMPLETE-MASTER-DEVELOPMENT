import { useState, useMemo } from 'react';
import { Search, ShoppingCart, Star, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import Badge from '@/components/common/Badge';
import { products } from '@/data/demo';
import { formatNumber } from '@/utils/format';

export default function Marketplace() {
  const { t } = useTranslation();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [cart, setCart] = useState([]);
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const filtered = useMemo(() => products.filter((p) => (cat === 'All' || p.category === cat) && (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.seller.toLowerCase().includes(q.toLowerCase()))), [q, cat]);

  const addToCart = (p) => setCart((c) => c.find((i) => i.id === p.id) ? c : [...c, p]);

  return (
    <div>
      <PageHeader
        title={t('marketplace.title')}
        subtitle={t('marketplace.subtitle')}
        actions={<button className="btn-secondary relative"><ShoppingCart size={16} />{t('marketplace.cart')}{cart.length > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 text-[10px] bg-brand-700 text-white rounded-full flex items-center justify-center">{cart.length}</span>}</button>}
      />
      <div className="card p-4 mb-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input pl-9" placeholder={t('common.search')} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${cat === c ? 'bg-brand-700 text-white border-brand-700' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <div key={p.id} className="card p-5 flex flex-col">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{p.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{p.category}</p>
              </div>
              <Badge tone={p.status === 'Available' ? 'green' : 'yellow'}>{p.status}</Badge>
            </div>
            <div className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300 mb-4">
              <div className="flex items-center gap-2"><Star size={14} className="text-gray-400" />{p.seller} · {t('marketplace.grade')} {p.grade}</div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" />{p.region}</div>
              <div>{t('common.quantity')}: {p.qty}</div>
            </div>
            <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
              <p className="font-semibold text-gray-900 dark:text-white">{formatNumber(p.price)} <span className="text-xs font-normal text-gray-500">UZS/{p.unit}</span></p>
              <button className="btn-primary py-2 px-3 text-xs" onClick={() => addToCart(p)}>{t('marketplace.addToCart')}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
