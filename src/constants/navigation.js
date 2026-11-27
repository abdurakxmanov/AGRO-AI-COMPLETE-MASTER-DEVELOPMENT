import {
  LayoutDashboard, Bot, Sprout, Map, Warehouse, Beef, Bug, Recycle, Flower2,
  ShieldAlert, ShieldCheck, Milk, Drumstick, ShoppingBag, Truck, Package, Briefcase, UserPlus, Globe, CloudSun,
  BarChart3, FileText, Bell, Settings, Shield,
} from 'lucide-react';
import { ROLES } from './roles';

const ALL = Object.values(ROLES);

export const NAV_ITEMS = [
  { id: 'overview', path: '/', icon: LayoutDashboard, roles: ALL },
  { id: 'aiAssistant', path: '/ai-assistant', icon: Bot, roles: ALL },
  { id: 'agriculture', path: '/agriculture', icon: Sprout, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.AGRONOMIST] },
  { id: 'fieldManagement', path: '/fields', icon: Map, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.AGRONOMIST] },
  { id: 'greenhouses', path: '/greenhouses', icon: Warehouse, roles: [ROLES.ADMIN, ROLES.GREENHOUSE_OWNER, ROLES.AGRONOMIST, ROLES.FARMER] },
  { id: 'livestock', path: '/livestock', icon: Beef, roles: [ROLES.ADMIN, ROLES.LIVESTOCK_FARMER, ROLES.DAIRY_PRODUCER, ROLES.MEAT_PRODUCER] },
  { id: 'dairy', path: '/dairy', icon: Milk, roles: [ROLES.ADMIN, ROLES.DAIRY_PRODUCER, ROLES.LIVESTOCK_FARMER] },
  { id: 'meatProduction', path: '/meat-production', icon: Drumstick, roles: [ROLES.ADMIN, ROLES.MEAT_PRODUCER, ROLES.LIVESTOCK_FARMER] },
  { id: 'silkProduction', path: '/silk-production', icon: Bug, roles: [ROLES.ADMIN, ROLES.SILK_PRODUCER, ROLES.FARMER] },
  { id: 'feedRecycling', path: '/feed-recycling', icon: Recycle, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.LIVESTOCK_FARMER, ROLES.DAIRY_PRODUCER, ROLES.MEAT_PRODUCER] },
  { id: 'beekeeping', path: '/beekeeping', icon: Flower2, roles: [ROLES.ADMIN, ROLES.BEEKEEPER] },
  { id: 'beeSafety', path: '/bee-safety', icon: ShieldAlert, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.AGRONOMIST, ROLES.BEEKEEPER, ROLES.WORKER] },
  { id: 'workerSafety', path: '/worker-safety', icon: ShieldCheck, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.AGRONOMIST, ROLES.WORKER] },
  { id: 'marketplace', path: '/marketplace', icon: ShoppingBag, roles: ALL },
  { id: 'foodSupply', path: '/food-supply', icon: Package, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.LIVESTOCK_FARMER, ROLES.DAIRY_PRODUCER, ROLES.MEAT_PRODUCER, ROLES.STORE_OWNER, ROLES.SUPERMARKET_MANAGER, ROLES.RESTAURANT_OWNER, ROLES.MARKET_VENDOR, ROLES.WHOLESALE_BUYER, ROLES.DISTRIBUTOR, ROLES.HOUSEHOLD_CUSTOMER] },
  { id: 'logistics', path: '/logistics', icon: Truck, roles: [ROLES.ADMIN, ROLES.TRANSPORT_PROVIDER, ROLES.DRIVER, ROLES.WAREHOUSE_MANAGER, ROLES.DISTRIBUTOR, ROLES.FARMER] },
  { id: 'employment', path: '/employment', icon: Briefcase, roles: ALL },
  { id: 'selfEmployment', path: '/self-employment', icon: UserPlus, roles: ALL },
  { id: 'importExport', path: '/import-export', icon: Globe, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.DISTRIBUTOR, ROLES.WHOLESALE_BUYER] },
  { id: 'weather', path: '/weather', icon: CloudSun, roles: ALL },
  { id: 'analytics', path: '/analytics', icon: BarChart3, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.AGRONOMIST, ROLES.GREENHOUSE_OWNER, ROLES.LIVESTOCK_FARMER, ROLES.DISTRIBUTOR, ROLES.SUPERMARKET_MANAGER] },
  { id: 'reports', path: '/reports', icon: FileText, roles: [ROLES.ADMIN, ROLES.FARMER, ROLES.AGRONOMIST, ROLES.DISTRIBUTOR, ROLES.SUPERMARKET_MANAGER] },
  { id: 'notifications', path: '/notifications', icon: Bell, roles: ALL },
  { id: 'administration', path: '/admin', icon: Shield, roles: [ROLES.ADMIN] },
  { id: 'settings', path: '/settings', icon: Settings, roles: ALL },
];
