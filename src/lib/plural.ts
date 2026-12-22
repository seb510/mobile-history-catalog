import type { Locale } from './locales';
import { t } from './ui-strings';

/** "модель / моделі / моделей" — the noun that follows a phone count. */
export function phoneCountText(count: number, locale: Locale): string {
  const forms = t(locale).brands.phoneCount;
  if (locale === 'en') return count === 1 ? forms.one : forms.many;
  const lastTwo = count % 100;
  const last = count % 10;
  if (last === 1 && lastTwo !== 11) return forms.one;
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'few' in forms ? forms.few : forms.many;
  return forms.many;
}
