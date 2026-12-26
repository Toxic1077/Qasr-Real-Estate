// ============================================================================
// QASR DEVELOPMENT — Turon Residence | Interactive Application Script
// ============================================================================

const EXCHANGE_RATE = 12800; // 1 USD = 12,800 UZS
let currentLang = 'uz';
let currentCurrency = 'UZS';
let currentLighting = 'sunset';

// ============================================================================
// 1. LOCALIZATION DICTIONARY (UZ DEFAULT / RU)
// ============================================================================
const i18n = {
  uz: {
    nav_3d: '3D-maket',
    nav_apartments: 'Kvartiralar va narxlar',
    nav_calculator: 'Kalkulyator',
    nav_developer: 'Quruvchi haqida',
    nav_sales: "Sotuv bo'limi",
    btn_callback: "Qo'ng'iroq buyurtma qilish",
    btn_callback_short: 'Aloqa',

    hero_badge: "Toshkent, Amir Temur shoh ko'chasi • Biznes-klass",
    mode_day: 'Kun',
    mode_sunset: 'Quyosh botishi',
    mode_night: 'Tun',
    hero_subtitle: 'TURON RESIDENCE BY QASR DEVELOPMENT',
    hero_title: 'Zamonaviy hayot tarzi — barchasi siz uchun',
    hero_desc: "3D-maketni aylantiring, quyosh botishi va tungi yoritishni sinab ko'ring hamda o'zingizga mos korpus va qavatni tanlang.",
    cta_prices: 'Narxlarni bilish',
    cta_tour: "3D-turni ko'rish",
    pin_deadline_label: 'Topshirish muddati',
    pin_minprice_label: 'Minimal narx',
    pin_show_apts: "Ushbu blokdagi kvartiralarni ko'rish",

    stat1_label: "Boshlang'ich narx",
    stat1_val: "10 500 000 so'm / m² dan",
    stat2_label: "Foizsiz muddatli to'lov",
    stat2_val: "0% bo'lib to'lash 36 oygacha",
    stat3_label: 'Foydalanishga topshirish',
    stat3_val: 'Topshirish: 2027-yil',

    cat_eyebrow: 'NECHPULDAN SOTILISHI',
    cat_title: 'Kvartiralar katalogi va narxlar',
    cat_subtitle: "O'zingizga mos xonalar soni, maydon va byudjetni tanlang — tizim mos keluvchi xonadonlarni bir zumda saralab beradi.",
    currency_label: 'Valyuta:',
    filter_rooms: 'Xonalar soni',
    filter_all: 'Barchasi',
    room_studio: 'Studiya',
    filter_block: 'Blok / Korpus',
    filter_area: 'Maydon (gacha)',
    filter_budget: 'Byudjet (gacha)',
    filter_floor: 'Qavat',
    filter_all_floors: '1 — 16 qavat (barchasi)',
    found_count_label: 'Topilgan xonadonlar:',
    btn_reset_filters: 'Filtrlarni tozalash',

    status_available: "Bo'sh",
    status_reserved: 'Band qilingan',
    apt_room_suffix: 'xonali',
    apt_floor_suffix: 'qavat',
    apt_block_prefix: 'Blok',
    apt_sqm_price_label: '1 m² narxi:',
    apt_monthly_label: "Bo'lib to'lash:",
    apt_per_month: '/ oy',
    btn_details: 'Plan haqida batafsil',
    btn_book_24: '24 soatga band qilish',
    btn_to_calc: 'Kalkulyatorda hisoblash',
    modal_rooms_dim: "Xonalar o'lchami",
    modal_price_sqm: '1 m² narxi:',
    modal_total_price: 'Umumiy narx:',
    no_apts_found: "Tanlangan parametrlar bo'yicha xonadonlar topilmadi. Filtrlarni o'zgartirib ko'ring.",

    calc_eyebrow: 'QULAY MOLIYAVIY YECHIM',
    calc_title: "Bo'lib to'lash va ipoteka kalkulyatori",
    calc_subtitle: "Boshlang'ich to'lov va muddatni tanlang — oylik to'lov miqdorini aniq hisoblab ko'ring.",
    calc_price_label: 'Kvartira narxi',
    calc_down_label: "Boshlang'ich to'lov",
    calc_term_label: "To'lov muddati",
    calc_term_min: '12 oy',
    calc_zero_note: '36 oygacha 0% ustama',
    calc_term_max: '48 oy',
    calc_monthly_label: "Oylik to'lov",
    calc_summary_down: "Boshlang'ich to'lov:",
    calc_summary_rem: 'Qoldiq summa:',
    calc_cta_tg: "Telegramda shaxsiy to'lov jadvalini olish",

    dev_eyebrow: 'KIM QURADI',
    dev_title: 'Ishonchli quruvchi va zamonaviy texnologiyalar',
    dev_stat1: 'yil bozorda',
    dev_stat2: 'topshirilgan majmua',
    dev_stat3: 'baxtli oilalar',
    dev_stat4: 'muddatga rioya',
    tech_title: 'Kim quradi va nimadan?',
    tech1_t: '9 ballik seysmik chidamlilik',
    tech1_d: 'M450 markali yuqori mustahkamlikdagi monolit-karkas konstruksiya va chuqur qoziqli poydevor.',
    tech2_t: 'Energiya tejovchi fasad',
    tech2_d: 'Ventilyatsiyali keramik granit fasad va bazalt issiqlik izolatsiyasi qishda issiq, yozda salqin saqlaydi.',
    tech3_t: 'Yuqori shovqin izolatsiyasi',
    tech3_d: "Ikki kamerali nemis panoramik oynalari va akustik qavatlararo qoplama mutlaq sokinlikni ta'minlaydi.",
    tech4_t: 'Tezyurar shovqinsiz liftlar',
    tech4_d: "Har bir pod'ezdda KONE / Otis yuk va yo'lovchi liftlari (yerosti avtoturargohgacha tushadi).",

    prog_title: 'Qurilish jarayoni',
    prog_sub: "2026-yil Dekabr holatiga ko'ra",
    prog_live: 'Jadval asosida',
    prog_s1: 'Kotlovan va poydevor ishlari',
    prog_s2: 'Monolit karkas (A, B, V bloklar)',
    prog_s3: "Fasad va oyna o'rnatish",
    prog_c1: 'Oktabr 2026',
    prog_c1_d: '12-qavat yakunlandi',
    prog_c2: 'Noyabr 2026',
    prog_c2_d: 'A blok tomi yopildi',
    prog_c3: 'Dekabr 2026',
    prog_c3_d: 'Fasad qoplamasi',

    docs_title: 'Hujjatlar va litsenziyalar',
    docs_sub: "Barcha ruxsatnomalar O'zbekiston Respublikasi qonunchiligiga muvofiq rasmiylashtirilgan.",
    doc1_t: 'Qurilishga rasmiy ruxsatnoma',
    doc2_t: 'Materiallar sifat sertifikati',
    doc3_t: 'Yer uchastkasi kadastr hujjati',

    infra_eyebrow: 'INFRATUZILMA',
    infra_title: 'Majmua afzalliklari va qulayliklar',
    bento1_t: 'Mashinasiz hovli va 24/7 videokuzatuv',
    bento1_d: "Bolalar va kattalar xavfsizligi uchun yopiq hudud, 120 dan ortiq HD kameralar, Face-ID kirish tizimi va qo'riqlash xizmati.",
    bento2_t: 'Yerosti parking + EV zaryadka',
    bento2_d: '2 qavatli issiq yerosti avtoturargoh va elektromobillar uchun tezkor quvvatlash stansiyalari.',
    bento3_t: "Xususiy bog'cha va maktab",
    bento3_d: "Majmua hududining o'zida xalqaro standartlardagi bolalar bog'chasi va zamonaviy maktab.",
    bento4_t: 'Fitnes-klub, sayr xiyobonlari va tijorat hududi',
    bento4_d: '1-qavatda premium qahvaxonalar, supermarket, dorixona, favvorali yashil xiyobon va rezidentlar uchun yopiq fitnes-markaz.',

    sales_eyebrow: 'KIM SOTADI',
    sales_title: "Rasmiy sotuv bo'limi — vositachilarsiz",
    sales_subtitle: "To'g'ridan-to'g'ri quruvchidan 0% komissiya bilan xarid qiling. Shaxsiy menejeringiz barcha bosqichlarda hamrohlik qiladi.",
    sales_hours: 'Har kuni: 09:00 — 20:00',
    ceo_badge: 'Boshliq • Hamma narsaga shaxsan javobgar',
    ceo_role: '«QASR DEVELOPMENT» Bosh direktori va Loyiha rahbari',
    ceo_quote: "«Qurilish sifati, materiallar ishonchliligi, xonadonlarni o'z vaqtida topshirish va har bir shartnoma shaffofligi uchun shaxsan o'zim javob beraman.»",
    ceo_cta: "Rahbarga to'g'ridan-to'g'ri yozish",
    mgr1_role: "Sotuv bo'limi boshlig'i",
    mgr1_resp: "Shartnomalar, maxsus chegirmalar, narxlar va sotuv bo'limining barcha jarayonlari uchun mas'ul.",
    mgr2_role: "Ipoteka va bo'lib to'lash eksperti",
    mgr2_resp: "0% muddatli to'lov, bank ipotekasi, shaxsiy to'lov jadvali va hujjatlarni rasmiylashtirish bo'yicha mas'ul.",
    mgr3_role: 'Sotuvchi va VIP-menejer',
    mgr3_resp: "Xonadon tanlash, 24 soatlik bron, jonli 3D-maket taqdimoti va qurilish maydoniga ekskursiya uchun mas'ul.",

    map_title: 'Joylashuv xaritasi',
    map_address: "Toshkent sh., Yunusobod tumani, Amir Temur shoh ko'chasi, 108-uy",
    map_office: 'Sotuv ofisi',
    map_complex: 'Turar-joy majmuasi',
    map_toast_office: "Sotuv ofisi: Amir Temur shoh ko'chasi, 108 (09:00–20:00)",
    map_toast_complex: "Turon Residence qurilish maydoni: Bodomzor metrosidan 4 daqiqa",

    exc_title: "Sotuv ofisiga keling — qahva bilan mehmon qilamiz va 3D-maketni jonli ko'rsatamiz",
    exc_sub: 'Ekskursiyaga yoziling va maxsus chegirma sertifikatiga ega bo‘ling.',
    form_name: 'Ismingiz',
    form_phone: 'Telefon raqam',
    form_time: 'Qulay vaqt',
    exc_submit: 'Ekskursiyaga yozilish',
    form_send: 'Yuborish',

    footer_req: "MChJ «QASR DEVELOPMENT» • STIR (INN): 309482715 • Yuridik manzil: Toshkent sh., Yunusobod tumani, Amir Temur shoh ko'chasi, 108-uy.",
    footer_nav: "Bo'limlar",
    footer_contacts: 'Aloqa',
    footer_disclaimer: "Saytdagi narxlar, 3D-vizualizatsiyalar va rejalashtirishlar ma'lumot xarakteriga ega bo'lib, ommaviy oferta hisoblanmaydi.",
    toast_success: "So'rovingiz qabul qilindi! Menejerimiz tez orada bog'lanadi."
  },
  ru: {
    nav_3d: '3D-макет',
    nav_apartments: 'Квартиры и цены',
    nav_calculator: 'Калькулятор',
    nav_developer: 'О застройщике',
    nav_sales: 'Отдел продаж',
    btn_callback: 'Заказать звонок',
    btn_callback_short: 'Звонок',

    hero_badge: 'Ташкент, пр-т Амира Темура • Бизнес-класс',
    mode_day: 'День',
    mode_sunset: 'Закат',
    mode_night: 'Ночь',
    hero_subtitle: 'TURON RESIDENCE BY QASR DEVELOPMENT',
    hero_title: 'Современный образ жизни — всё для вас',
    hero_desc: 'Вращайте 3D-макет на 360°, переключайте освещение «День / Закат / Ночь» и выбирайте подходящий корпус и этаж.',
    cta_prices: 'Узнать цены',
    cta_tour: 'Смотреть 3D-тур',
    pin_deadline_label: 'Срок сдачи',
    pin_minprice_label: 'Минимальная цена',
    pin_show_apts: 'Показать квартиры в этом блоке',

    stat1_label: 'Стартовая стоимость',
    stat1_val: 'От 10 500 000 сум / м²',
    stat2_label: 'Беспроцентная рассрочка',
    stat2_val: 'Рассрочка 0% до 36 месяцев',
    stat3_label: 'Ввод в эксплуатацию',
    stat3_val: 'Сдача: 2027 год',

    cat_eyebrow: 'СКОЛЬКО СТОИТ',
    cat_title: 'Каталог квартир и цены',
    cat_subtitle: 'Выберите количество комнат, площадь и бюджет — система мгновенно подберёт подходящие варианты.',
    currency_label: 'Валюта:',
    filter_rooms: 'Количество комнат',
    filter_all: 'Все',
    room_studio: 'Студия',
    filter_block: 'Блок / Корпус',
    filter_area: 'Площадь (до)',
    filter_budget: 'Бюджет (до)',
    filter_floor: 'Этаж',
    filter_all_floors: '1 — 16 этаж (все)',
    found_count_label: 'Найдено квартир:',
    btn_reset_filters: 'Сбросить фильтры',

    status_available: 'Свободна',
    status_reserved: 'Забронирована',
    apt_room_suffix: 'комн.',
    apt_floor_suffix: 'этаж',
    apt_block_prefix: 'Блок',
    apt_sqm_price_label: 'Цена за 1 м²:',
    apt_monthly_label: 'В рассрочку:',
    apt_per_month: '/ мес',
    btn_details: 'Подробнее о планировке',
    btn_book_24: 'Забронировать на 24 часа',
    btn_to_calc: 'Рассчитать в калькуляторе',
    modal_rooms_dim: 'Размеры комнат',
    modal_price_sqm: 'Цена за 1 м²:',
    modal_total_price: 'Общая стоимость:',
    no_apts_found: 'По выбранным параметрам квартиры не найдены. Попробуйте изменить фильтры.',

    calc_eyebrow: 'УДОБНЫЕ УСЛОВИЯ',
    calc_title: 'Калькулятор рассрочки и ипотеки',
    calc_subtitle: 'Настройте первоначальный взнос и срок — получите точный расчёт ежемесячного платежа.',
    calc_price_label: 'Стоимость квартиры',
    calc_down_label: 'Первоначальный взнос',
    calc_term_label: 'Срок рассрочки',
    calc_term_min: '12 мес',
    calc_zero_note: 'До 36 мес под 0%',
    calc_term_max: '48 мес',
    calc_monthly_label: 'Ежемесячный платёж',
    calc_summary_down: 'Первоначальный взнос:',
    calc_summary_rem: 'Остаток к оплате:',
    calc_cta_tg: 'Получить персональный график платежей в Telegram',

    dev_eyebrow: 'КТО СТРОИТ',
    dev_title: 'Надёжный застройщик и передовые технологии',
    dev_stat1: 'лет на рынке',
    dev_stat2: 'сданных жилых комплексов',
    dev_stat3: 'счастливых семей',
    dev_stat4: 'соблюдение сроков',
    tech_title: 'Кто строит и из чего?',
    tech1_t: 'Сейсмостойкость 9 баллов',
    tech1_d: 'Монолитно-каркасная конструкция из бетона марки М450 и свайный фундамент глубокого заложения.',
    tech2_t: 'Энергоэффективные фасады',
    tech2_d: 'Вентилируемый фасад из керамогранита с базальтовым утеплителем сохраняет комфорт в любой сезон.',
    tech3_t: 'Премиальная шумоизоляция',
    tech3_d: 'Двухкамерные немецкие панорамные окна и акустическая межэтажная изоляция для абсолютной тишины.',
    tech4_t: 'Скоростные бесшумные лифты',
    tech4_d: 'Грузовые и пассажирские лифты KONE / Otis в каждом подъезде со спуском в подземный паркинг.',

    prog_title: 'Ход строительства',
    prog_sub: 'По состоянию на Декабрь 2026',
    prog_live: 'По графику',
    prog_s1: 'Котлован и фундаментные работы',
    prog_s2: 'Монолитный каркас (Блоки А, Б, В)',
    prog_s3: 'Фасад и остекление',
    prog_c1: 'Октябрь 2026',
    prog_c1_d: 'Завершён 12-й этаж',
    prog_c2: 'Ноябрь 2026',
    prog_c2_d: 'Перекрыта кровля Блока А',
    prog_c3: 'Декабрь 2026',
    prog_c3_d: 'Облицовка фасада',

    docs_title: 'Документы и лицензии',
    docs_sub: 'Вся разрешительная документация оформлена в строгом соответствии с законодательством РУз.',
    doc1_t: 'Официальное разрешение на строительство',
    doc2_t: 'Сертификаты качества материалов',
    doc3_t: 'Кадастровый документ участка',

    infra_eyebrow: 'ИНФРАСТРУКТУРА',
    infra_title: 'Преимущества жилого комплекса',
    bento1_t: 'Двор без машин и 24/7 видеонаблюдение',
    bento1_d: 'Закрытая охраняемая территория для безопасности детей и взрослых, более 120 HD-камер и система доступа Face-ID.',
    bento2_t: 'Подземный паркинг + зарядки для EV',
    bento2_d: 'Двухуровневый отапливаемый подземный паркинг со станциями быстрой зарядки для электромобилей.',
    bento3_t: 'Частный детский сад и школа',
    bento3_d: 'На территории комплекса расположены современный детский сад и школа по международным стандартам.',
    bento4_t: 'Фитнес-клуб, аллеи и коммерция',
    bento4_d: 'Кофейни, супермаркет и аптека на 1-м этаже, прогулочные аллеи с фонтанами и закрытый фитнес-клуб для резидентов.',

    sales_eyebrow: 'КТО ПРОДАЁТ',
    sales_title: 'Официальный отдел продаж — без посредников',
    sales_subtitle: 'Покупайте напрямую у застройщика с комиссией 0%. Персональный менеджер сопроводит вас на каждом этапе.',
    sales_hours: 'Ежедневно: 09:00 — 20:00',
    ceo_badge: 'Руководитель • Личная ответственность за всё',
    ceo_role: 'Генеральный директор «QASR DEVELOPMENT» и руководитель проекта',
    ceo_quote: '«Я лично отвечаю за качество строительства, надёжность материалов, своевременную сдачу квартир и полную прозрачность каждого договора.»',
    ceo_cta: 'Написать руководителю напрямую',
    mgr1_role: 'Руководитель отдела продаж',
    mgr1_resp: 'Отвечает за договоры, персональные скидки, ценообразование и все процессы отдела продаж.',
    mgr2_role: 'Эксперт по ипотеке и рассрочке',
    mgr2_resp: 'Отвечает за рассрочку 0%, банковскую ипотеку, персональный график платежей и оформление документов.',
    mgr3_role: 'Продавец и VIP-менеджер',
    mgr3_resp: 'Отвечает за подбор квартир, бронь на 24 часа, презентацию 3D-макета и экскурсии на объект.',

    map_title: 'Карта расположения',
    map_address: 'г. Ташкент, Юнусабадский район, пр-т Амира Темура, 108',
    map_office: 'Офис продаж',
    map_complex: 'Жилой комплекс',
    map_toast_office: 'Офис продаж: пр-т Амира Темура, 108 (09:00–20:00)',
    map_toast_complex: 'Стройплощадка Turon Residence: 4 минуты от метро Бодомзор',

    exc_title: 'Приезжайте в офис продаж — угостим кофе и покажем 3D-макет вживую',
    exc_sub: 'Запишитесь на экскурсию и получите персональный сертификат на скидку.',
    form_name: 'Ваше имя',
    form_phone: 'Номер телефона',
    form_time: 'Удобное время',
    exc_submit: 'Записаться на экскурсию',
    form_send: 'Отправить',

    footer_req: 'ООО «QASR DEVELOPMENT» • ИНН: 309482715 • Юридический адрес: г. Ташкент, Юнусабадский р-н, пр-т Амира Темура, 108.',
    footer_nav: 'Разделы',
    footer_contacts: 'Контакты',
    footer_disclaimer: 'Указанные на сайте цены, 3D-визуализации и планировки носят информационный характер и не являются публичной офертой.',
    toast_success: 'Ваша заявка принята! Наш менеджер свяжется с вами в ближайшее время.'
  },
  en: {
    nav_3d: '3D Model',
    nav_apartments: 'Apartments & Prices',
    nav_calculator: 'Calculator',
    nav_developer: 'About Developer',
    nav_sales: 'Sales Office',
    btn_callback: 'Request a Call',
    btn_callback_short: 'Call',

    hero_badge: 'Tashkent, Amir Temur Avenue • Business Class',
    mode_day: 'Day',
    mode_sunset: 'Sunset',
    mode_night: 'Night',
    hero_subtitle: 'TURON RESIDENCE BY QASR DEVELOPMENT',
    hero_title: 'Modern lifestyle — everything for you',
    hero_desc: 'Rotate the 3D model 360°, switch Day / Sunset / Night lighting, and choose your ideal tower and floor.',
    cta_prices: 'View Prices',
    cta_tour: 'Watch 3D Tour',
    pin_deadline_label: 'Completion',
    pin_minprice_label: 'Starting price',
    pin_show_apts: 'Show apartments in this block',

    stat1_label: 'Starting Price',
    stat1_val: 'From 10,500,000 UZS / m²',
    stat2_label: '0% Installment Plan',
    stat2_val: '0% Installment up to 36 months',
    stat3_label: 'Handover Date',
    stat3_val: 'Completion: 2027',

    cat_eyebrow: 'PRICING & AVAILABILITY',
    cat_title: 'Apartments Catalog & Prices',
    cat_subtitle: 'Select the number of rooms, area, and budget — the system instantly filters matching residences.',
    currency_label: 'Currency:',
    filter_rooms: 'Rooms',
    filter_all: 'All',
    room_studio: 'Studio',
    filter_block: 'Block / Tower',
    filter_area: 'Area (up to)',
    filter_budget: 'Budget (up to)',
    filter_floor: 'Floor',
    filter_all_floors: 'Floors 1 — 16 (all)',
    found_count_label: 'Apartments found:',
    btn_reset_filters: 'Reset filters',

    status_available: 'Available',
    status_reserved: 'Reserved',
    apt_room_suffix: 'rooms',
    apt_floor_suffix: 'floor',
    apt_block_prefix: 'Block',
    apt_sqm_price_label: 'Price per m²:',
    apt_monthly_label: 'Installment:',
    apt_per_month: '/ mo',
    btn_details: 'Floor Plan Details',
    btn_book_24: 'Reserve for 24 Hours',
    btn_to_calc: 'Calculate Installment',
    modal_rooms_dim: 'Room Dimensions',
    modal_price_sqm: 'Price per 1 m²:',
    modal_total_price: 'Total Price:',
    no_apts_found: 'No apartments match your selected filters. Try adjusting the criteria.',

    calc_eyebrow: 'FLEXIBLE FINANCING',
    calc_title: 'Installment & Mortgage Calculator',
    calc_subtitle: 'Adjust down payment and term to calculate your exact monthly payment.',
    calc_price_label: 'Apartment Price',
    calc_down_label: 'Down Payment',
    calc_term_label: 'Installment Term',
    calc_term_min: '12 mo',
    calc_zero_note: '0% markup up to 36 mo',
    calc_term_max: '48 mo',
    calc_monthly_label: 'Monthly Payment',
    calc_summary_down: 'Down payment:',
    calc_summary_rem: 'Remaining balance:',
    calc_cta_tg: 'Get Personal Payment Schedule in Telegram',

    dev_eyebrow: 'WHO BUILDS IT',
    dev_title: 'Trusted Developer & Modern Engineering',
    dev_stat1: 'years on market',
    dev_stat2: 'completed complexes',
    dev_stat3: 'happy families',
    dev_stat4: 'on-time delivery',
    tech_title: 'Construction Standards & Materials',
    tech1_t: '9-Point Seismic Resistance',
    tech1_d: 'High-strength M450 monolithic reinforced-concrete frame and deep pile foundation.',
    tech2_t: 'Energy-Efficient Facades',
    tech2_d: 'Ventilated porcelain stoneware facade with basalt thermal insulation for year-round comfort.',
    tech3_t: 'Superior Acoustic Insulation',
    tech3_d: 'Double-glazed German panoramic windows and inter-floor acoustic insulation for total quiet.',
    tech4_t: 'High-Speed Silent Elevators',
    tech4_d: 'KONE / Otis passenger and freight elevators in every lobby with direct underground parking access.',

    prog_title: 'Construction Progress',
    prog_sub: 'As of December 2026',
    prog_live: 'On Schedule',
    prog_s1: 'Excavation & Foundation',
    prog_s2: 'Monolithic Frame (Blocks A, B, V)',
    prog_s3: 'Facade & Glazing',
    prog_c1: 'October 2026',
    prog_c1_d: '12th floor completed',
    prog_c2: 'November 2026',
    prog_c2_d: 'Block A roof topped out',
    prog_c3: 'December 2026',
    prog_c3_d: 'Facade cladding',

    docs_title: 'Documents & Licenses',
    docs_sub: 'All permits are officially registered in full compliance with the laws of Uzbekistan.',
    doc1_t: 'Official Construction Permit',
    doc2_t: 'Material Quality Certificates',
    doc3_t: 'Land Plot Cadastral Document',

    infra_eyebrow: 'INFRASTRUCTURE',
    infra_title: 'Complex Advantages & Amenities',
    bento1_t: 'Car-Free Courtyard & 24/7 CCTV',
    bento1_d: 'Gated secure territory for children and adults, 120+ HD cameras, Face-ID access control, and round-the-clock security.',
    bento2_t: 'Underground Parking + EV Chargers',
    bento2_d: 'Two-level heated underground parking equipped with fast charging stations for electric vehicles.',
    bento3_t: 'Private Kindergarten & School',
    bento3_d: 'A modern kindergarten and international-standard school located directly within the complex.',
    bento4_t: 'Fitness Club, Alleys & Retail',
    bento4_d: 'Ground-floor cafes, supermarket, pharmacy, landscaped walking alleys with fountains, and a residents-only fitness club.',

    sales_eyebrow: 'WHO SELLS IT',
    sales_title: 'Official Sales Office — Direct from Developer',
    sales_subtitle: 'Buy directly from the developer with 0% commission. Your personal manager guides you at every step.',
    sales_hours: 'Daily: 09:00 — 20:00',
    ceo_badge: 'Director • Personally Responsible for Everything',
    ceo_role: 'CEO of «QASR DEVELOPMENT» & Project Director',
    ceo_quote: '«I personally guarantee construction quality, material reliability, on-time apartment handover, and complete transparency of every contract.»',
    ceo_cta: 'Message the Director Directly',
    mgr1_role: 'Head of Sales Department',
    mgr1_resp: 'Responsible for contracts, special discounts, pricing, and all sales department operations.',
    mgr2_role: 'Mortgage & Installment Expert',
    mgr2_resp: 'Responsible for 0% installment plans, bank mortgages, personal payment schedules, and documentation.',
    mgr3_role: 'Sales & VIP Manager',
    mgr3_resp: 'Responsible for apartment selection, 24-hour reservations, live 3D model tours, and site visits.',

    map_title: 'Location Map',
    map_address: 'Tashkent, Yunusabad district, Amir Temur Avenue, 108',
    map_office: 'Sales Office',
    map_complex: 'Residential Complex',
    map_toast_office: 'Sales Office: Amir Temur Avenue, 108 (09:00–20:00)',
    map_toast_complex: 'Turon Residence Site: 4 min walk from Bodomzor Metro',

    exc_title: 'Visit our Sales Office — enjoy fresh coffee and see the live 3D model',
    exc_sub: 'Book a private tour and receive an exclusive discount certificate.',
    form_name: 'Your Name',
    form_phone: 'Phone Number',
    form_time: 'Preferred Time',
    exc_submit: 'Book a Tour',
    form_send: 'Submit',

    footer_req: 'LLC «QASR DEVELOPMENT» • TIN: 309482715 • Legal address: Tashkent, Yunusabad district, Amir Temur Avenue, 108.',
    footer_nav: 'Navigation',
    footer_contacts: 'Contacts',
    footer_disclaimer: 'Prices, 3D visualizations, and floor plans on this website are for informational purposes only and do not constitute a public offer.',
    toast_success: 'Your request has been received! Our manager will contact you shortly.'
  }
};

