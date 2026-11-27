import { create } from 'zustand';
import { storage } from '@/utils/storage';
import { ROLES } from '@/constants/roles';

const DEMO_USERS = [
  { id: 'u1', name: 'Aziz Karimov', email: 'admin@agroai.uz', password: 'demo1234', role: ROLES.ADMIN, region: 'Toshkent' },
  { id: 'u2', name: 'Dilshod Ergashev', email: 'farmer@agroai.uz', password: 'demo1234', role: ROLES.FARMER, region: 'Samarqand' },
  { id: 'u3', name: 'Malika Rustamova', email: 'agro@agroai.uz', password: 'demo1234', role: ROLES.AGRONOMIST, region: 'Fargona' },
];

export const useAuthStore = create((set, get) => ({
  user: storage.get('auth_user', null),
  users: storage.get('auth_users', DEMO_USERS),
  login: (email, password) => {
    const user = get().users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, error: 'Invalid credentials' };
    const safe = { ...user };
    delete safe.password;
    storage.set('auth_user', safe);
    set({ user: safe });
    return { ok: true, user: safe };
  },
  register: (payload) => {
    const exists = get().users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase());
    if (exists) return { ok: false, error: 'Email already exists' };
    const user = { id: `u${Date.now()}`, ...payload };
    const users = [...get().users, user];
    storage.set('auth_users', users);
    set({ users });
    const safe = { ...user };
    delete safe.password;
    storage.set('auth_user', safe);
    set({ user: safe });
    return { ok: true, user: safe };
  },
  logout: () => {
    storage.remove('auth_user');
    set({ user: null });
  },
  updateProfile: (patch) => {
    const { user, users } = get();
    if (!user) return;
    const updated = { ...user, ...patch };
    const nextUsers = users.map((u) => (u.id === user.id ? { ...u, ...patch } : u));
    storage.set('auth_user', updated);
    storage.set('auth_users', nextUsers);
    set({ user: updated, users: nextUsers });
  },
}));
