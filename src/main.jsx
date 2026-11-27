import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App';
import 'leaflet/dist/leaflet.css';
import './styles/index.css';
import './i18n';
import { useThemeStore } from './store/themeStore';

const { mode, lightStart, darkStart } = useThemeStore.getState();
const resolved = mode === 'auto'
  ? (() => {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const [lh, lm] = lightStart.split(':').map(Number);
      const [dh, dm] = darkStart.split(':').map(Number);
      const l = lh * 60 + lm;
      const d = dh * 60 + dm;
      return mins >= l && mins < d ? 'light' : 'dark';
    })()
  : mode;
document.documentElement.classList.toggle('dark', resolved === 'dark');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
