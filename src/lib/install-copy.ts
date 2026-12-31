import type { Locale } from './locales';

/** «Встановити застосунок»: кнопка у футері та підказка для iPhone (InstallApp.astro). */
const uk = {
  button: 'Встановити застосунок',
  title: 'Встановити на iPhone чи iPad',
  intro: 'Значок з’явиться на початковому екрані, а сайт відкриватиметься на весь екран.',
  steps: [
    'Натисни «Поділитися» внизу або вгорі браузера. Якщо її не видно, спершу відкрий меню «•••».',
    'Вибери «На початковий екран».',
    'Натисни «Додати».',
  ],
  note: 'Застосунок зберігає «Мої телефони» окремо від браузера. Щоб бачити той самий список, увійди через Google і тут, і там.',
  close: 'Закрити',
};
type InstallCopy = typeof uk;
const en: InstallCopy = {
  button: 'Install the app',
  title: 'Install on iPhone or iPad',
  intro: 'An icon appears on the Home Screen, and the site opens full screen.',
  steps: [
    'Tap Share at the bottom or top of the browser. If you cannot see it, open the “•••” menu first.',
    'Choose “Add to Home Screen”.',
    'Tap “Add”.',
  ],
  note: 'The app keeps My phones separately from the browser. To see the same list, sign in with Google in both.',
  close: 'Close',
};
export const INSTALL_COPY: Record<Locale, InstallCopy> = { uk, en };
