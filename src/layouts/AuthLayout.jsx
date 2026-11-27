import { Outlet } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-brand-700 text-white flex items-center justify-center"><Leaf size={22} /></div>
          <span className="text-2xl font-semibold text-gray-900 dark:text-white">AGRO AI</span>
        </div>
        <div className="card p-6 sm:p-8">
          <Outlet />
        </div>
        <p className="text-center text-xs text-gray-500 mt-6">Agricultural Intelligence &amp; Smart Supply Chain Platform</p>
      </div>
    </div>
  );
}