// ============================================================================
// 2. APARTMENTS DATASET (8 READY CARDS)
// ============================================================================
const apartmentsData = [
  {
    id: 101,
    block: 'A',
    rooms: 0, // Studio
    area: 34.5,
    floor: 5,
    priceSqmUZS: 10500000,
    status: 'available',
    viewUz: 'Yashil hovli va favvora',
    viewRu: 'Зелёный двор и фонтан',
    viewEn: 'Green courtyard & fountain',
    breakdown: [
      { uz: 'Mehmonxona-studiya', ru: 'Гостиная-студия', en: 'Studio Living', sqm: 21.2 },
      { uz: 'Hammom', ru: 'Санузел', en: 'Bathroom', sqm: 4.5 },
      { uz: 'Kirish hududi', ru: 'Прихожая', en: 'Hallway', sqm: 4.8 },
      { uz: 'Lodjiya', ru: 'Лоджия', en: 'Loggia', sqm: 4.0 }
    ]
  },
  {
    id: 102,
    block: 'B',
    rooms: 1,
    area: 44.8,
    floor: 7,
    priceSqmUZS: 11200000,
    status: 'available',
    viewUz: 'Amir Temur shoh ko‘chasi',
    viewRu: 'Проспект Амира Темура',
    viewEn: 'Amir Temur Avenue',
    breakdown: [
      { uz: 'Yotoqxona', ru: 'Спальня', en: 'Bedroom', sqm: 16.4 },
      { uz: 'Oshxona', ru: 'Кухня', en: 'Kitchen', sqm: 12.8 },
      { uz: 'Hammom', ru: 'Санузел', en: 'Bathroom', sqm: 4.8 },
      { uz: 'Dahliz', ru: 'Коридор', en: 'Corridor', sqm: 6.2 },
      { uz: 'Balkon', ru: 'Балкон', en: 'Balcony', sqm: 4.6 }
    ]
  },
  {
    id: 103,
    block: 'A',
    rooms: 2,
    area: 68.4,
    floor: 9,
    priceSqmUZS: 11800000,
    status: 'available',
    viewUz: 'Panoramali shahar manzarasi',
    viewRu: 'Панорамный вид на город',
    viewEn: 'Panoramic city view',
    breakdown: [
      { uz: 'Mehmonxona', ru: 'Гостиная', en: 'Living Room', sqm: 22.0 },
      { uz: 'Yotoqxona', ru: 'Спальня', en: 'Bedroom', sqm: 16.5 },
      { uz: 'Oshxona', ru: 'Кухня', en: 'Kitchen', sqm: 13.4 },
      { uz: 'Hammom', ru: 'Санузел', en: 'Bathroom', sqm: 5.5 },
      { uz: 'Dahliz', ru: 'Прихожая', en: 'Hallway', sqm: 6.5 },
      { uz: 'Balkon', ru: 'Балкон', en: 'Balcony', sqm: 4.5 }
    ]
  },
  {
    id: 104,
    block: 'V',
    rooms: 2,
    area: 72.0,
    floor: 4,
    priceSqmUZS: 11000000,
    status: 'reserved',
    viewUz: 'Hovli va bolalar maydonchasi',
    viewRu: 'Двор и детская площадка',
    viewEn: 'Courtyard & playground',
    breakdown: [
      { uz: 'Mehmonxona', ru: 'Гостиная', en: 'Living Room', sqm: 23.5 },
      { uz: 'Yotoqxona', ru: 'Спальня', en: 'Bedroom', sqm: 17.2 },
      { uz: 'Oshxona', ru: 'Кухня', en: 'Kitchen', sqm: 14.0 },
      { uz: 'Hammom', ru: 'Санузел', en: 'Bathroom', sqm: 5.8 },
      { uz: 'Dahliz', ru: 'Прихожая', en: 'Hallway', sqm: 7.0 },
      { uz: 'Lodjiya', ru: 'Лоджия', en: 'Loggia', sqm: 4.5 }
    ]
  },
  {
    id: 105,
    block: 'A',
    rooms: 3,
    area: 96.5,
    floor: 12,
    priceSqmUZS: 12500000,
    status: 'available',
    viewUz: 'Tog‘lar va shahar panoramasi',
    viewRu: 'Вид на горы и панораму города',
    viewEn: 'Mountain & city skyline',
    breakdown: [
      { uz: 'Mehmonxona', ru: 'Гостиная', en: 'Living Room', sqm: 26.5 },
      { uz: 'Master-yotoqxona', ru: 'Мастер-спальня', en: 'Master Bedroom', sqm: 19.0 },
      { uz: 'Bolalar xonasi', ru: 'Детская', en: 'Kids Room', sqm: 15.2 },
      { uz: 'Oshxona', ru: 'Кухня', en: 'Kitchen', sqm: 15.8 },
      { uz: '2 ta hammom', ru: '2 санузла', en: '2 Bathrooms', sqm: 8.5 },
      { uz: 'Dahliz va terras', ru: 'Прихожая и терраса', en: 'Hall & Terrace', sqm: 11.5 }
    ]
  },
  {
    id: 106,
    block: 'B',
    rooms: 3,
    area: 104.2,
    floor: 14,
    priceSqmUZS: 12900000,
    status: 'available',
    viewUz: 'Yashil xiyobon va favvora',
    viewRu: 'Зелёная аллея и фонтан',
    viewEn: 'Green alley & fountain',
    breakdown: [
      { uz: 'Mehmonxona', ru: 'Гостиная', en: 'Living Room', sqm: 28.0 },
      { uz: 'Master-yotoqxona', ru: 'Мастер-спальня', en: 'Master Bedroom', sqm: 20.4 },
      { uz: 'Bolalar xonasi', ru: 'Детская', en: 'Kids Room', sqm: 16.0 },
      { uz: 'Oshxona-oshxona', ru: 'Кухня-столовая', en: 'Kitchen-Dining', sqm: 17.5 },
      { uz: '2 ta hammom', ru: '2 санузла', en: '2 Bathrooms', sqm: 9.3 },
      { uz: 'Dahliz va lodjiya', ru: 'Прихожая и лоджия', en: 'Hall & Loggia', sqm: 13.0 }
    ]
  },
  {
    id: 107,
    block: 'A',
    rooms: 4,
    area: 138.0,
    floor: 16,
    priceSqmUZS: 13800000,
    status: 'available',
    viewUz: '360° Penthaus panoramasi',
    viewRu: 'Панорама 360° (Пентхаус)',
    viewEn: '360° Penthouse Panorama',
    breakdown: [
      { uz: 'Katta mehmonxona', ru: 'Большая гостиная', en: 'Grand Living Room', sqm: 36.0 },
      { uz: 'Master-yotoqxona', ru: 'Мастер-спальня', en: 'Master Bedroom', sqm: 22.5 },
      { uz: '2 ta yotoqxona', ru: '2 спальни', en: '2 Bedrooms', sqm: 31.0 },
      { uz: 'Oshxona-studiya', ru: 'Кухня-столовая', en: 'Kitchen-Dining', sqm: 20.0 },
      { uz: '3 ta hammom', ru: '3 санузла', en: '3 Bathrooms', sqm: 13.5 },
      { uz: 'Terrasa', ru: 'Терраса', en: 'Terrace', sqm: 15.0 }
    ]
  },
  {
    id: 108,
    block: 'V',
    rooms: 1,
    area: 41.2,
    floor: 3,
    priceSqmUZS: 10600000,
    status: 'reserved',
    viewUz: 'Hovli bog‘i',
    viewRu: 'Внутренний сад',
    viewEn: 'Inner Garden',
    breakdown: [
      { uz: 'Yotoqxona', ru: 'Спальня', en: 'Bedroom', sqm: 15.0 },
      { uz: 'Oshxona', ru: 'Кухня', en: 'Kitchen', sqm: 12.2 },
      { uz: 'Hammom', ru: 'Санузел', en: 'Bathroom', sqm: 4.5 },
      { uz: 'Dahliz', ru: 'Прихожая', en: 'Hallway', sqm: 5.5 },
      { uz: 'Balkon', ru: 'Балкон', en: 'Balcony', sqm: 4.0 }
    ]
  }
];

