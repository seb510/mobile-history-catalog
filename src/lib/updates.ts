export const UPDATES_COPY = {
 uk: { title:'Оновлення', intro:'Що змінилося в архіві: нові телефони, фотографії та можливості сайту.', additions:'Нові в архіві', changes:'Зміни на сайті', edition:'Журнал оновлень', note:'Дати в журналі позначають завершені зміни проєкту.', aboutLink:'Що нового в проєкті', release:'Випуск' },
 ru: { title:'Обновления', intro:'Что изменилось в архиве: новые телефоны, фотографии и возможности сайта.', additions:'Новое в архиве', changes:'Изменения на сайте', edition:'Журнал обновлений', note:'Даты в журнале обозначают завершённые изменения проекта.', aboutLink:'Что нового в проекте', release:'Выпуск' },
 en: { title:'Updates', intro:'What changed in the archive: new phones, photographs and site features.', additions:'New in the archive', changes:'Site changes', edition:'Update journal', note:'Dates in the journal mark completed project changes.', aboutLink:'What’s new in the project', release:'Released' },
} as const;
// Curated public changelog. Add completed changes only; no speculative release dates.
export const UPDATES = [{
  date: "2026-12-31", phones: ["siemens-sl10", "nokia-3300", "nokia-e70", "samsung-serene", "motorola-rizr-z8"], changes: {
    uk: ["П’ять телефонів незвичної форми: слайдер Siemens SL10 (1999) із чотириколірним екраном, музичний Nokia 3300 (2003), який тримають боком, Nokia E70 (2006), що розкривається у QWERTY обабіч екрана, Samsung Serene (2005) з круглою клавіатурою та Motorola RIZR Z8 (2007), що вигинається за формою обличчя. Усі мають фото, відео й джерела.", "Сторінки відкриваються спокійніше: вміст більше не стрибає під час завантаження. Каталог і сторінки брендів стали легшими, бо моделі для вікна «Еволюція» завантажуються лише тоді, коли воно потрібне."],
    en: ["Five phones with unusual shapes: the Siemens SL10 slider (1999) with its four-colour screen, the musical Nokia 3300 (2003) held sideways, the Nokia E70 (2006), which unfolds into QWERTY on both sides of the screen, the Samsung Serene (2005) with its round keypad, and the Motorola RIZR Z8 (2007), which bends to follow your face. All come with photos, video and sources.", "Pages open more calmly: the content no longer jumps while loading. The catalog and brand pages are lighter, because the phones in the Evolution window load only when it is needed."]
  }
}, {
  date: "2026-12-30", phones: [], changes: {
    uk: ["Новий розділ «Після кнопок»: сім коротких глав про те, що прийшло на зміну клавіатурам, слайдерам і розкладачкам. У кожній главі є порівняння зі старішим телефоном, а самі моделі, як і раніше, лишаються в каталозі.", "Характеристики 32 телефонів Sony Ericsson звірено з офіційними документами виробника. Заповнено батареї, кольори, пам’ять і камери для відеодзвінків, а кілька помилок виправлено: наприклад, K800i має батарею на 950 мА·год, а K550i важить 95 г.", "Сучасну редакцію легше читати на телефоні: підписи нижньої панелі більші, характеристики під назвою моделі йдуть рядками, а на обкладинці головної лишилася одна виділена кнопка.", "У вікні «Еволюція телефонів» видно, котра це модель року, та короткі дані про корпус, вагу й екран. На телефоні моделі тепер можна гортати рухом пальця ліворуч і праворуч."],
    en: ["A new section, “After the buttons”: seven short chapters on what replaced keypads, sliders and clamshells. Each chapter compares a phone with an older one, and every model stays in the catalog as before.", "Specifications of 32 Sony Ericsson phones were checked against the manufacturer’s own documents. Batteries, colours, memory and video call cameras were filled in, and a few errors were corrected: the K800i, for example, has a 950 mAh battery, and the K550i weighs 95 g.", "The modern edition is easier to read on a phone: the bottom bar labels are larger, the key specs under the model name run in rows, and the home cover now has a single highlighted button.", "The phone evolution window now shows each model’s place within its year and short facts about its body, weight and screen. On a phone you can swipe left and right between models."]
  }
}, {
  date: "2026-12-27", phones: ["google-pixel-11"], changes: {
    uk: ["Характеристики п’яти телефонів звірено з документами виробників: Sony Ericsson W850i, W890i, Xperia Pureness, Xperia X10 mini pro і Nokia 5500 Sport. Xperia X10 mini pro отримав нові фото, а Nokia 7650 — ще один кадр у галереї.", "У 78 моделей Nokia та Siemens заповнено порожні характеристики: камери, слоти пам’яті, батареї, екрани, процесори. Кожне значення взято з офіційної сторінки Nokia або з двох джерел, що збігаються; відсутню функцію тепер прямо позначено «Немає».", "Батареї ранніх Nokia 5110, 5510, 6110, 6210, 7110 і 8810 звірено з архівними сторінками nokia.com, а в 3210 виправлено ємність: 1250 мА·год.", "У сучасній редакції сині шапки стали чистішими: лінії й цифри більше не накладаються на креслярську сітку.", "До архіву додано базовий Pixel 11: характеристики з офіційної таблиці Google, фото, відео й порівняння з Pro та Pixel 9.", "Pixel 9 і Pixel 11 Pro звірено з офіційною таблицею Google: додано стартову ціну й подробиці камер, для Pixel 9 — ще й заряджання, а історії обох моделей переписано. Pixel 11 Pro замість схеми отримав справжнє фото, а Pixel 9 — ще один кадр у галереї."],
    en: ["Specifications of five phones were checked against manufacturer documents: the Sony Ericsson W850i, W890i, Xperia Pureness and Xperia X10 mini pro, and the Nokia 5500 Sport. The Xperia X10 mini pro has new photos, and the Nokia 7650 gallery gained one more.", "Empty specifications were filled in for 78 Nokia and Siemens models: cameras, memory card slots, batteries, screens and processors. Each value comes from Nokia’s official page or from two sources that agree; a missing feature is now clearly marked “None”.", "Batteries of the early Nokia 5110, 5510, 6110, 6210, 7110 and 8810 were checked against archived nokia.com pages, and the 3210 capacity was corrected to 1250 mAh.", "Blue headers in the modern edition are cleaner: lines and figures no longer overlap the drafting grid.", "The standard Pixel 11 has joined the archive, with specifications from Google’s official table, photos, video and comparisons with the Pro and the Pixel 9.", "Pixel 9 and Pixel 11 Pro were checked against Google’s official specifications: launch prices and camera details were added, plus charging for the Pixel 9, and both histories were rewritten. The Pixel 11 Pro now has a real photo instead of a drawing, and the Pixel 9 gallery gained one more."]
  }
}, {
  date: "2026-12-22", phones: ["sony-ericsson-w850i","sony-ericsson-w890i","sony-ericsson-w995","nokia-5500-sport","nokia-7370","nokia-n900","nokia-n9","nokia-7650","sony-ericsson-xperia-pureness","sony-ericsson-xperia-x10-mini-pro"], changes: {
    uk: ["Десять нових телефонів: перша камера Nokia 7650, прозорий Xperia Pureness, крихітний X10 mini pro, Walkman-слайдери Sony Ericsson W850i і W995, тонкий W890i, спортивна Nokia 5500 Sport, поворотна Nokia 7370, а також N900 і N9 на Linux. Усі мають фото, відео й джерела.", "Maemo / MeeGo отримала окрему сторінку в розділі операційних систем. У сучасній редакції сторінки брендів та ОС показують, з яких років телефони є в архіві.", "Сучасна редакція стала «Технічним паспортом»: сині креслярські шапки, білі аркуші характеристик, нові піктограми й більші картки. Вона вмикається кнопкою стилю в шапці; «Журнал» лишився таким, як був.", "На сторінках телефонів у сучасній редакції з’явилося креслення «У масштабі»: корпус спереду й збоку поруч із банківською карткою. Воно є в моделей, для яких відомі габарити.", "Під час прокрутки блоки більше не блимають, коли з’являються на екрані.", "Зимове оформлення тепер своє в кожній редакції: ялинкова гірлянда з теплими кулями в «Журналі» і креслярська з шестикутними ліхтариками в «Технічному паспорті». Сніг рідшає, коли ви читаєте далі, і поступово вкриває низ екрана, доки його не прибере снігоочисник.", "Логотип сайту став чіткішим: більші клавіші й пряміші кути. Іконки та картинка для соцмереж теж оновлені."],
    en: ["Ten new phones: the Nokia 7650, Nokia’s first with a camera, the see-through Xperia Pureness, the tiny X10 mini pro, the Sony Ericsson W850i and W995 Walkman sliders, the slim W890i, the rugged Nokia 5500 Sport, the swivelling Nokia 7370, and the Linux-based N900 and N9. All come with photos, video and sources.", "Maemo / MeeGo now has its own page in the operating systems section. In the modern edition, brand and OS pages show which years the archive’s phones come from.", "The modern edition is now a “Technical passport”: blue drafting headers, white specification sheets, new icons and larger cards. Switch it on with the style button in the header; the magazine edition stays as it was.", "Phone pages in the modern edition gained a “To scale” drawing: the body from the front and side next to a bank card. It appears for models with known dimensions.", "Blocks no longer flicker as they scroll into view.", "Each edition now has its own winter look: a spruce garland with warm glass balls in the magazine, and a drafted one with hexagonal lamps in the Technical passport. The snowfall thins out as you read on and slowly settles along the bottom of the screen until a snowplough clears it.", "The site logo is crisper, with larger keys and squarer corners. The icons and the social sharing image have been updated too."]
  }
}, {
  date: "2026-12-21", phones: ["motorola-l6", "motorola-slvr-l9"], changes: {
    uk: ["Дві моделі з родини SLVR: доступніша Motorola L6 (2005) з хвилястою клавіатурою і SLVR L9 (2007) з FM-радіо та камерою 2 МП. Обидві мають фото, відео й джерела."],
    en: ["Two models from the SLVR family: the more affordable Motorola L6 (2005) with its wave-shaped keypad, and the SLVR L9 (2007) with an FM radio and a 2 MP camera. Both come with photos, video and sources."]
  }
}, {
  date: "2026-12-20", phones: ["nokia-8210", "nokia-9210-communicator", "motorola-v70", "sony-ericsson-z600"], changes: {
    uk: ["Чотири телефони 1999–2003 років: модна Nokia 8210, комунікатор Nokia 9210 на Symbian, Motorola V70 з поворотною кришкою і розкладачка Sony Ericsson Z600 зі змінними панелями. Усі мають фото, відео й джерела."],
    en: ["Four phones from 1999–2003: the fashionable Nokia 8210, the Symbian-based Nokia 9210 Communicator, the Motorola V70 with its rotating cover and the Sony Ericsson Z600 clamshell with swappable covers. All come with photos, video and sources."]
  }
}, {
  date: "2026-12-13", phones: ["nokia-6260", "nokia-5140", "nokia-6131", "nokia-6110-navigator", "nokia-n85", "sony-ericsson-z1010", "sony-ericsson-p990i", "sony-ericsson-s500i", "sony-ericsson-w960i", "sony-ericsson-w980i", "nokia-5610-xpressmusic", "nokia-5730-xpressmusic", "nokia-5330-mobile-tv-edition", "nokia-5320-xpressmusic", "nokia-5220-xpressmusic", "nokia-5630-xpressmusic"], changes: {
    uk: ["Десять нових моделей Nokia і Sony Ericsson: поворотна розкладачка 6260, спортивна 5140 з компасом, 6131 із кнопкою відкривання, 6110 Navigator з GPS, двосторонній слайдер N85, перший 3G-телефон Sony Ericsson Z1010, комунікатор P990i, «сезонний» S500i та музичні W960i і W980i. Усі мають фото, відео й джерела.", "Huawei Mate XT 2 отримав головне зображення — рекламний рендер Huawei з чесним підписом. У галереї першого Mate XT поруч із чорним корпусом з’явилося червоне виконання.", "Історію Alcatel One Touch 155 доповнено подробицями з огляду Mobile-review 2005 року: смарагдове підсвічування, гумова клавіатура, прозора накладка для фото на задній кришці й дві вбудовані гри.", "Ще шість музичних Nokia: слайдер 5610 XpressMusic із музичним повзунком, 5730 XpressMusic із висувною QWERTY, 5330 Mobile TV Edition — єдиний кнопковий Nokia з телетюнером DVB-H, смартфон 5320 XpressMusic з ігровими клавішами N-Gage, асиметрична 5220 XpressMusic завтовшки 10,5 мм і тонкий смартфон 5630 XpressMusic із Wi-Fi. Історії 5300, 5310 і 5130 XpressMusic переписано, а їхні галереї та галереї 5800 і 5730 поповнено новими фото. Huawei Mate XT 2 отримав у галерею фото розгорнутого телефона в руці.", "Оновлено оформлення «Журнал»: світліший папір, фото на чистому тлі, тонкі лінії замість щільних плашок і більше повітря. Сторінка телефону отримала «паспорт» із чотирма ключовими характеристиками й вкладки з піктограмами, картки каталогу — рядок «конструкція · вага», роки в каталозі стали великими рубриками. Додано легку анімацію: фото на картці трохи піднімається під курсором; якщо в системі вимкнено анімації, рух не вмикається. Нове оформлення поширено на порівняння, бренди, журнал оновлень і сторінки ОС: версії систем подано як хронологію з тонкими лініями. Додано плавність на всьому сайті в обох редакціях: сторінки змінюються м’яким переходом, картки й фото проявляються, списки розкриваються плавно, а кнопки відгукуються на натискання. Кабінет «Мої телефони» і таблиця характеристик теж стали легшими: цифри колекції — у рядок, без плашок. Картки більше не підскакують під курсором, а всі піктограми сайту — від меню й вкладок до теми, галереї та порівняння — перемальовано в одному стилі. Рамки під курсором тепер змінюються плавно. «Еволюція телефонів» у «Журналі» отримала теплу темну сцену з мідним акцентом. Вікна, списки й пошук з’являються плавно, а блоки під час прокручування більше не стрибають. З’явилася кнопка «Догори», а до свят сайт отримав зимовий настрій: гірлянду під шапкою й сніг, який можна вимкнути.", "Головні фото дев’яти моделей (зокрема першого iPhone, HTC Dream і трьох Pixel) тепер зберігаються на самому сайті, а не завантажуються з Wikimedia, тож сторінки відкриваються швидше."],
    en: ["Ten new Nokia and Sony Ericsson models: the swivelling 6260 clamshell, the sporty 5140 with a compass, the button-opening 6131, the GPS-equipped 6110 Navigator, the two-way N85 slider, Sony Ericsson’s first 3G phone the Z1010, the P990i communicator, the seasonal S500i and the W960i and W980i music phones. All come with photos, video and sources.", "The Huawei Mate XT 2 gained a main image: a clearly labelled Huawei promotional render. The original Mate XT gallery now shows the red finish next to the black one.", "The Alcatel One Touch 155 story gained details from a 2005 Mobile-review test: emerald backlighting, a rubber keypad, a clear photo window on the back cover and two built-in games.", "Six more Nokia music phones: the 5610 XpressMusic slider with its music slider key, the 5730 XpressMusic with a slide-out QWERTY, the 5330 Mobile TV Edition, the only keypad Nokia with a DVB-H TV tuner, the 5320 XpressMusic smartphone with N-Gage gaming keys, the asymmetric 10.5 mm 5220 XpressMusic, and the slim 5630 XpressMusic smartphone with Wi-Fi. The 5300, 5310 and 5130 XpressMusic stories were rewritten, and their galleries, along with those of the 5800 and 5730, gained new photos. The Huawei Mate XT 2 gallery gained a photo of the phone unfolded in hand.", "The “Journal” edition has a fresh look: lighter paper, photos on a clean background, fine rules instead of dense panels and more breathing room. Phone pages gained a “passport” of four key specs and tabs with icons, catalogue cards show “form · weight”, and the catalogue years became large section headings. A light animation lifts the card photo slightly under the cursor; it stays off when the system asks for reduced motion. The new look now also covers the comparison, brands, update journal and OS pages, where system versions read as a timeline with fine rules. The whole site now moves more smoothly in both editions: pages change with a soft transition, cards and photos fade in, lists open smoothly and buttons respond to presses. The “My phones” cabinet and the spec table are lighter too, with collection figures set in a single row instead of boxes. Cards no longer jump under the cursor, and every icon on the site, from the menu and tabs to the theme, gallery and comparison, was redrawn in a single style. Borders now change smoothly under the cursor. In the Journal edition, “Phone evolution” has a warm dark scene with a copper accent. Dialogs, dropdowns and search open smoothly, and blocks no longer jump while scrolling. A “Back to top” button was added, and for the holidays the site has a winter mood: a garland under the header and snowfall you can switch off.", "Main photos for nine models (including the original iPhone, HTC Dream and three Pixels) are now stored on the site itself instead of loading from Wikimedia, so pages open faster."]
  }
}, {
  date: "2026-11-28", phones: [], changes: {
    uk: ["«Еволюцію телефонів» тепер можна відкрити й з каталогу: там вона показує всі моделі архіву по черзі. Вікно має один спосіб перегляду, а пояснення «Інновація року» стоїть поруч з історією моделі."],
    en: ["“Phone evolution” now opens from the catalogue too, where it steps through every model in the archive. The window has a single view, and the “Innovation of the year” note sits next to each model’s story."]
  }
}, {
  date: "2026-11-27", phones: ["sony-ericsson-z610i", "sony-ericsson-w350i", "sony-ericsson-satio", "sony-ericsson-w705", "sony-ericsson-c902", "sony-ericsson-xperia-play"], changes: {
    uk: ["До W705, C902 і Xperia PLAY приєдналися дзеркальна розкладачка Z610i, Walkman W350i і камерофон Satio. У галереї razr ultra (2026) з’явився вигляд спереду."],
    en: ["The mirrored Z610i, Walkman W350i and Satio camera phone join the W705, C902 and Xperia PLAY. The razr ultra (2026) gallery now includes a front view."]
  }
}, {
  date: "2026-11-26", phones: ["sony-ericsson-p900", "nokia-n91", "motorola-aura"], changes: {
    uk: ["До архіву додано P900 зі стилусом, музичну Nokia N91 і поворотну Motorola AURA.", "Усі три моделі отримали фото (зокрема знайдений для AURA реальний екземпляр замість заглушки), відеоогляди й повніші технічні портрети з офіційних і перевірених джерел.", "З’явилися приклади використання HarmonyOS на Huawei Mate XT і Mate XT 2. На вузьких екранах довгі хронології версій ОС згорнуто в список «Перейти до версії»."],
    en: ["Added the stylus-driven P900, the music-focused Nokia N91 and the swivelling Motorola AURA.", "All three models gained photos (including a real AURA unit found to replace the placeholder), video reviews and fuller spec tables sourced from official and verified references.", "Added HarmonyOS usage examples on the Huawei Mate XT and Mate XT 2. On narrow screens, long OS version timelines collapse into a “Jump to a version” list."]
  }
}, {
  date: "2026-11-22", phones: ["samsung-galaxy-z-flip", "apple-iphone-14", "fairphone-gen-6"], changes: {
    uk: ["В еволюції телефонів оновили ілюстрації до п’яти років. Кадр 2025 року показує знімний дисплей Fairphone, а 2026-й розповідає про шифрування RCS між Android та iPhone.", "Додано відеоогляди Galaxy Z Flip та iPhone 14 і розбирання Fairphone шостого покоління."],
    en: ["Updated the illustrations for five years in phone evolution. The 2025 frame shows the Fairphone’s removable display, and 2026 covers encrypted RCS between Android and iPhone.", "Added Galaxy Z Flip and iPhone 14 video reviews and a teardown of the sixth-generation Fairphone."]
  }
}, {
  date: "2026-11-21", phones: ["nokia-6303-classic", "nokia-n97"], changes: {
    uk: ["Додано Nokia 6303 classic (2009) із відео 2009 року та двома зразками знімків із камери.", "На сторінках брендів моделі йдуть суцільною сіткою з мітками початку кожного року. До потрібного року можна перейти зі списку над моделями або зі стрічки внизу вікна еволюції бренду.", "Доповнено історію Nokia E90 Communicator, додано три фото й відеоогляд 2007 року."],
    en: ["Added the Nokia 6303 classic (2009) with a video from 2009 and two camera samples.", "Brand pages use a continuous grid with a marker where each year starts. Jump to a year from the index above the models or from the strip at the bottom of the brand evolution window.", "Expanded the Nokia E90 Communicator story and added three photos and a video review from 2007."]
  }
}, {
  date: "2026-11-20", phones: [], changes: {
    uk: ["Архів виходить українською та англійською. Доповнили історію Siemens моделями SL45i, S55 і SK65."],
    en: ["The archive is published in Ukrainian and English. The Siemens history now features the SL45i, S55 and SK65."]
  }
}, {
  "date": "2026-11-19",
  "phones": [],
  "changes": {
    "uk": [
      "В «Еволюції телефонів» на головній — по одній моделі за кожен рік від 1997 до 2026. Гортай фото й дивись, як змінювалися звичні дії — від набору SMS до зйомки на складаний смартфон.",
      "З другого кадру можна порівняти телефон із попередньою моделлю. Це працює і в хронологіях брендів."
    ],
    "ru": [
      "В «Эволюции телефонов» на главной — по одной модели за каждый год с 1997 по 2026. Листай фотографии и смотри, как менялись привычные действия — от набора SMS до съёмки на складной смартфон.",
      "Со второго кадра можно сравнить телефон с предыдущей моделью. Это работает и в хронологиях брендов."
    ],
    "en": [
      "The homepage timeline features one phone for every year from 1997 to 2026. Browse the photos to see how everyday habits changed, from typing a text to taking a photo on a foldable.",
      "From the second slide onward, you can compare each phone with the previous model. This also works in the brand timelines."
    ]
  }
}, {
  "date": "2026-11-17",
  "phones": ["nokia-1110", "sony-ericsson-k610i", "nokia-1200", "nokia-6700-classic", "nokia-asha-311", "nokia-808-pureview"],
  "changes": {
    "uk": [
      "Додано шість телефонів із фото й відео, серед них Nokia 6700 classic, Asha 311 і 808 PureView.",
      "Оновлено фото Samsung SGH-E700, HTC U24 Pro, Siemens Xelibri 8 та iPhone SE (2022).",
      "Уточнено дані Nokia 500, 5800 XpressMusic, 600, 700 і Galaxy S26 Ultra.",
      "Додано відео для 23 наявних моделей. Пошук розпізнає кирилицю, дефіси й пробіли в назвах."
    ],
    "ru": [
      "Добавлены шесть телефонов с фото и видео, среди них Nokia 6700 classic, Asha 311 и 808 PureView.",
      "Обновлены фотографии Samsung SGH-E700, HTC U24 Pro, Siemens Xelibri 8 и iPhone SE (2022).",
      "Уточнены данные Nokia 500, 5800 XpressMusic, 600, 700 и Galaxy S26 Ultra.",
      "Добавлены видео для 23 моделей из каталога. Поиск распознаёт кириллицу, дефисы и пробелы в названиях."
    ],
    "en": [
      "Added six phones with photos and videos, including the Nokia 6700 classic, Asha 311 and 808 PureView.",
      "Updated photos for the Samsung SGH-E700, HTC U24 Pro, Siemens Xelibri 8 and iPhone SE (2022).",
      "Updated details for the Nokia 500, 5800 XpressMusic, 600, 700 and Galaxy S26 Ultra.",
      "Added videos for 23 existing models. Search recognises Cyrillic letters, hyphens and spaces in model names."
    ]
  }
}, {
  "date": "2026-11-16",
  "phones": ["motorola-startac-70", "nokia-8810", "ericsson-t28s"],
  "changes": {
    "uk": ["Уточнено джерела трьох фото Xperia Z та атрибуцію двох фото Nokia 600, наданих власником архіву.", "Додано Motorola StarTAC 70 (1997), Nokia 8810 (1998) та Ericsson T28s (1999) трьома мовами; підібрано відео й фото. Створено сторінку бренду Ericsson.", "Галереї цих трьох моделей доповнено шістьма фото: по два на телефон із підписами та джерелами. Для Nokia 8810 показані ракурси рідкісного золотого прототипу окремо від стандартної версії."],
    "ru": ["Уточнены источники трёх фотографий Xperia Z и атрибуция двух фотографий Nokia 600, предоставленных владельцем архива.", "Добавлены Motorola StarTAC 70 (1997), Nokia 8810 (1998) и Ericsson T28s (1999) на трёх языках; подобраны видео и фотографии. Создана страница бренда Ericsson.", "Галереи этих трёх моделей дополнены шестью фотографиями: по две на телефон с подписями и источниками. Ракурсы редкого золотого прототипа Nokia 8810 обозначены отдельно от стандартной версии."],
    "en": ["Clarified the sources for all three Xperia Z photos and the credit for two Nokia 600 photos supplied by the archive owner.", "Added the Motorola StarTAC 70 (1997), Nokia 8810 (1998) and Ericsson T28s (1999) in all three languages, with videos and photos. Added an Ericsson brand page.", "Expanded these three galleries with six photos, two per phone, each with captions and sources. The rare gold Nokia 8810 prototype is identified separately from the standard version."]
  }
}, {
  "date": "2026-11-15",
  "phones": ["siemens-s10", "nokia-6110", "nokia-5110", "motorola-cd930", "apple-iphone-se-2022", "apple-iphone-17"],
  "evolution": true,
  "changes": {
    "uk": ["На головній з’явилася повноекранна «Еволюція телефонів» з однією моделлю на кожен рік, представлений в архіві. На сторінках брендів є власні хронології."],
    "ru": ["На главной появилась полноэкранная «Эволюция телефонов» с одной моделью на каждый год, представленный в архиве. На страницах брендов есть свои хронологии."],
    "en": ["The homepage now has a full-screen timeline with one model for each year represented in the archive. Brand pages have their own timelines."]
  }
}, {
  "date": "2026-11-14",
  "phones": ["nokia-n73", "siemens-me75"],
  "changes": {
    "uk": [
      "Оновлено обидві редакції: прямокутні плитки в «Журналі», фіолетова палітра в сучасній і впорядкована навігація в обох.",
      "Каталог повертає до останньої відкритої картки зі збереженими фільтрами. У порівнянні — три нові пари з короткими поясненнями.",
      "У кабінеті можна завантажити свою хронологію телефонів як PNG. Оновлено логотип і фавіконку.",
      "У хронології операційних систем (Symbian, Series 40, Android, Windows Phone, Windows Mobile) додано перевірені дати виходу версій — місяць і рік, де відомо, інакше лише рік."
    ],
    "ru": [
      "Обновлены оба оформления: прямоугольные плитки в «Журнале», фиолетовая палитра в современном стиле и упорядоченная навигация в обоих.",
      "Каталог возвращает к последней открытой карточке с сохранёнными фильтрами. В сравнении — три новые пары с короткими пояснениями.",
      "В кабинете можно скачать свою хронологию телефонов в PNG. Обновлены логотип и фавиконка.",
      "В хронологии операционных систем (Symbian, Series 40, Android, Windows Phone, Windows Mobile) добавлены проверенные даты выхода версий — месяц и год, где известно, иначе только год."
    ],
    "en": [
      "Both editions have refreshed navigation, with square tiles in Magazine and a violet palette in Modern.",
      "The catalog takes you back to the last phone you opened with your filters intact. Compare has three new curated pairs with short notes.",
      "Download your phone timeline as a PNG from Account. The logo and favicon have been refreshed.",
      "The OS version timelines (Symbian, Series 40, Android, Windows Phone, Windows Mobile) now show verified release dates — month and year where confirmed, otherwise just the year."
    ]
  }
}, {
  "date": "2026-11-12",
  "phones": [
    "sony-cmd-j5",
    "nokia-6720-classic",
    "apple-iphone-x"
  ],
  "changes": {
    "uk": [
      "У «Кабінеті» можна знайти телефон і додати або змінити роки користування.",
      "Додано вхід через Google, індикатор сеансу та синхронізацію колекції між пристроями.",
      "Розширено хронологію Symbian і уточнено версії Series 40."
    ],
    "ru": [
      "В «Кабинете» можно найти телефон и добавить или изменить годы использования.",
      "Добавлены вход через Google, индикатор сеанса и синхронизация коллекции между устройствами.",
      "Расширена хронология Symbian и уточнены версии Series 40."
    ],
    "en": [
      "In Account, you can find a phone and add or edit the years you used it.",
      "Added Google sign-in, a session indicator and cross-device collection sync.",
      "Expanded the Symbian timeline and clarified Series 40 versions."
    ]
  }
}, {
  "date": "2026-11-11",
  "phones": ["nokia-lumia-800", "nokia-lumia-920", "nokia-lumia-630", "microsoft-lumia-950"],
  "changes": {
    "uk": ["Додано рубрику «Операційні системи»: історія платформ, ілюстрації інтерфейсів і телефони з архіву.", "Розширено історію Windows Phone від 7 до Windows 10 Mobile. Додано чотири Lumia та ілюстрацію для кожного покоління.", "Уточнено ОС для 20 моделей і додано фото екранів для Symbian 9.2 та 9.3.", "Оновлено галереї Nokia 600 і Sony Xperia Z.", "Розширено хронологію Android до 35 версій, із зображеннями для 34."],
    "ru": ["Добавлена рубрика «Операционные системы»: история платформ, иллюстрации интерфейсов и телефоны из архива.", "Расширена история Windows Phone от 7 до Windows 10 Mobile. Добавлены четыре Lumia и иллюстрация для каждого поколения.", "Уточнены ОС для 20 моделей и добавлены фото экранов для Symbian 9.2 и 9.3.", "Обновлены галереи Nokia 600 и Sony Xperia Z.", "Хронология Android расширена до 35 версий, для 34 добавлены изображения."],
    "en": ["Added an Operating Systems section with platform histories, interface illustrations and phones from the archive.", "Expanded the Windows Phone timeline from 7 to Windows 10 Mobile, with four Lumia models and an illustration for each generation.", "Documented the OS for 20 models and added screen photos for Symbian 9.2 and 9.3.", "Updated the Nokia 600 and Sony Xperia Z galleries.", "Expanded the Android timeline to 35 releases, with images for 34."]
  }
}, {
  "date": "2026-11-10",
  "phones": ["nokia-500", "nokia-600", "nokia-700", "sony-xperia-z"],
  "changes": {
    "uk": ["Додано Nokia 500, 600 і 700 та Sony Xperia Z трьома мовами; для кожної моделі підібрано відео.", "Для Nokia 500, Nokia 700 і Xperia Z додано фото з Wikimedia Commons із вільними ліцензіями. Nokia 600 позначено як анонсовану, але скасовану модель; для неї використано фото, надані власником архіву.", "Створено сторінку бренду Sony та додано добірку Xperia Z."],
    "ru": ["Добавлены Nokia 500, 600 и 700, а также Sony Xperia Z на трёх языках; для каждой модели подобрано видео.", "Для Nokia 500, Nokia 700 и Xperia Z добавлены фотографии из Wikimedia Commons со свободными лицензиями. Nokia 600 отмечена как анонсированная, но отменённая модель; для неё использованы фотографии, предоставленные владельцем архива.", "Создана страница бренда Sony и добавлена подборка Xperia Z."],
    "en": ["Added Nokia 500, 600 and 700, plus Sony Xperia Z, in all three languages, with a video for each model.", "Added freely licensed Wikimedia Commons photos for Nokia 500, Nokia 700 and Xperia Z. Nokia 600 is identified as announced but cancelled and illustrated with photos supplied by the archive owner.", "Created a Sony brand page and added the Xperia Z selection."]
  }
}, {
  "date": "2026-11-09",
  "phones": ["siemens-m55", "nokia-6230i", "nokia-6280", "sony-ericsson-k810i", "sony-ericsson-w910i", "lg-kg800", "nokia-8600-luna", "nokia-7900-prism", "nokia-7710", "siemens-sl45i", "siemens-xelibri-2", "siemens-xelibri-8", "sony-ericsson-xperia-x1"],
  "changes": {
    "uk": [
      "Додано п’ять моделей 2005–2007 років із фото, відео й перекладами.",
      "До каталогу приєдналися Nokia 8600 Luna, 7900 Prism і 7710, Siemens SL45i та Xelibri 2/8, Sony Ericsson Xperia X1.",
      "Додано компактну форму пропозицій, виправлень і повідомлень про баги.",
      "Пошук бренду й моделі виключає телефони, які вже є в архіві.",
      "Підключено доставку звернень у Telegram. Оновлено пояснення приватності й переклади всіх брендів."
    ],
    "ru": [
      "Добавлены пять моделей 2005–2007 годов с фото, видео и переводами.",
      "В каталог добавлены Nokia 8600 Luna, 7900 Prism и 7710, Siemens SL45i и Xelibri 2/8, Sony Ericsson Xperia X1.",
      "Добавлена компактная форма предложений, исправлений и сообщений об ошибках.",
      "Поиск бренда и модели исключает телефоны, которые уже есть в архиве.",
      "Подключена доставка обращений в Telegram. Обновлены пояснения приватности и переводы всех брендов."
    ],
    "en": [
      "Added five 2005–2007 phones with photos, videos and translations.",
      "Added Nokia 8600 Luna, 7900 Prism and 7710, Siemens SL45i and Xelibri 2/8, and Sony Ericsson Xperia X1.",
      "Added a compact form for suggestions, corrections and bug reports.",
      "Brand and model search excludes phones already in the archive.",
      "Connected Telegram feedback delivery and updated the privacy explanation and translations for all brands."
    ]
  }
},
{
  "date": "2026-11-08",
  "phones": [
    "nokia-5510",
    "nokia-3650",
    "nokia-7600",
    "nokia-n93",
    "nokia-e90",
    "sony-ericsson-p800",
    "sony-ericsson-p910i",
    "sony-ericsson-w900i",
    "sony-ericsson-w880i",
    "sony-ericsson-c905",
    "nokia-6300",
    "nokia-5310-xpressmusic",
    "nokia-5300-xpressmusic",
    "nokia-6500-slide",
    "sony-ericsson-k550i",
    "sony-ericsson-w610i",
    "samsung-sgh-d900",
    "samsung-sgh-u900",
    "motorola-krzr-k1",
    "lg-vx8500"
  ],
  "changes": {
    "uk": [
      "Додано 20 ретро-моделей із фото, відео й перекладами.",
      "Сучасний дизайн: Liquid Glass і бірюзовий акцент. Журнал зберіг мідь.",
      "Оновлено логотип, favicon, хедер, футер і мобільне меню.",
      "Плавніша галерея, іконки керування та зразки кольорів корпусу.",
      "Закріплено назви моделей у порівнянні й покращено таблиці.",
      "Додано звуки ввімкнення для всіх 11 брендів. LG VX8500 виправлено на слайдер.",
      "Додано особисту хронологію, недавні поповнення на головній і прев’ю посилань."
    ],
    "ru": [
      "Добавлено 20 ретромоделей с фото, видео и переводами.",
      "Современный дизайн: Liquid Glass и бирюзовый акцент. Журнал сохранил медь.",
      "Обновлены логотип, favicon, хедер, футер и мобильное меню.",
      "Более плавная галерея, иконки управления и образцы цветов корпуса.",
      "Закреплены названия моделей в сравнении и улучшены таблицы.",
      "Добавлены звуки включения для всех 11 брендов. LG VX8500 исправлен на слайдер.",
      "Добавлены личная хронология, недавние пополнения на главной и превью ссылок."
    ],
    "en": [
      "Added 20 retro models with photos, videos and translations.",
      "Modern design: Liquid Glass and teal accents. The magazine retains copper.",
      "Updated the logo, favicons, header, footer and mobile menu.",
      "Smoother galleries, icon controls and body-colour swatches.",
      "Added sticky model names in comparison and refined specification tables.",
      "Added startup sounds for all 11 brands. Corrected the LG VX8500 to a slider.",
      "Added a personal timeline, recent additions on the homepage and link previews."
    ]
  }
},
{"date":"2026-11-07","phones":[],"changes":{"uk":["Розширено відеотеку: огляди, ретроспективи та демонстрації меню для Nokia, Siemens, Motorola, Sony Ericsson і Samsung. Додано фільтр моделей із відео та позначки на картках.","«Обране» перетворено на «Мої телефони» — особисту добірку моделей, якими користувалися.","Оновлено історії моделей, характеристики та мобільну навігацію сторінок телефонів. Завершено перевірку узгодженості перекладів."],"ru":["Расширена видеотека: обзоры, ретроспективы и демонстрации меню для Nokia, Siemens, Motorola, Sony Ericsson и Samsung. Добавлены фильтр моделей с видео и отметки на карточках.","«Избранное» преобразовано в «Мои телефоны» — личную подборку моделей, которыми пользовались.","Обновлены истории моделей, характеристики и мобильная навигация страниц телефонов. Завершена проверка согласованности переводов."],"en":["Expanded the video library with reviews, retrospectives and menu demonstrations for Nokia, Siemens, Motorola, Sony Ericsson and Samsung. Added video filtering and card badges.","Favourites became My phones: a personal collection of phones you have used.","Updated model histories, specifications and mobile navigation on phone pages, and completed a translation consistency audit."]}},
{"date":"2026-11-05","phones":[],"changes":{"uk":["Поповнено ретро-добірку моделями Nokia 8800, N90 і Sony Ericsson S700i. Додано бренди LG та Alcatel і розширено історії чинних виробників сучасними моделями.","Перероблено сторінки брендів: виразніший вступ про виробника, компактніша композиція та узгоджені ховери карток.","Оновлено фотографії Nokia X7, N79, N81 та інших моделей; N81 8GB представлено як споріднену версію. Для нових поповнень додано позначку «Нове»."],"ru":["Ретроподборка пополнена Nokia 8800, N90 и Sony Ericsson S700i. Добавлены бренды LG и Alcatel, истории действующих производителей продолжены современными моделями.","Переработаны страницы брендов: более выразительное введение о производителе, компактная композиция и единые ховеры карточек.","Обновлены фотографии Nokia X7, N79, N81 и других моделей; N81 8GB представлен как родственная версия. Для новых пополнений добавлена отметка «Новое»."],"en":["Added Nokia 8800, N90 and Sony Ericsson S700i to the retro selection. Introduced LG and Alcatel brand pages and extended active manufacturers’ timelines with modern models.","Redesigned brand pages with clearer manufacturer introductions, more compact layouts and consistent card hover effects.","Refreshed photos for Nokia X7, N79, N81 and other models, and included N81 8GB as a related variant. Added a badge for recent additions."]}},
{"date":"2026-10-31","phones":[],"changes":{"uk":["Додано загальний пошук телефонів із доступом із хедера.","З’явилися політика приватності, пояснення cookies і керування згодою.","Оновлено фото й історії Siemens, Nokia 5700 та N95; додано Nokia 6800, 7280 і 6233. Удосконалено навігацію за роками в каталозі."],"ru":["Добавлен общий поиск телефонов с доступом из хедера.","Появились политика приватности, информация о cookies и управление согласием.","Обновлены фотографии и истории Siemens, Nokia 5700 и N95; добавлены Nokia 6800, 7280 и 6233. Улучшена навигация по годам в каталоге."],"en":["Added site-wide phone search accessible from the header.","Introduced a privacy policy, cookie information and consent controls.","Updated Siemens, Nokia 5700 and N95 photos and histories, and added Nokia 6800, 7280 and 6233. Improved catalog year navigation."]}},
{"date":"2026-10-30","phones":[],"changes":{"uk":["Посилено напрям «Телефони з характером»: тематичні ретро-добірки, редакційні історії та пояснення принципів проєкту.","Перекомпоновано фільтри й ущільнено каталог на десктопі та мобільному. Порівняння отримало швидкий вибір, скидання й копіювання посилання.","Додано особисте збереження телефонів, повноекранну галерею з підписами та нові записи Nokia й Siemens. Оновлено джерела та переклади."],"ru":["Усилено направление «Телефоны с характером»: тематические ретроподборки, редакционные истории и объяснение принципов проекта.","Перекомпонованы фильтры, каталог стал компактнее на десктопе и мобильном. В сравнении появились быстрый выбор, сброс и копирование ссылки.","Добавлены личное сохранение телефонов, полноэкранная галерея с подписями и новые записи Nokia и Siemens. Обновлены источники и переводы."],"en":["Strengthened the Phones with character direction with themed retro selections, editorial histories and clearer project principles.","Reorganised filters and made the desktop and mobile catalog more compact. Comparison gained quick picks, reset and link copying.","Added personal phone saving, a fullscreen gallery with credits and new Nokia and Siemens entries. Updated sources and translations."]}},
{"date":"2026-10-29","phones":[],"changes":{"uk":["Сформовано основу архіву: добірку кнопкових телефонів Nokia, Siemens, Samsung, Sony Ericsson та Motorola з журнальною подачею.","Додано порівняння телефонів, сторінки брендів, навігаційні крихти й заглушки для недоступних фото.","Підготовлено багатомовні SEO-дані, галереї фотографій і швидкий вибір для порівняння. Каталог поповнили Nokia N8, X7 та 5700 XpressMusic."],"ru":["Сформирована основа архива: подборка кнопочных телефонов Nokia, Siemens, Samsung, Sony Ericsson и Motorola с журнальной подачей.","Добавлены сравнение телефонов, страницы брендов, навигационные цепочки и заглушки для недоступных фотографий.","Подготовлены многоязычные SEO-данные, фотогалереи и быстрый выбор для сравнения. Каталог пополнили Nokia N8, X7 и 5700 XpressMusic."],"en":["Established the archive with an editorial selection of keypad phones from Nokia, Siemens, Samsung, Sony Ericsson and Motorola.","Introduced phone comparison, brand pages, breadcrumbs and image fallbacks.","Prepared multilingual SEO metadata, photo galleries and comparison quick picks. Added Nokia N8, X7 and 5700 XpressMusic."]}},
{"date":"2026-10-09","phones":[],"changes":{"uk":["Додано перші фотографії до сторінок Nokia 3210, Nokia 3310, Motorola RAZR V3, першого iPhone, HTC Dream і Samsung Galaxy Fold.","Біля фото з’явилися авторство та відомості про ліцензію — основа подальшої роботи з джерелами зображень."],"ru":["Добавлены первые фотографии на страницы Nokia 3210, Nokia 3310, Motorola RAZR V3, первого iPhone, HTC Dream и Samsung Galaxy Fold.","Рядом с фотографиями появились авторство и сведения о лицензии — основа дальнейшей работы с источниками изображений."],"en":["Added the first photographs to the pages for Nokia 3210, Nokia 3310, Motorola RAZR V3, the original iPhone, HTC Dream and Samsung Galaxy Fold.","Introduced photo credits and licence information, establishing the approach to image sourcing."]}},
{"date":"2026-10-08","phones":[],"changes":{"uk":["Початок «Мобільної Історії»: перші шість моделей — Nokia 3210, Nokia 3310, Motorola RAZR V3, iPhone, HTC Dream і Samsung Galaxy Fold.","Створено головну сторінку, каталог із фільтрами та сторінки телефонів. Інтерфейс підготовлено українською, російською й англійською.","З’явилися власний знак проєкту, світла й темна теми, сторінка «Про проєкт» і базові дані для поширення посилань."],"ru":["Начало «Мобильной Истории»: первые шесть моделей — Nokia 3210, Nokia 3310, Motorola RAZR V3, iPhone, HTC Dream и Samsung Galaxy Fold.","Созданы главная страница, каталог с фильтрами и страницы телефонов. Интерфейс подготовлен на украинском, русском и английском языках.","Появились собственный знак проекта, светлая и тёмная темы, страница «О проекте» и базовые данные для публикации ссылок."],"en":["Mobile History began with six models: Nokia 3210, Nokia 3310, Motorola RAZR V3, iPhone, HTC Dream and Samsung Galaxy Fold.","Created the homepage, a filterable catalog and phone pages, with interface support for Ukrainian, Russian and English.","Introduced the project’s original logo, light and dark themes, an About page and basic link-sharing metadata."]}}
] as const;

export const HOME_RECENT_COPY = {
 uk: { title:'Нещодавно в архіві', intro:'Нові поповнення — знайомі форми й нові приводи згадати.', link:'Усі оновлення', added:'Додано' },
 ru: { title:'Недавно в архиве', intro:'Новые пополнения — знакомые формы и новые поводы вспомнить.', link:'Все обновления', added:'Добавлено' },
 en: { title:'Recently in the archive', intro:'New additions, familiar shapes and more memories to revisit.', link:'All updates', added:'Added' },
} as const;
