import type { Locale } from './locales';

export const AFTER_BUTTONS_PATH = '/after-buttons/';
/** Перший рік розділу. Моделі до нього — основна, кнопкова частина архіву. */
export const AFTER_BUTTONS_FROM = 2011;

interface Chapter {
  id: string;
  slugs: readonly string[];
  /** Пара для порівняння: старіша модель і та, що продовжила її ідею. */
  bridge: readonly [string, string];
  copy: Record<Locale, { title: string; text: string }>;
}

// Кожна модель від AFTER_BUTTONS_FROM має бути рівно в одній главі: інакше збірка зупиниться.
export const AFTER_BUTTONS_CHAPTERS: readonly Chapter[] = [
  {
    id: 'own-way', bridge: ['nokia-n900', 'nokia-n9'],
    slugs: ['nokia-n9', 'nokia-808-pureview', 'nokia-x7', 'nokia-700', 'nokia-500', 'nokia-600', 'nokia-asha-311'],
    copy: {
      uk: { title: 'Своїм шляхом', text: 'На початку 2010-х Nokia шукала власну відповідь сенсорним телефонам: Symbian без клавіатури, жести Asha Touch, камера на 41 Мп і N9, яким керували самим змахом.' },
      en: { title: 'Going their own way', text: 'In the early 2010s Nokia looked for its own answer to touchscreen phones: Symbian without a keypad, Asha Touch gestures, a 41 MP camera and the N9, controlled by swipes alone.' },
    },
  },
  {
    id: 'live-tiles', bridge: ['nokia-n9', 'nokia-lumia-800'],
    slugs: ['nokia-lumia-800', 'nokia-lumia-920', 'nokia-lumia-520', 'nokia-lumia-620', 'nokia-lumia-630', 'microsoft-lumia-950'],
    copy: {
      uk: { title: 'Живі плитки', text: 'Lumia впізнавали здалеку: яскраві корпуси й екран із великих плиток, на яких оновлювалися повідомлення та новини. Ця глава тривала від Windows Phone 7.5 до Windows 10 Mobile.' },
      en: { title: 'Live Tiles', text: 'You could spot a Lumia from afar: bright bodies and a screen of large tiles where messages and news kept updating. This chapter ran from Windows Phone 7.5 to Windows 10 Mobile.' },
    },
  },
  {
    id: 'bigger-screens', bridge: ['htc-dream', 'samsung-galaxy-note'],
    slugs: ['samsung-galaxy-note', 'samsung-galaxy-s2', 'samsung-galaxy-s3', 'samsung-galaxy-s4', 'sony-ericsson-xperia-arc-s', 'sony-xperia-z', 'motorola-moto-g', 'huawei-u9508'],
    copy: {
      uk: { title: 'Екран росте', text: 'Клавіатура звільнила місце, і його зайняв екран. Galaxy Note повернув стилус, Xperia Z сховав скло від води, а Moto G зробив HD-екран доступним.' },
      en: { title: 'The screen grows', text: 'The keypad made room and the screen took it. The Galaxy Note brought back the stylus, the Xperia Z made glass water-resistant, and the Moto G made an HD display affordable.' },
    },
  },
  {
    id: 'gestures', bridge: ['apple-iphone', 'apple-iphone-x'],
    slugs: ['apple-iphone-x', 'apple-iphone-12', 'apple-iphone-13-pro', 'apple-iphone-14', 'apple-iphone-se-2022', 'apple-iphone-17', 'apple-iphone-18-pro'],
    copy: {
      uk: { title: 'Жест замість кнопки', text: 'iPhone X прибрав кнопку Home, і повертатися на головний екран стали змахом. Поруч стоїть iPhone SE 2022 року, який цю кнопку зберіг.' },
      en: { title: 'A gesture replaces the button', text: 'The iPhone X dropped the Home button, and a swipe took you back to the home screen. Next to it stands the 2022 iPhone SE, which kept the button.' },
    },
  },
  {
    id: 'camera-face', bridge: ['nokia-n95', 'google-pixel-11-pro'],
    slugs: ['google-pixel', 'google-pixel-6', 'google-pixel-8', 'google-pixel-9', 'google-pixel-11', 'google-pixel-11-pro', 'nokia-9-pureview', 'samsung-galaxy-s26-ultra', 'huawei-p-smart-plus', 'htc-u24-pro'],
    copy: {
      uk: { title: 'Камера стає обличчям', text: 'Спереду смартфони стали схожими, тож характер перейшов на задню панель. Планка камер видає Pixel, а п’ять об’єктивів по колу — Nokia 9 PureView.' },
      en: { title: 'The camera becomes the face', text: 'Smartphones began to look alike from the front, so character moved to the back. A camera bar gives away a Pixel, and a ring of five lenses the Nokia 9 PureView.' },
    },
  },
  {
    id: 'hinges', bridge: ['motorola-razr-v3', 'motorola-razr-ultra-2026'],
    slugs: ['samsung-galaxy-fold', 'samsung-galaxy-z-flip', 'samsung-galaxy-z-fold3', 'huawei-mate-xt', 'huawei-mate-xt-2', 'motorola-razr-ultra-2026', 'samsung-galaxy-z-fold8-ultra'],
    copy: {
      uk: { title: 'Шарніри повертаються', text: 'Телефон знову можна розкрити й закрити. Тепер складається сам екран: навпіл, як у RAZR, книжкою або втроє.' },
      en: { title: 'The hinge returns', text: 'Phones open and close again. This time the screen itself folds: in half like a RAZR, like a book, or in three.' },
    },
  },
  {
    id: 'against-the-grain', bridge: ['nokia-3310', 'nokia-3310-2017'],
    slugs: ['sony-ericsson-xperia-play', 'nokia-3310-2017', 'fairphone-gen-6'],
    copy: {
      uk: { title: 'Наперекір', text: 'Три телефони, які не пішли за всіма: Xperia PLAY сховав під екраном ігрові кнопки, 3310 повернувся з клавіатурою, а Fairphone власник може відремонтувати сам.' },
      en: { title: 'Against the grain', text: 'Three phones that did not follow the crowd: the Xperia PLAY hid gaming buttons under its screen, the 3310 came back with a keypad, and a Fairphone can be repaired by its owner.' },
    },
  },
];

export const AFTER_BUTTONS_COPY = {
  uk: {
    title: 'Після кнопок',
    intro: 'Куди зникли клавіатури, слайдери й розкладачки і що прийшло їм на зміну. Тут не всі смартфони, а лише ті, що продовжують історію кнопкових телефонів.',
    chapters: 'Глави розділу', compare: 'Звідки це почалося',
    outroTitle: 'А до цього були кнопки', outroText: 'Головна частина архіву — телефони 1997–2010 років із клавіатурами, механізмами й власним характером.', outroLink: 'До кнопкової епохи',
  },
  en: {
    title: 'After the buttons',
    intro: 'Where the keypads, sliders and clamshells went, and what took their place. This is not every smartphone, only those that carry on the story of button phones.',
    chapters: 'Chapters', compare: 'Where it began',
    outroTitle: 'Before this came buttons', outroText: 'The heart of the archive is phones from 1997–2010, with keypads, mechanisms and a character of their own.', outroLink: 'To the button-phone era',
  },
} as const;
