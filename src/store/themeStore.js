import { create } from 'zustand';
import { storage } from '@/utils/storage';

function getAutoTheme(lightStart = '06:00', darkStart = '18:00') {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const [lh, lm] = lightStart.split(':').map(Number);
  const [dh, dm] = darkStart.split(':').map(Number);
  const light = lh * 60 + lm;
  const dark = dh * 60 + dm;
  return mins >= light && mins < dark ? 'light' : 'dark';
}

function resolveTheme(mode, lightStart, darkStart) {
  return mode === 'auto' ? getAutoTheme(lightStart, darkStart) : mode;
}

function applyTheme(resolved) {
  const root = document.documentElement;
  root.classList.toggle('dark', resolved === 'dark');
}

const initial = {
  mode: storage.get('theme_mode', 'light'),
  lightStart: storage.get('theme_light_start', '06:00'),
  darkStart: storage.get('theme_dark_start', '18:00'),
};

export const useThemeStore = create((set, get) => ({
  ...initial,
  resolved: resolveTheme(initial.mode, initial.lightStart, initial.darkStart),
  setMode: (mode) => {
    storage.set('theme_mode', mode);
    const { lightStart, darkStart } = get();
    const resolved = resolveTheme(mode, lightStart, darkStart);
    applyTheme(resolved);
    set({ mode, resolved });
  },
  setSchedule: (lightStart, darkStart) => {
    storage.set('theme_light_start', lightStart);
    storage.set('theme_dark_start', darkStart);
    const { mode } = get();
    const resolved = resolveTheme(mode, lightStart, darkStart);
    applyTheme(resolved);
    set({ lightStart, darkStart, resolved });
  },
  tick: () => {
    const { mode, lightStart, darkStart, resolved } = get();
    if (mode !== 'auto') return;
    const next = resolveTheme(mode, lightStart, darkStart);
    if (next !== resolved) {
      applyTheme(next);
      set({ resolved: next });
    }
  },
}));
