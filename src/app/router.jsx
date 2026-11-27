import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import DashboardLayout from '@/layouts/DashboardLayout';
import AuthLayout from '@/layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import { TableSkeleton } from '@/components/common/LoadingSkeleton';

const Dashboard = lazy(() => import('@/pages/Dashboard'));
const AIAssistant = lazy(() => import('@/pages/AIAssistant'));
const Agriculture = lazy(() => import('@/pages/Agriculture'));
const Fields = lazy(() => import('@/pages/Fields'));
const Greenhouses = lazy(() => import('@/pages/Greenhouses'));
const Livestock = lazy(() => import('@/pages/Livestock'));
const SilkProduction = lazy(() => import('@/pages/SilkProduction'));
const FeedRecycling = lazy(() => import('@/pages/FeedRecycling'));
const Beekeeping = lazy(() => import('@/pages/Beekeeping'));
const BeeSafety = lazy(() => import('@/pages/BeeSafety'));
const Marketplace = lazy(() => import('@/pages/Marketplace'));
const FoodSupply = lazy(() => import('@/pages/FoodSupply'));
const Logistics = lazy(() => import('@/pages/Logistics'));
const Employment = lazy(() => import('@/pages/Employment'));
const ImportExport = lazy(() => import('@/pages/ImportExport'));
const Weather = lazy(() => import('@/pages/Weather'));
const Analytics = lazy(() => import('@/pages/Analytics'));
const Reports = lazy(() => import('@/pages/Reports'));
const Notifications = lazy(() => import('@/pages/Notifications'));
const Settings = lazy(() => import('@/pages/Settings'));
const WorkerSafety = lazy(() => import('@/pages/WorkerSafety'));
const Dairy = lazy(() => import('@/pages/Dairy'));
const MeatProduction = lazy(() => import('@/pages/MeatProduction'));
const SelfEmployment = lazy(() => import('@/pages/SelfEmployment'));
const Administration = lazy(() => import('@/pages/Administration'));

const Login = lazy(() => import('@/pages/Login'));
const Register = lazy(() => import('@/pages/Register'));

const withSuspense = (el) => <Suspense fallback={<div className="p-4"><TableSkeleton /></div>}>{el}</Suspense>;

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/', element: withSuspense(<Dashboard />) },
          { path: '/ai-assistant', element: withSuspense(<AIAssistant />) },
          { path: '/agriculture', element: withSuspense(<Agriculture />) },
          { path: '/fields', element: withSuspense(<Fields />) },
          { path: '/greenhouses', element: withSuspense(<Greenhouses />) },
          { path: '/livestock', element: withSuspense(<Livestock />) },
          { path: '/silk-production', element: withSuspense(<SilkProduction />) },
          { path: '/feed-recycling', element: withSuspense(<FeedRecycling />) },
          { path: '/beekeeping', element: withSuspense(<Beekeeping />) },
          { path: '/bee-safety', element: withSuspense(<BeeSafety />) },
          { path: '/marketplace', element: withSuspense(<Marketplace />) },
          { path: '/food-supply', element: withSuspense(<FoodSupply />) },
          { path: '/logistics', element: withSuspense(<Logistics />) },
          { path: '/employment', element: withSuspense(<Employment />) },
          { path: '/import-export', element: withSuspense(<ImportExport />) },
          { path: '/weather', element: withSuspense(<Weather />) },
          { path: '/analytics', element: withSuspense(<Analytics />) },
          { path: '/reports', element: withSuspense(<Reports />) },
          { path: '/notifications', element: withSuspense(<Notifications />) },
                    { path: '/worker-safety', element: withSuspense(<WorkerSafety />) },
          { path: '/dairy', element: withSuspense(<Dairy />) },
          { path: '/meat-production', element: withSuspense(<MeatProduction />) },
          { path: '/self-employment', element: withSuspense(<SelfEmployment />) },
          { path: '/admin', element: withSuspense(<Administration />) },
          { path: '/settings', element: withSuspense(<Settings />) },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: withSuspense(<Login />) },
      { path: '/register', element: withSuspense(<Register />) },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);
