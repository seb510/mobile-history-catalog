# Документація проєкту

Актуалізовано 2026-12-20. Початок роботи — [README](../README.md). Чинні робочі правила — [AGENTS.md](../AGENTS.md); `CLAUDE.md` лише підключає їх. Хронологія виконаних проходів — [history.md](history.md), це архів.

## Актуальні довідники

- [Кабінет і синхронізація](collection-sync.md): Google OAuth, Cloudflare D1, міграція профілю й перевірка на двох пристроях.

- [Зворотний зв’язок → Telegram](feedback-telegram.md): форма, новий API, secrets, локальний запуск і тести.

- [Продовження на іншому комп’ютері — 16 листопада](handoff-2026-11-16.md): актуальні фото, кнопки еволюції, стан перевірок і запуск.
- [Попереднє продовження — 8 листопада](handoff-2026-11-08.md): історичний дизайн-прохід і результати тих перевірок.

- [Дизайн-система та сторінка телефону](design-system.md): дві редакції, кольори, рух, галерея, відео, таблиці та перевірки.
- [Переробка сучасної редакції «Технічний паспорт»](modern-redesign-progress.md): що зроблено, що лишилось і з чого почати наступну сесію.
- [Покриття контенту](content-coverage.md): переклади, наявність відео, прогалини.
- [Nokia 500/600/700 і Sony Xperia Z](nokia-500-600-700-xperia-z-2026-11-10.md): джерела характеристик, фото, ліцензії й ролики; Nokia 600 ілюстровано фото, наданими власником архіву.
- [Три моделі 1997–1999 років](retro-three-1997-1999.md): джерела характеристик, фото, ліцензій і відео для StarTAC 70, Nokia 8810 та Ericsson T28s.
- [SEO](seo.md): origin, індексація, OG, sitemap і перевірки.
- [Реалізація приватності](privacy-implementation.md): поточні ключі браузера й поведінка згоди; не юридична сертифікація.
- [Дозвіл Mobile Phone Museum](mobile-phone-museum-permission.md): умови використання й атрибуції.
- [Конструкції телефонів](form-factors.md): принципи класифікації.
- [Файли в Git](git-tracking.md): правила відстеження.

- [Аудіоприклади брендів](audio-implementation.md): джерела, відтворення й межі атрибуції.

## Дані й відтворювані аудити

- `npm run audit:locales` → [locale-audit.json](locale-audit.json).
- `npm run audit:seo` → перевірка поточного `dist/`, після збірки.
- `node scripts/audit-phone-data.mjs` → [інвентаризація Nokia/Siemens](nokia-siemens-inventory.md), це частина каталогу, а не всі моделі.
- [content-coverage.md](content-coverage.md) — редакційний огляд, оновлюється разом із контентом.
- [asset-audit.json](asset-audit.json) і [phone-image-inventory.json](phone-image-inventory.json) — знімки відповідних запусків; дата звіту важлива.

## Історичні проходи та джерела

Датовані звіти описують стан на момент проходу. Старі лічильники й пропуски в них не є актуальними показниками каталогу.

- [Походження записів журналу оновлень](updates-history-sources.md). Публічний журнал — `/updates/` у трьох локалях.
- [П’ять моделей 9 листопада: фото](retro-five-2026-11-09-images.json), [відео](retro-five-2026-11-09-videos.json).
- [Дозвіл Mobile Phone Museum та походження фото](mobile-phone-museum-permission.md).
- [Фото й відео Siemens SL45i — 10 листопада](siemens-sl45i-assets-2026-11-10.json).
- [Фото Sony Ericsson Xperia X1i](retro-seven-2026-11-09-images.json).
- [Motorola L6 і SLVR L9 — 21 грудня](motorola-l6-l9-2026-12-21.json): фото, відео, джерела й пропущені через розбіжності дані.
- [Сім моделей Nokia і Sony Ericsson — 22 грудня](nokia-se-seven-2026-12-22.json): фото, відео й пропущені через розбіжності дані.
- [Прогалини характеристик Nokia/Siemens — 27 грудня](nokia-siemens-gaps-2026-12-27.json): 224 заповнені поля у 78 моделях і джерела кожного значення.
- [Характеристики Sony Ericsson — 30 грудня](sony-ericsson-gaps-2026-12-30.json): 99 заповнених і 7 виправлених полів у 32 моделях, джерела й пропущені суперечливі дані.
- [Характеристики семи Sony Ericsson та Ericsson — 31 грудня](sony-ericsson-seven-gaps-2026-12-31.json): 26 заповнених і 5 виправлених полів, джерела й розбіжності.
- [Siemens SL10, Nokia 3300, Nokia E70, Samsung Serene і Motorola RIZR Z8 — 31 грудня](unusual-five-2026-12-31.json): фото, відео, джерела й пропущені через розбіжності дані.
- [Фото, збережені локально 1 січня](catalog-photo-localize-2027-01-01.json): KRZR K1 і Moto G; решта 52 головні фото лишаються зовнішніми через обмеження Wikimedia.
- [Nokia 7650, Xperia Pureness, X10 mini pro](nokia-se-three-2026-12-22.json): фото, відео й пропущені дані.
- [Google Pixel 9, 11 і 11 Pro — 27 грудня](google-pixel-2026-12-27.json): джерела характеристик, фото, ліцензії й відео.
- [Нова десятка 8 листопада](retro-ten-2026-11-08.md), [фото](retro-ten-2026-11-08-images.json), [відео](retro-ten-2026-11-08-videos.json).
- [Добірка 2005–2008](retro-ten-2005-2008.md): джерела характеристик, ліцензії фото й відео для десяти моделей.
- [Siemens A65 → SXG75](siemens-four-refresh.md).
- [N95 8GB](nokia-n95-8gb-sources.md), [Nokia X7/N79/N81](nokia-x7-n79-n81-images-2026-11-05.md).
- [Дизайн брендів](all-brands-design-2026-11-05.md), [аудит якості](quality-audit.md).
- [Експорт моделей 31 жовтня](exports/mobile-history-models-2026-10-31.docx) — архівний документ, знімок 115 моделей, не поточний каталог.

- [Siemens M55: дані, фото й відео](siemens-m55-sources.md). Бренди мають усі 39 локальних записів; audit:locales перевіряє і їх.
