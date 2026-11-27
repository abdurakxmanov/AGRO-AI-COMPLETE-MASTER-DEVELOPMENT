import { format, formatDistanceToNow } from 'date-fns';

export function formatDate(value, fmt = 'dd MMM yyyy') {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '-';
  return format(d, fmt);
}

export function formatNumber(value, locale = 'en-US') {
  if (value === null || value === undefined) return '-';
  return new Intl.NumberFormat(locale).format(value);
}

export function formatCurrency(value, currency = 'UZS', locale = 'uz-UZ') {
  if (value === null || value === undefined) return '-';
  return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
}

export function timeAgo(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return formatDistanceToNow(d, { addSuffix: true });
}
