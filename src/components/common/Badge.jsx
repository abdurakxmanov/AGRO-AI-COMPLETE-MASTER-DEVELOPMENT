import { cn } from '@/utils/cn';

const tones = {
  green: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  blue: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
  yellow: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  red: 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400',
  gray: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
};

export default function Badge({ children, tone = 'gray', className }) {
  return <span className={cn('badge', tones[tone] || tones.gray, className)}>{children}</span>;
}
