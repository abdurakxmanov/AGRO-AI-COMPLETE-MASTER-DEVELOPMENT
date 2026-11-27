import { useState } from 'react';
import { Send, Bot, User, Sparkles, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';

const suggestions = [
  'What crops are suitable for Samarqand in spring?',
  'How should I plan irrigation for wheat?',
  'What are bee safety precautions before spraying?',
  'How to reduce feed waste on my farm?',
];

function demoReply(text) {
  const q = text.toLower();
  if (q.includes('bee') || q.includes('pesticide')) return 'Bee safety (demo): Check product label restrictions, flowering status, wind speed/direction, and nearby registered apiaries before any treatment. Never declare a field safe without authorized verification.';
  if (q.includes('irrigation') || q.includes('water')) return 'Irrigation recommendation (demo): For wheat in vegetative stage, monitor soil moisture and schedule drip irrigation early morning. Adjust based on local weather forecast and soil type.';
  if (q.includes('crop') || q.includes('plant')) return 'Crop planning (demo): Consider soil type, season, water availability, and market demand. For spring in Samarqand, common options include wheat, potato, and vegetables. Verify with local agronomist data.';
  if (q.includes('feed') || q.includes('waste')) return 'Feed recycling (demo): Crop residues like melon vines may be usable for some livestock, but suitability depends on animal type, residue condition, and spoilage. Always verify with an expert before feeding.';
  return 'AGRO AI demo assistant: I can help with crops, irrigation, greenhouse, livestock, silk, bee safety, marketplace, and supply chain questions. Connect a backend AI provider for live, context-aware responses.';
}

export default function AIAssistant() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am AGRO AI Assistant. Ask me about farming, livestock, bee safety, marketplace, or supply chain. This is a demo assistant until an AI provider is connected.' },
  ]);
  const [input, setInput] = useState('');

  const send = (text) => {
    const value = (text ?? input).trim();
    if (!value) return;
    const userMsg = { role: 'user', content: value };
    const reply = { role: 'assistant', content: demoReply(value) };
    setMessages((m) => [...m, userMsg, reply]);
    setInput('');
  };

  return (
    <div>
      <PageHeader title={t('ai.title')} subtitle={t('ai.subtitle')} />
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        <div className="xl:col-span-3 card flex flex-col h-[calc(100vh-220px)] min-h-[480px]">
          <div className="p-3 border-b border-gray-200 dark:border-gray-800 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2">
            <Info size={14} /> {t('ai.demoLabel')}
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
                {m.role === 'assistant' && <div className="w-8 h-8 rounded-full bg-brand-700 text-white flex items-center justify-center shrink-0"><Bot size={16} /></div>}
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.role === 'user' ? 'bg-brand-700 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'}`}>
                  {m.content}
                </div>
                {m.role === 'user' && <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0"><User size={16} /></div>}
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex gap-2">
              <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('ai.placeholder')} onKeyDown={(e) => e.key === 'Enter' && send()} />
              <button className="btn-primary px-3" onClick={() => send()}><Send size={16} /></button>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white mb-3"><Sparkles size={16} className="text-brand-600" />{t('ai.suggested')}</div>
          <div className="space-y-2">
            {suggestions.map((s) => (
              <button key={s} onClick={() => send(s)} className="w-full text-left text-sm p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