// ============================================================================
// 3. FORMATTING & CURRENCY HELPERS
// ============================================================================
function formatNumberSpaces(num) {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function formatMoney(uzsAmount, short = false) {
  if (currentCurrency === 'USD') {
    const usd = uzsAmount / EXCHANGE_RATE;
    return `$${formatNumberSpaces(usd)}`;
  }
  const unit = currentLang === 'uz' ? "so'm" : (currentLang === 'ru' ? 'сум' : 'UZS');
  if (short) {
    if (uzsAmount >= 1_000_000_000) {
      const mlrd = (uzsAmount / 1_000_000_000).toFixed(2).replace(/\.00$/, '');
      const lbl = currentLang === 'uz' ? 'mlrd' : (currentLang === 'ru' ? 'млрд' : 'B');
      return `${mlrd} ${lbl}`;
    }
    const mln = (uzsAmount / 1_000_000).toFixed(1).replace(/\.0$/, '');
    const lbl = currentLang === 'uz' ? 'mln' : (currentLang === 'ru' ? 'млн' : 'M');
    return `${mln} ${lbl}`;
  }
  return `${formatNumberSpaces(uzsAmount)} ${unit}`;
}

function setCurrency(curr) {
  currentCurrency = curr;
  const uzsBtn = document.getElementById('curr-uzs');
  const usdBtn = document.getElementById('curr-usd');
  if (curr === 'UZS') {
    uzsBtn.className = 'px-3.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B0E14] transition-all';
    usdBtn.className = 'px-3.5 py-1.5 rounded-lg text-[#A0AAB8] hover:text-white transition-all';
  } else {
    usdBtn.className = 'px-3.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B0E14] transition-all';
    uzsBtn.className = 'px-3.5 py-1.5 rounded-lg text-[#A0AAB8] hover:text-white transition-all';
  }
  updateBudgetSliderLabels();
  renderApartments();
  updateCalculator();
  updatePinInfoIfOpen();
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  ['uz', 'ru', 'en'].forEach((code) => {
    const btn = document.getElementById(`lang-${code}`);
    if (!btn) return;
    btn.className = code === lang
      ? 'px-2 sm:px-2.5 py-1 rounded-full transition-all bg-[#D4AF37] text-[#0B0E14]'
      : 'px-2 sm:px-2.5 py-1 rounded-full transition-all text-[#A0AAB8] hover:text-white';
  });

  const dict = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  updateBudgetSliderLabels();
  renderApartments();
  updateCalculator();
  updatePinLabels();
  updatePinInfoIfOpen();
}

// ============================================================================
// 4. TOP-DOWN ARCHITECTURAL FLOOR PLAN SVG GENERATOR
// ============================================================================
function generateFloorPlanSVG(apt) {
  const isStudio = apt.rooms === 0;
  const isLarge = apt.rooms >= 3;
  return `
    <svg viewBox="0 0 260 180" class="w-full h-44 select-none">
      <!-- Outer Architectural Walls -->
      <rect x="20" y="16" width="220" height="142" rx="4" fill="#121721" stroke="#D4AF37" stroke-width="2.5"/>
      <!-- Balcony -->
      <rect x="150" y="142" width="76" height="24" fill="#0B0E14" stroke="#C9A86A" stroke-width="1.5" stroke-dasharray="4 2"/>
      <line x1="158" y1="154" x2="218" y2="154" stroke="rgba(212,175,55,0.35)" stroke-width="1"/>
      
      <!-- Interior Partition Walls -->
      <line x1="100" y1="16" x2="100" y2="102" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
      <line x1="20" y1="102" x2="100" y2="102" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
      ${!isStudio ? `<line x1="165" y1="16" x2="165" y2="95" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>` : ''}
      ${isLarge ? `<line x1="100" y1="62" x2="165" y2="62" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>` : ''}

      <!-- Bathroom Fixtures -->
      <rect x="26" y="22" width="32" height="16" rx="4" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
      <circle cx="80" cy="30" r="7" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
      <rect x="28" y="68" width="20" height="24" rx="2" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>

      <!-- Kitchen Counter & Dining -->
      <rect x="26" y="108" width="66" height="14" rx="2" fill="rgba(212,175,55,0.18)" stroke="#C9A86A" stroke-width="1"/>
      <circle cx="52" cy="138" r="10" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>

      <!-- Living Room Sofa & Table -->
      <rect x="112" y="106" width="52" height="18" rx="3" fill="rgba(212,175,55,0.2)" stroke="#D4AF37" stroke-width="1"/>
      <rect x="124" y="130" width="28" height="12" rx="2" fill="rgba(255,255,255,0.1)"/>

      <!-- Bedroom Bed -->
      ${!isStudio ? `
        <rect x="180" y="26" width="44" height="36" rx="3" fill="rgba(212,175,55,0.18)" stroke="#D4AF37" stroke-width="1.2"/>
        <rect x="185" y="29" width="14" height="9" rx="2" fill="rgba(255,255,255,0.2)"/>
        <rect x="205" y="29" width="14" height="9" rx="2" fill="rgba(255,255,255,0.2)"/>
      ` : `
        <rect x="122" y="28" width="46" height="32" rx="3" fill="rgba(212,175,55,0.18)" stroke="#D4AF37" stroke-width="1.2"/>
      `}

      <!-- Room Area Label -->
      <text x="200" y="122" text-anchor="middle" fill="#D4AF37" font-size="11" font-weight="700">${apt.area} m²</text>
    </svg>
  `;
}

// ============================================================================
// 5. APARTMENT CATALOG FILTERING & RENDERING
// ============================================================================
let filterState = {
  room: 'all',
  block: 'all',
  maxArea: 145,
  maxBudgetMln: 2500, // in millions UZS
  floorRange: 'all'
};

function updateBudgetSliderLabels() {
  const slider = document.getElementById('filter-budget');
  const valMln = Number(slider.value);
  const valUZS = valMln * 1_000_000;
  document.getElementById('budget-val-display').textContent = formatMoney(valUZS, true);
  document.getElementById('budget-min-label').textContent = formatMoney(400_000_000, true);
  document.getElementById('budget-max-label').textContent = formatMoney(2_500_000_000, true);
}

function renderApartments() {
  const grid = document.getElementById('apartments-grid');
  const dict = i18n[currentLang];

  const filtered = apartmentsData.filter((apt) => {
    const totalUZS = apt.area * apt.priceSqmUZS;
    const totalMln = totalUZS / 1_000_000;

    if (filterState.room !== 'all') {
      const r = Number(filterState.room);
      if (r === 4 ? apt.rooms < 4 : apt.rooms !== r) return false;
    }
    if (filterState.block !== 'all' && apt.block !== filterState.block) return false;
    if (apt.area > filterState.maxArea) return false;
    if (totalMln > filterState.maxBudgetMln) return false;
    if (filterState.floorRange !== 'all') {
      const [minF, maxF] = filterState.floorRange.split('-').map(Number);
      if (apt.floor < minF || apt.floor > maxF) return false;
    }
    return true;
  });

  document.getElementById('apartments-count').textContent = filtered.length;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full glass-card rounded-3xl p-10 text-center text-[#A0AAB8]">
        <p class="text-sm">${dict.no_apts_found}</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((apt) => {
    const totalUZS = apt.area * apt.priceSqmUZS;
    const monthlyUZS = (totalUZS * 0.7) / 36; // 30% down, 36 mo 0%
    const isAvail = apt.status === 'available';
    const roomTitle = apt.rooms === 0 ? dict.room_studio : `${apt.rooms} ${dict.apt_room_suffix}`;
    const viewText = currentLang === 'uz' ? apt.viewUz : (currentLang === 'ru' ? apt.viewRu : apt.viewEn);

    return `
      <article class="glass-card rounded-3xl p-5 flex flex-col justify-between hover-lift">
        <div>
          <!-- Top Badges -->
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
              ${dict.apt_block_prefix} ${apt.block} • ${apt.floor}-${dict.apt_floor_suffix}
            </span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${isAvail ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-white/10 text-[#A0AAB8]'}">
              ${isAvail ? dict.status_available : dict.status_reserved}
            </span>
          </div>

          <!-- Title & Area -->
          <div class="flex items-baseline justify-between mb-3">
            <h3 class="font-display font-bold text-lg text-white">${roomTitle}</h3>
            <span class="text-base font-extrabold text-white tabular-nums">${apt.area} m²</span>
          </div>

          <!-- Top-down Floor Plan SVG -->
          <div class="bg-[#0B0E14]/90 border border-white/10 rounded-2xl p-2 mb-4 cursor-pointer" onclick="openAptModal(${apt.id})">
            ${generateFloorPlanSVG(apt)}
          </div>

          <!-- View & Prices -->
          <div class="text-xs text-[#A0AAB8] mb-3 flex items-center gap-1.5">
            <i data-lucide="eye" class="w-3.5 h-3.5 text-[#D4AF37] shrink-0"></i>
            <span class="truncate">${viewText}</span>
          </div>

          <div class="space-y-1.5 pb-4 border-b border-white/10">
            <div class="flex justify-between text-xs text-[#A0AAB8]">
              <span>${dict.apt_sqm_price_label}</span>
              <span class="text-white font-semibold tabular-nums">${formatMoney(apt.priceSqmUZS)}</span>
            </div>
            <div class="text-xl font-extrabold text-[#D4AF37] tabular-nums">
              ${formatMoney(totalUZS)}
            </div>
            <div class="text-xs text-emerald-400 font-medium tabular-nums">
              ${dict.apt_monthly_label} ${formatMoney(monthlyUZS, true)} ${dict.apt_per_month}
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="pt-4 grid grid-cols-1 gap-2">
          <button onclick="openAptModal(${apt.id})" class="w-full btn-outline-gold py-2.5 rounded-xl text-xs font-bold">
            ${dict.btn_details}
          </button>
          <button onclick="openBookModal(${apt.id})" class="w-full btn-gold py-2.5 rounded-xl text-xs font-bold ${!isAvail ? 'opacity-60' : ''}">
            ${dict.btn_book_24}
          </button>
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

function initFilterListeners() {
  document.querySelectorAll('.room-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.room-btn').forEach((b) => {
        b.className = 'room-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 text-[#A0AAB8] hover:text-white';
      });
      btn.className = 'room-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D4AF37] text-[#0B0E14]';
      filterState.room = btn.dataset.room;
      renderApartments();
    });
  });

  document.querySelectorAll('.block-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.block-btn').forEach((b) => {
        b.className = 'block-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 text-[#A0AAB8] hover:text-white';
      });
      btn.className = 'block-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D4AF37] text-[#0B0E14]';
      filterState.block = btn.dataset.block;
      renderApartments();
    });
  });

  const areaSlider = document.getElementById('filter-area');
  areaSlider.addEventListener('input', (e) => {
    filterState.maxArea = Number(e.target.value);
    document.getElementById('area-val-display').textContent = `${filterState.maxArea} m²`;
    renderApartments();
  });

  const budgetSlider = document.getElementById('filter-budget');
  budgetSlider.addEventListener('input', (e) => {
    filterState.maxBudgetMln = Number(e.target.value);
    updateBudgetSliderLabels();
    renderApartments();
  });

  const floorSelect = document.getElementById('filter-floor');
  floorSelect.addEventListener('change', (e) => {
    filterState.floorRange = e.target.value;
    const label = e.target.value === 'all' ? i18n[currentLang].filter_all : `${e.target.value}`;
    document.getElementById('floor-val-display').textContent = label;
    renderApartments();
  });
}

function resetFilters() {
  filterState = { room: 'all', block: 'all', maxArea: 145, maxBudgetMln: 2500, floorRange: 'all' };
  document.getElementById('filter-area').value = 145;
  document.getElementById('area-val-display').textContent = '145 m²';
  document.getElementById('filter-budget').value = 2500;
  document.getElementById('filter-floor').value = 'all';
  document.getElementById('floor-val-display').textContent = i18n[currentLang].filter_all;

  document.querySelectorAll('.room-btn').forEach((b) => {
    b.className = b.dataset.room === 'all'
      ? 'room-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D4AF37] text-[#0B0E14]'
      : 'room-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 text-[#A0AAB8] hover:text-white';
  });
  document.querySelectorAll('.block-btn').forEach((b) => {
    b.className = b.dataset.block === 'all'
      ? 'block-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D4AF37] text-[#0B0E14]'
      : 'block-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 text-[#A0AAB8] hover:text-white';
  });

  updateBudgetSliderLabels();
  renderApartments();
}

function filterByBlockFrom3D(block) {
  filterState.block = block;
  document.querySelectorAll('.block-btn').forEach((b) => {
    b.className = b.dataset.block === block
      ? 'block-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D4AF37] text-[#0B0E14]'
      : 'block-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 text-[#A0AAB8] hover:text-white';
  });
  renderApartments();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================================
// 6. INSTALLMENT & MORTGAGE CALCULATOR
// ============================================================================
function updateCalculator() {
  const priceUZS = Number(document.getElementById('calc-price').value);
  const downPct = Number(document.getElementById('calc-down').value);
  const termMonths = Number(document.getElementById('calc-term').value);

  const downAmount = priceUZS * (downPct / 100);
  const remaining = priceUZS - downAmount;

  // 0% up to 36 months, 12% annual rate on remaining if 42 or 48 months
  const isZero = termMonths <= 36;
  const interestFactor = isZero ? 1 : 1 + 0.12 * ((termMonths - 36) / 12);
  const monthly = (remaining * interestFactor) / termMonths;

  document.getElementById('calc-price-display').textContent = formatMoney(priceUZS);
  document.getElementById('calc-price-min').textContent = formatMoney(400_000_000, true);
  document.getElementById('calc-price-max').textContent = formatMoney(2_500_000_000, true);

  document.getElementById('calc-down-pct').textContent = `${downPct}%`;
  document.getElementById('calc-down-amount').textContent = `(${formatMoney(downAmount, true)})`;

  const monthUnit = currentLang === 'uz' ? 'oy' : (currentLang === 'ru' ? 'мес' : 'mo');
  document.getElementById('calc-term-display').textContent = `${termMonths} ${monthUnit}`;

  document.getElementById('calc-monthly-val').textContent = formatMoney(monthly, currentCurrency === 'UZS');
  document.getElementById('calc-summary-down-val').textContent = formatMoney(downAmount);
  document.getElementById('calc-summary-rem-val').textContent = formatMoney(remaining);

  const rateBadge = document.getElementById('calc-rate-badge');
  rateBadge.textContent = isZero ? '0%' : (currentLang === 'uz' ? '12% yillik' : (currentLang === 'ru' ? '12% годовых' : '12% APR'));
  rateBadge.className = isZero
    ? 'text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-bold mt-1'
    : 'text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 font-bold mt-1';

  // Update SVG Donut (radius 48 -> circumference 2 * PI * 48 = 301.59)
  const circumference = 301.59;
  const dash = (downPct / 100) * circumference;
  document.getElementById('calc-donut-down').setAttribute('stroke-dasharray', `${dash.toFixed(2)} ${circumference}`);
}

function initCalculatorListeners() {
  ['calc-price', 'calc-down', 'calc-term'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCalculator);
  });
}

// ============================================================================
// 7. MODALS (APARTMENT DETAILS, LEAD/CALLBACK, DOCUMENTS)
// ============================================================================
function openModal(id) {
  document.getElementById(id).classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

function closeModalOnBackdrop(e, id) {
  if (e.target.id === id) closeModal(id);
}

function openAptModal(aptId) {
  const apt = apartmentsData.find((a) => a.id === aptId);
  if (!apt) return;
  const dict = i18n[currentLang];
  const totalUZS = apt.area * apt.priceSqmUZS;
  const roomTitle = apt.rooms === 0 ? dict.room_studio : `${apt.rooms} ${dict.apt_room_suffix}`;

  document.getElementById('modal-apt-badge').textContent = `${dict.apt_block_prefix} ${apt.block} • ${apt.floor}-${dict.apt_floor_suffix}`;
  document.getElementById('modal-apt-title').textContent = `${roomTitle} — ${apt.area} m²`;
  document.getElementById('modal-apt-svg').innerHTML = generateFloorPlanSVG(apt);

  document.getElementById('modal-apt-rooms').innerHTML = apt.breakdown.map((r) => `
    <div class="flex justify-between items-center py-1.5 border-b border-white/10">
      <span class="text-[#A0AAB8]">${currentLang === 'uz' ? r.uz : (currentLang === 'ru' ? r.ru : r.en)}</span>
      <span class="text-white font-semibold tabular-nums">${r.sqm} m²</span>
    </div>
  `).join('');

  document.getElementById('modal-apt-sqm-price').textContent = formatMoney(apt.priceSqmUZS);
  document.getElementById('modal-apt-total').textContent = formatMoney(totalUZS);

  document.getElementById('modal-book-btn').onclick = () => {
    closeModal('apt-modal');
    openBookModal(apt.id);
  };
  document.getElementById('modal-calc-btn').onclick = () => {
    closeModal('apt-modal');
    const calcSlider = document.getElementById('calc-price');
    calcSlider.value = Math.min(2500000000, Math.max(400000000, Math.round(totalUZS / 10000000) * 10000000));
    updateCalculator();
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
  };

  openModal('apt-modal');
}

function openCallbackModal() {
  document.getElementById('lead-modal-title').textContent = i18n[currentLang].btn_callback;
  document.getElementById('lead-modal-desc').textContent = currentLang === 'uz'
    ? "Raqamingizni qoldiring — mutaxassisimiz 5 daqiqa ichida sizga qo'ng'iroq qiladi."
    : (currentLang === 'ru'
      ? 'Оставьте свой номер — наш специалист перезвонит вам в течение 5 минут.'
      : 'Leave your phone number — our specialist will call you back within 5 minutes.');
  document.getElementById('lead-context').value = 'callback';
  openModal('lead-modal');
}

function openDirectorModal() {
  document.getElementById('lead-modal-title').textContent = i18n[currentLang].ceo_cta;
  document.getElementById('lead-modal-desc').textContent = currentLang === 'uz'
    ? "Murojaatingiz to'g'ridan-to'g'ri Bosh direktor Shohruh Alimovga yuboriladi."
    : (currentLang === 'ru'
      ? 'Ваше обращение будет передано напрямую Генеральному директору Шохруху Алимову.'
      : 'Your message will be delivered directly to CEO Shohruh Alimov.');
  document.getElementById('lead-context').value = 'director-direct';
  openModal('lead-modal');
}

function openBookModal(aptId) {
  const apt = apartmentsData.find((a) => a.id === aptId);
  const dict = i18n[currentLang];
  document.getElementById('lead-modal-title').textContent = dict.btn_book_24;
  document.getElementById('lead-modal-desc').textContent = currentLang === 'uz'
    ? `${dict.apt_block_prefix} ${apt.block}, ${apt.floor}-qavat (${apt.area} m²) xonadonini 24 soatga bepul band qilish.`
    : (currentLang === 'ru'
      ? `Бесплатная бронь на 24 часа: ${dict.apt_block_prefix} ${apt.block}, ${apt.floor} этаж (${apt.area} м²).`
      : `Free 24-hour reservation: ${dict.apt_block_prefix} ${apt.block}, Floor ${apt.floor} (${apt.area} m²).`);
  document.getElementById('lead-context').value = `book-${aptId}`;
  openModal('lead-modal');
}

function openScheduleModal() {
  document.getElementById('lead-modal-title').textContent = i18n[currentLang].calc_cta_tg;
  document.getElementById('lead-modal-desc').textContent = currentLang === 'uz'
    ? "Telegram raqamingizni kiriting — shaxsiy to'lov jadvalini PDF formatida yuboramiz."
    : (currentLang === 'ru'
      ? 'Укажите ваш номер в Telegram — отправим персональный график платежей в PDF.'
      : 'Enter your Telegram phone number — we will send your personal payment schedule in PDF.');
  document.getElementById('lead-context').value = 'telegram-schedule';
  openModal('lead-modal');
}

function openDocModal(type) {
  const docs = {
    permit: {
      uzT: 'Qurilishga rasmiy ruxsatnoma',
      ruT: 'Официальное разрешение на строительство',
      enT: 'Official Construction Permit',
      num: '№ 04-8821/25 • Toshkent sh.',
      uzB: "Toshkent shahar Qurilish bosh boshqarmasi tomonidan 16 qavatli turar-joy majmuasini barpo etish uchun berilgan rasmiy ruxsatnoma.",
      ruB: 'Официальное разрешение Главного управления строительства г. Ташкента на возведение 16-этажного жилого комплекса.',
      enB: 'Official permit issued by the Tashkent City Construction Department for building the 16-story residential complex.'
    },
    quality: {
      uzT: 'Materiallar sifat sertifikati',
      ruT: 'Сертификаты качества материалов',
      enT: 'Material Quality Certificates',
      num: 'ISO 9001 • GOST / O‘zDSt',
      uzB: "M450 markali beton, Rossiya armaturasi va nemis oyna profillari laboratoriya sinovlaridan muvaffaqiyatli o'tgan.",
      ruB: 'Бетон марки М450, стальная арматура и немецкие оконные профили прошли полную лабораторную сертификацию.',
      enB: 'M450 grade concrete, steel reinforcement, and German window profiles have passed full laboratory certification.'
    },
    cadastre: {
      uzT: 'Yer uchastkasi kadastr hujjati',
      ruT: 'Кадастровый документ участка',
      enT: 'Land Plot Cadastral Document',
      num: 'ID: 10:04:02:01:0048',
      uzB: "Yunusobod tumanida joylashgan 2.4 gektar yer maydonining MChJ «QASR DEVELOPMENT» nomiga rasmiylashtirilgan kadastr pasporti.",
      ruB: 'Кадастровый паспорт на земельный участок площадью 2.4 га в Юнусабадском районе, оформленный на ООО «QASR DEVELOPMENT».',
      enB: 'Cadastral passport for the 2.4-hectare land plot in Yunusabad district, registered to LLC «QASR DEVELOPMENT».'
    }
  };
  const d = docs[type];
  document.getElementById('doc-modal-title').textContent = currentLang === 'uz' ? d.uzT : (currentLang === 'ru' ? d.ruT : d.enT);
  document.getElementById('doc-modal-num').textContent = d.num;
  document.getElementById('doc-modal-body').textContent = currentLang === 'uz' ? d.uzB : (currentLang === 'ru' ? d.ruB : d.enB);
  openModal('doc-modal');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 4200);
}

function handleLeadSubmit(e) {
  e.preventDefault();
  closeModal('lead-modal');
  e.target.reset();
  document.getElementById('lead-phone').value = '+998 ';
  showToast(i18n[currentLang].toast_success);
}

function handleExcursionSubmit(e) {
  e.preventDefault();
  e.target.reset();
  document.getElementById('exc-phone').value = '+998 ';
  showToast(i18n[currentLang].toast_success);
}

// ============================================================================
// 8. INTERACTIVE MAP POINT FOCUS
// ============================================================================
function focusMapPoint(point) {
  const officeBtn = document.getElementById('map-btn-office');
  const complexBtn = document.getElementById('map-btn-complex');
  const toastText = document.getElementById('map-toast-text');

  if (point === 'office') {
    officeBtn.className = 'px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B0E14]';
    complexBtn.className = 'px-3 py-1.5 rounded-lg bg-white/10 text-white hover:bg-white/15';
    toastText.textContent = i18n[currentLang].map_toast_office;
  } else {
    complexBtn.className = 'px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B0E14]';
    officeBtn.className = 'px-3 py-1.5 rounded-lg bg-white/10 text-white hover:bg-white/15';
    toastText.textContent = i18n[currentLang].map_toast_complex;
  }
}

// ============================================================================
// 9. THREE.JS INTERACTIVE 3D ARCHITECTURAL MODEL
// ============================================================================
let scene, camera, renderer, controls;
let dirLight, hemiLight, ambientLight;
let windowMaterials = [];
let streetLampLights = [];
let autoTour = false;
let selectedPinBlock = null;

const buildingPinsData = [
  {
    block: 'A',
    worldPos: new THREE.Vector3(-4.5, 11.8, -1.5),
    titleUz: 'A Korpusi — 16 qavat',
    titleRu: 'Корпус А — 16 этажей',
    titleEn: 'Tower A — 16 floors',
    deadlineUz: 'IV kv. 2027',
    deadlineRu: 'IV кв. 2027',
    deadlineEn: 'Q4 2027',
    minPriceUZS: 10500000
  },
  {
    block: 'B',
    worldPos: new THREE.Vector3(4.8, 10.2, -2.5),
    titleUz: 'B Korpusi — 14 qavat',
    titleRu: 'Корпус Б — 14 этажей',
    titleEn: 'Tower B — 14 floors',
    deadlineUz: 'III kv. 2027',
    deadlineRu: 'III кв. 2027',
    deadlineEn: 'Q3 2027',
    minPriceUZS: 11200000
  },
  {
    block: 'V',
    worldPos: new THREE.Vector3(1.2, 8.8, 5.2),
    titleUz: 'V Korpusi — 12 qavat',
    titleRu: 'Корпус В — 12 этажей',
    titleEn: 'Tower V — 12 floors',
    deadlineUz: 'II kv. 2027',
    deadlineRu: 'II кв. 2027',
    deadlineEn: 'Q2 2027',
    minPriceUZS: 10600000
  }
];

function createWindowTexture(litColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#18202C';
  ctx.fillRect(0, 0, 256, 512);

  const cols = 6;
  const rows = 16;
  const padX = 10;
  const padY = 8;
  const w = (256 - padX * (cols + 1)) / cols;
  const h = (512 - padY * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isLit = Math.random() > 0.35;
      ctx.fillStyle = isLit ? litColor : '#0E141F';
      ctx.fillRect(padX + c * (w + padX), padY + r * (h + padY), w, h);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function init3DScene() {
  const container = document.getElementById('three-container');
  if (!container || typeof THREE === 'undefined') return;

  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 200);
  camera.position.set(16, 12, 18);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI / 2 - 0.06;
  controls.minDistance = 10;
  controls.maxDistance = 36;
  controls.target.set(0, 3.5, 0);

  // Lights
  ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
  scene.add(ambientLight);

  hemiLight = new THREE.HemisphereLight(0xffd2a1, 0x0b0e14, 0.65);
  scene.add(hemiLight);

  dirLight = new THREE.DirectionalLight(0xffb86c, 1.35);
  dirLight.position.set(18, 22, 12);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 2048;
  dirLight.shadow.mapSize.height = 2048;
  scene.add(dirLight);

  // Ground Plaza
  const groundGeo = new THREE.CylinderGeometry(24, 24, 0.6, 64);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x10151f, roughness: 0.85 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.y = -0.3;
  ground.receiveShadow = true;
  scene.add(ground);

  // Courtyard Green Lawn
  const lawnGeo = new THREE.BoxGeometry(11, 0.12, 10);
  const lawnMat = new THREE.MeshStandardMaterial({ color: 0x143326, roughness: 0.9 });
  const lawn = new THREE.Mesh(lawnGeo, lawnMat);
  lawn.position.set(0.5, 0.06, 0.5);
  lawn.receiveShadow = true;
  scene.add(lawn);

  // Central Fountain
  const fountainBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.6, 1.8, 0.35, 32),
    new THREE.MeshStandardMaterial({ color: 0x263042, roughness: 0.4 })
  );
  fountainBase.position.set(0.5, 0.25, 0.5);
  scene.add(fountainBase);

  const waterMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.35, 0.1, 32),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.4, roughness: 0.1 })
  );
  waterMesh.position.set(0.5, 0.42, 0.5);
  scene.add(waterMesh);

  // Helper to build residential tower
  function createTower(x, z, w, h, d, floors) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    // Podium
    const podium = new THREE.Mesh(
      new THREE.BoxGeometry(w + 1.0, 1.2, d + 1.0),
      new THREE.MeshStandardMaterial({ color: 0x1e2533, roughness: 0.5, metalness: 0.2 })
    );
    podium.position.y = 0.6;
    podium.castShadow = true;
    podium.receiveShadow = true;
    group.add(podium);

    // Tower Body with procedural windows
    const winTex = createWindowTexture('#ffd88a');
    const towerMat = new THREE.MeshStandardMaterial({
      map: winTex,
      emissiveMap: winTex,
      emissive: new THREE.Color(0xffc966),
      emissiveIntensity: 0.65,
      roughness: 0.35,
      metalness: 0.3
    });
    windowMaterials.push(towerMat);

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), towerMat);
    body.position.y = 1.2 + h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Gold Architectural Crown & Roof Trim
    const crown = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.3, 0.35, d + 0.3),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.25 })
    );
    crown.position.y = 1.2 + h + 0.18;
    group.add(crown);

    // Vertical Gold Facade Fins
    const finMat = new THREE.MeshStandardMaterial({ color: 0xc9a86a, metalness: 0.7, roughness: 0.3 });
    for (let i = -1; i <= 1; i += 2) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, h + 0.4, 0.25), finMat);
      fin.position.set(i * (w / 2 - 0.3), 1.2 + h / 2, d / 2 + 0.08);
      group.add(fin);
    }

    scene.add(group);
  }

  // Create 3 Towers (Blocks A, B, V)
  createTower(-4.5, -1.5, 4.2, 9.6, 3.8, 16); // Block A
  createTower(4.8, -2.5, 3.8, 8.2, 4.2, 14);  // Block B
  createTower(1.2, 5.2, 4.4, 6.8, 3.4, 12);   // Block V

  // Stylized Courtyard Trees & Lamps
  const treeCoords = [
    [-2.2, 2.2], [-3.0, 3.8], [3.5, 2.0], [4.2, 0.5], [-1.5, -3.5], [2.0, -4.0]
  ];
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2f2f });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x1b4d3e, roughness: 0.8 });

  treeCoords.forEach(([tx, tz]) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.7, 8), trunkMat);
    trunk.position.set(tx, 0.35, tz);
    scene.add(trunk);

    const leaves = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 8), leafMat);
    leaves.position.set(tx, 1.15, tz);
    leaves.castShadow = true;
    scene.add(leaves);
  });

  // Courtyard warm street lamps
  [[-1.2, 1.2], [2.2, 1.2], [0.5, -1.8]].forEach(([lx, lz]) => {
    const pt = new THREE.PointLight(0xffcf70, 0.8, 6);
    pt.position.set(lx, 1.4, lz);
    scene.add(pt);
    streetLampLights.push(pt);
  });

  // Build HTML Pin Elements
  createPinElements();

  // Set default Sunset mode
  setLightingMode('sunset');

  // Resize Handler
  window.addEventListener('resize', () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);
    if (autoTour) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.4;
    } else {
      controls.autoRotate = false;
    }
    controls.update();
    renderer.render(scene, camera);
    updatePinPositions();
  }
  animate();
}

function createPinElements() {
  const layer = document.getElementById('pins-layer');
  layer.innerHTML = '';
  buildingPinsData.forEach((p) => {
    const el = document.createElement('button');
    el.id = `pin-3d-${p.block}`;
    el.className = 'pin-3d flex flex-col items-center gap-1.5 group cursor-pointer';
    el.onclick = () => openPinInfo(p.block);
    el.innerHTML = `
      <span class="glass-panel px-2.5 py-1 rounded-lg text-[11px] font-bold text-white border border-[#D4AF37]/50 group-hover:bg-[#D4AF37] group-hover:text-[#0B0E14] transition-colors whitespace-nowrap shadow-lg">
        ${i18n[currentLang].apt_block_prefix} ${p.block}
      </span>
      <span class="pin-3d-dot"></span>
    `;
    layer.appendChild(el);
  });
}

function updatePinLabels() {
  buildingPinsData.forEach((p) => {
    const el = document.getElementById(`pin-3d-${p.block}`);
    if (el) {
      el.querySelector('span').textContent = `${i18n[currentLang].apt_block_prefix} ${p.block}`;
    }
  });
}

function updatePinPositions() {
  const container = document.getElementById('three-container');
  if (!container || !camera) return;
  const w = container.clientWidth;
  const h = container.clientHeight;

  buildingPinsData.forEach((p) => {
    const el = document.getElementById(`pin-3d-${p.block}`);
    if (!el) return;
    const vec = p.worldPos.clone().project(camera);
    if (vec.z > 1) {
      el.style.opacity = '0';
      return;
    }
    const x = (vec.x * 0.5 + 0.5) * w;
    const y = (-vec.y * 0.5 + 0.5) * h;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.opacity = '1';
  });
}

function openPinInfo(block) {
  selectedPinBlock = block;
  const p = buildingPinsData.find((item) => item.block === block);
  if (!p) return;

  document.getElementById('pin-block-badge').textContent = `${i18n[currentLang].apt_block_prefix.toUpperCase()} ${p.block}`;
  document.getElementById('pin-block-title').textContent = currentLang === 'uz' ? p.titleUz : (currentLang === 'ru' ? p.titleRu : p.titleEn);
  document.getElementById('pin-block-deadline').textContent = currentLang === 'uz' ? p.deadlineUz : (currentLang === 'ru' ? p.deadlineRu : p.deadlineEn);
  document.getElementById('pin-block-price').textContent = `${formatMoney(p.minPriceUZS)}/m²`;

  document.getElementById('pin-filter-btn').onclick = () => filterByBlockFrom3D(p.block);
  document.getElementById('pin-info-card').classList.remove('hidden');
}

function updatePinInfoIfOpen() {
  if (selectedPinBlock && !document.getElementById('pin-info-card').classList.contains('hidden')) {
    openPinInfo(selectedPinBlock);
  }
}

function closePinInfo() {
  selectedPinBlock = null;
  document.getElementById('pin-info-card').classList.add('hidden');
}

function setLightingMode(mode) {
  currentLighting = mode;
  ['day', 'sunset', 'night'].forEach((m) => {
    const btn = document.getElementById(`light-${m}`);
    if (!btn) return;
    btn.className = m === mode
      ? 'px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all bg-[#D4AF37] text-[#0B0E14]'
      : 'px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all text-[#A0AAB8] hover:text-white';
  });

  if (!scene) return;

  if (mode === 'day') {
    scene.background = null;
    dirLight.color.setHex(0xfff5e4);
    dirLight.intensity = 1.65;
    dirLight.position.set(16, 28, 14);
    hemiLight.intensity = 0.9;
    ambientLight.intensity = 0.65;
    windowMaterials.forEach((m) => { m.emissiveIntensity = 0.1; });
    streetLampLights.forEach((l) => { l.intensity = 0.1; });
  } else if (mode === 'sunset') {
    scene.background = null;
    dirLight.color.setHex(0xffa952);
    dirLight.intensity = 1.35;
    dirLight.position.set(22, 12, 10);
    hemiLight.intensity = 0.65;
    ambientLight.intensity = 0.42;
    windowMaterials.forEach((m) => { m.emissiveIntensity = 0.7; });
    streetLampLights.forEach((l) => { l.intensity = 0.85; });
  } else {
    scene.background = null;
    dirLight.color.setHex(0x6382b8);
    dirLight.intensity = 0.55;
    dirLight.position.set(-15, 20, -12);
    hemiLight.intensity = 0.35;
    ambientLight.intensity = 0.28;
    windowMaterials.forEach((m) => { m.emissiveIntensity = 1.35; });
    streetLampLights.forEach((l) => { l.intensity = 1.6; });
  }
}

function zoom3D(direction) {
  if (!camera || !controls) return;
  const factor = direction < 0 ? 0.85 : 1.18;
  const offset = camera.position.clone().sub(controls.target);
  offset.multiplyScalar(factor);
  const dist = offset.length();
  if (dist >= controls.minDistance && dist <= controls.maxDistance) {
    camera.position.copy(controls.target).add(offset);
  }
}

function toggleAutoTour() {
  autoTour = !autoTour;
  const btn = document.getElementById('btn-autotour');
  btn.classList.toggle('bg-[#D4AF37]', autoTour);
  btn.classList.toggle('text-[#0B0E14]', autoTour);
  btn.classList.toggle('text-[#D4AF37]', !autoTour);
}

function start3DTourFocus() {
  if (!autoTour) toggleAutoTour();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================================
// 10. HEADER SCROLL, MOBILE MENU, SCROLL REVEAL & COUNTERS
// ============================================================================
function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

function initScrollEffects() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });

  // Scroll Reveal
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Animated Counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${formatNumberSpaces(current)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.counter-num').forEach((el) => counterObserver.observe(el));
}

// ============================================================================
// 11. BOOTSTRAP APPLICATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initFilterListeners();
  initCalculatorListeners();
  initScrollEffects();
  setLanguage('uz'); // Default UZ
  init3DScene();
});
