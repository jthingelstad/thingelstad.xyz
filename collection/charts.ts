// The small charts, written as plain SVG with titles so they read without scripts.
import { escapeHtml } from './html';
import type { MonthCount } from './schema';

// A twelve-month sparkline of commits and publications. Evidence, never a verdict.
export function sparkline(months: MonthCount[], label: string, variant?: string) {
  const max = Math.max(1, ...months.map((m) => m.count));
  const width = 12 * 7;
  const height = 18;
  const bars = months
    .map(({ month, count }, i) => {
      const h = count ? Math.max(2, Math.round((count / max) * (height - 2))) : 1;
      return `<rect x="${i * 7}" y="${height - h}" width="5" height="${h}" rx="1.5" class="${count ? 'spark-on' : 'spark-off'}"><title>${month}: ${count}</title></rect>`;
    })
    .join('');
  return `<svg class="sparkline${variant ? ` sparkline-${variant}` : ''}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${escapeHtml(label)}">${bars}</svg>`;
}
