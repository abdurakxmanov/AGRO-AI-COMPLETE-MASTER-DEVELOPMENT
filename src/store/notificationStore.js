import { create } from 'zustand';
import { storage } from '@/utils/storage';

const seed = [
  { id: 'n1', type: 'weather', title: 'Heavy rain expected', message: 'Rain forecast in Samarqand region tomorrow. Adjust irrigation schedules.', read: false, createdAt: '2026-11-26T08:00:00Z' },
  { id: 'n2', type: 'bee', title: 'Bee safety alert', message: 'Pesticide treatment planned near Buloqboshi apiary. Risk: High.', read: false, createdAt: '2026-11-26T09:30:00Z' },
  { id: 'n3', type: 'order', title: 'New marketplace order', message: 'Order #ORD-1042 received from Green Market.', read: true, createdAt: '2026-11-25T14:20:00Z' },
  { id: 'n4', type: 'inventory', title: 'Feed inventory low', message: 'Mulberry leaf inventory below threshold for Batch S-12.', read: false, createdAt: '2026-11-25T11:00:00Z' },
];

export const useNotificationStore = create((set, get) => ({
  items: storage.get('notifications', seed),
  add: (n) => {
    const item = { id: `n${Date.now()}`, read: false, createdAt: new Date().toISOString(), ...n };
    const items = [item, ...get().items];
    storage.set('notifications', items);
    set({ items });
  },
  markRead: (id) => {
    const items = get().items.map((n) => (n.id === id ? { ...n, read: true } : n));
    storage.set('notifications', items);
    set({ items });
  },
  markAllRead: () => {
    const items = get().items.map((n) => ({ ...n, read: true }));
    storage.set('notifications', items);
    set({ items });
  },
  unreadCount: () => get().items.filter((n) => !n.read).length,
}));
