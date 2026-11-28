export type ServiceGroupId =
  | 'air'
  | 'water'
  | 'soil'
  | 'physical'
  | 'other';

export interface ServiceGroupMeta {
  id: ServiceGroupId;
  label: string;
  shortDesc: string;
}

export interface SearchableParameterBlock {
  sourceLabel: string;
  items: string[];
}

export interface HomeServiceItem {
  id: string;
  text: string;
  primaryGroup: ServiceGroupId;
  groups: ServiceGroupId[];
  detailSectionTitle: string;
  detailPoints: string[];
  photoFile: string;
  photoSourceUrl: string;
  multiGroupNote?: string;
  measuredParameters?: SearchableParameterBlock;
}

export interface ServiceDetailSection {
  id: string;
  title: string;
  lead: string;
  bullets: string[];
  closingNote?: string;
  imagePath: string;
  imageSourceUrl: string;
  groups: ServiceGroupId[];
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface AccreditationDocument {
  id: string;
  title: string;
  subtitle?: string;
  imageFile: string;
  imageSourceUrl: string;
  cachePreviewUrl: string;
  altText: string;
  pdfFile?: string;
  pdfSourceUrl?: string;
  pdfLabel?: string;
  note: string;
}

export interface ClientLogoItem {
  id: string;
  fileName: string;
  targetPath: string;
  sourceUrl: string;
}

export interface LeadershipMember {
  id: string;
  slug: string;
  url: string;
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  photoPrimaryFile: string;
  photoPrimarySourceUrl: string;
  photoAltSourceUrl: string;
  base64SlotNote: string;
}

export const SITE_INFO = {
  companyName: 'ООО «Альтера»',
  legalFullName: 'ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ "АЛЬТЕРА"',
  labFullName: 'Испытательная лаборатория Общества с ограниченной ответственностью «Альтера»',
  descriptor: 'Испытательная лаборатория',
  brandShort: 'Альтера',
  accreditationNumber: 'RA.RU.21НЕ76',
  standard: 'ГОСТ ISO/IEC 17025-2019',
  registryEntryDate: '29 июня 2018 г.',
  registryRecordId: '13872604597',
  inn: '1650344177',
  ogrn: '1171690014473',
  innSource: 'Политика обработки персональных данных (преамбула) и RA.RU.21HE76_10.07.2024.pdf (стр. 1–2)',
  ogrnSource: 'Политика обработки персональных данных (преамбула)',
  fsaLegalAddress: '423818, РОССИЯ, РЕСПУБЛИКА ТАТАРСТАН, ГОРОД НАБЕРЕЖНЫЕ ЧЕЛНЫ, ПРОСПЕКТ МИРА, ДОМ 76, КОМНАТА 4',
  phones: [
    { display: '+7 (937) 040-88-04', href: 'tel:+79370408804' },
    { display: '+7 (927) 420-22-18', href: 'tel:+79274202218' },
  ],
  email: 'l.altera@yandex.ru',
  emailPolicyCase: 'L.altera@yandex.ru',
  officeAddress: 'г. Набережные Челны, пр. Мира, д. 76, комнаты № 4, 5, 22',
  activityAddress: '423330, Республика Татарстан, Азнакаевский р-н, г. Азнакаево, ул. Пушкина, д. 18, 3-й этаж',
  metaDescriptionHome:
    'ООО «Альтера» – аккредитованная испытательная лаборатория (RA.RU.21НЕ76, ГОСТ ISO/IEC 17025-2019). Лаборатория в г. Азнакаево, офис в г. Набережные Челны, деятельность по всей РФ.',
  companyDescription:
    'ООО «Альтера» — аккредитованная испытательная лаборатория, расположенная в г. Азнакаево и осуществляющая деятельность на территории всей Российской Федерации. Мы проводим исследования и контроль содержания загрязняющих веществ в объектах окружающей и производственной среды.',
  protocolStatement:
    'Предоставление достоверных данных о степени загрязнения окружающей среды с оформлением официального протокола результатов химических анализов, имеющего юридическую силу и принимаемого всеми государственными контролирующими органами. Это позволяет:',
  protocolBenefits: [
    'получать информацию о состоянии окружающей природной среды;',
    'принимать решения по осуществлению природоохранных мероприятий и оперативно реагировать на какие-либо изменения;',
    'соблюдать нормы и требования экологического законодательства;',
  ],
  developersBlock: {
    heading: 'Предлагаем выгодные тарифы',
    text: 'Специальные условия для разработчиков экологической документации.',
    ctaLabel: 'Оставить заявку',
    ctaHref: '/forma-zayavki',
  },
  uslugiIntro:
    'Наша лаборатория оснащена современным оборудованием и аккредитована для проведения точных измерений. Все исследования выполняются в соответствии с требованиями законодательства РФ и международными стандартами.',
  uslugiOutro:
    'Все исследования выполняются с использованием аттестованных методик и современного аналитического оборудования, что гарантирует достоверность результатов.',
  metrikaId: '100852790',
} as const;

export const NAV_ITEMS = [
  {
    label: 'О нас',
    href: '/',
    children: [
      { label: 'Аттестат аккредитации', href: '/about-us/attestat-akkreditatsii' },
      { label: 'Руководство лаборатории', href: '/about-us/rukovodstvo-laboratorii' },
    ],
  },
  { label: 'Услуги', href: '/uslugi' },
  { label: 'Форма заявки', href: '/forma-zayavki' },
  { label: 'Жалобы', href: '/zhaloby' },
  { label: 'Отзывы', href: '/otzyvy' },
] as const;

export const SERVICE_GROUPS: ServiceGroupMeta[] = [
  {
    id: 'air',
    label: 'Воздух и выбросы',
    shortDesc: 'Промышленные выбросы, дымовые газы, атмосферный воздух санитарно-защитных зон и эффективность ГОУ.',
  },
  {
    id: 'water',
    label: 'Вода и стоки',
    shortDesc: 'Питьевые, природные, сточные воды и оценка токсичности воды.',
  },
  {
    id: 'soil',
    label: 'Почва и отходы',
    shortDesc: 'Почвы, грунты, донные отложения, отходы, класс опасности и токсичность почвы.',
  },
  {
    id: 'physical',
    label: 'Физические факторы',
    shortDesc: 'Исследования уровней шумового фона и шумового воздействия.',
  },
  {
    id: 'other',
    label: 'ГОУ и биотестирование',
    shortDesc: 'Проверка пылегазовых (газоочистных) установок, биотестирование токсичности и класса опасности отходов.',
  },
];

/**
 * Проверенные измеряемые показатели из oa_23.02.2026.pdf (раздел 3, пп. 3.1.–3.61., только водные объекты).
 * Данные из prilozhenie_1_k_zayavke.pdf намеренно не добавлены из-за ненадёжного OCR растровых страниц (зафиксировано в OPEN_QUESTIONS.md).
 */
export const OA_WATER_PARAMETERS: string[] = [
  'Питьевая вода',
  'Воды сточные очищенные',
  'Поверхностные воды',
  'Сточные воды',
  'Подземные воды',
  'Природные воды',
  'Вода морская',
  'Дождевые (ливневые) воды',
  'Водородный показатель (pH)',
  'Взвешенные вещества',
  'Нитрат-ион',
  'Формальдегид',
  'Перманганатная окисляемость',
  'Общая щелочность',
  'Свободная щелочность',
  'Гидрокарбонаты',
  'Карбонаты',
  'Биохимическое потребление кислорода (БПК полное)',
  'Биохимическое потребление кислорода (БПК5)',
  'Хлор общий (хлор остаточный активный)',
  'Аммоний-ион',
  'Анионные поверхностно-активные вещества (АПАВ)',
  'Ионы меди',
  'Ионы цинка',
  'Ионы хрома (VI)',
  'Ионы хрома (общий)',
  'Ионы хрома (III)',
  'Алюминий',
  'Цветность',
  'Мутность (по формазину)',
  'Кальций',
  'Хлориды',
  'Жесткость общая',
  'Химическое потребление кислорода (ХПК)',
  'Растворенный кислород',
  'Сульфаты (сульфат-ионы)',
  'Кадмий',
  'Медь',
  'Свинец',
  'Цинк',
  'Ортофосфаты',
  'Полифосфаты',
  'Фосфор общий',
  'Нефтепродукты',
  'Сухой остаток',
  'Сероводород, сульфиды',
  'Жиры',
  'Анионные синтетические поверхностно-активные вещества (АСПАВ)',
  'Нитритный азот',
  'Фосфор фосфатов',
  'Нитратный азот',
  'Железо валовое',
  'Железо общее',
  'Жесткость',
  'Бенз(а)пирен',
  'Температура',
  'Запах при 20 °C',
  'Запах при 60 °C',
  'Прозрачность',
  'Общее содержание ионов (кальция, магния, натрия, калия, гидрокарбонатов, карбонатов, сульфатов, хлоридов)',
  'Суммарная массовая концентрация ионов натрия и калия',
  'Окраска (цвет)',
  'Марганец',
  'Отбор проб (ГОСТ Р 56237)',
];

export const HOME_SERVICES: HomeServiceItem[] = [
  {
    id: 'emissions',
    text: 'Химический анализ производственных выбросов, анализ состава дымовых газов;',
    primaryGroup: 'air',
    groups: ['air'],
    detailSectionTitle: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    detailPoints: [
      'Промышленный контроль – анализ выбросов от стационарных и неорганизованных источников атмосферы.',
    ],
    photoFile: 'assets/photos/services/oblaka.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
  },
  {
    id: 'gou',
    text: 'Проверка эффективности работы пылегазовых установок;',
    primaryGroup: 'other',
    groups: ['air', 'other'],
    detailSectionTitle: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    detailPoints: ['Определение эффективности газоочистных установок (ГОУ).'],
    photoFile: 'assets/photos/services/oblaka.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
    multiGroupNote: 'Входит в «Воздух и выбросы» (по структуре /uslugi) и в «ГОУ и биотестирование».',
  },
  {
    id: 'szz-air',
    text: 'Химический анализ атмосферного воздуха санитарно-защитной зоны;',
    primaryGroup: 'air',
    groups: ['air'],
    detailSectionTitle: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    detailPoints: [
      'Экологический мониторинг – контроль качества атмосферного воздуха санитарно-защитных зон.',
    ],
    photoFile: 'assets/photos/services/oblaka.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
  },
  {
    id: 'water-chem',
    text: 'Химический анализ питьевых, природных и сточных вод;',
    primaryGroup: 'water',
    groups: ['water'],
    detailSectionTitle: 'Исследование воды',
    detailPoints: [
      'Производственный контроль – мониторинг сточных вод предприятий.',
      'Экологический мониторинг – контроль качества природных вод.',
      'Исследования питьевой воды – анализ безопасности воды из скважин, колодцев, водопровода.',
    ],
    photoFile: 'assets/photos/services/water-obj3.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/water-obj3.jpg',
    measuredParameters: {
      sourceLabel: 'Из подтверждённого текста oa_23.02.2026.pdf (раздел 3, пп. 3.1.–3.61.)',
      items: OA_WATER_PARAMETERS,
    },
  },
  {
    id: 'toxicity',
    text: 'Определение токсичности воды и почвы;',
    primaryGroup: 'other',
    groups: ['water', 'soil', 'other'],
    detailSectionTitle: 'Токсичность воды и почвы',
    detailPoints: [
      'Биотестирование воды и почвы - определение токсичности с использованием тест - организмов.',
    ],
    photoFile: 'assets/photos/services/qrQBsXAy.jpeg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/qrQBsXAy.jpeg',
    multiGroupNote: 'Относится к группам «Вода и стоки», «Почва и отходы» и «ГОУ и биотестирование».',
  },
  {
    id: 'soil-waste-chem',
    text: 'Химический анализ почв, донных отложений, грунтов, отходов;',
    primaryGroup: 'soil',
    groups: ['soil'],
    detailSectionTitle: 'Исследования почвы / Исследование отходов',
    detailPoints: [
      'Экологический контроль – анализ загрязнения тяжелыми металлами, нефтепродуктами и другими опасными веществами.',
      'Химический анализ - определение компонентного состава отхода.',
      'Определение морфологического состава отходов.',
    ],
    photoFile: 'assets/photos/services/po.jpeg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/po.jpeg',
  },
  {
    id: 'waste-hazard',
    text: 'Определение класса опасности отходов;',
    primaryGroup: 'soil',
    groups: ['soil', 'other'],
    detailSectionTitle: 'Исследование отходов',
    detailPoints: ['Определение класса опасности отходов методом биотестирования.'],
    photoFile: 'assets/photos/services/othodi.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/othodi.jpg',
    multiGroupNote: 'Входит в «Почва и отходы» и в «ГОУ и биотестирование» (метод биотестирования).',
  },
  {
    id: 'noise',
    text: 'Исследования уровней шумового фона санитарно-защитных, жилых и производственных зон;',
    primaryGroup: 'physical',
    groups: ['physical'],
    detailSectionTitle: 'Физические факторы (на странице /uslugi — в составе блока воздуха)',
    detailPoints: [
      'Определение уровня шумового воздействия (авиационный шум, шум на территории предприятий и санитарно-защитных зонах).',
    ],
    photoFile: 'assets/photos/zamer_shuma.jpg',
    photoSourceUrl: 'https://altera-lab.ru/media/yootheme/cache/06/zamer_shuma-06f26d7d.jpg',
  },
];

export const USLUGI_SECTIONS: ServiceDetailSection[] = [
  {
    id: 'water',
    title: 'Исследование воды',
    lead: 'Проводим комплексный анализ воды для различных целей:',
    bullets: [
      'Производственный контроль – мониторинг сточных вод предприятий.',
      'Экологический мониторинг – контроль качества природных вод.',
      'Исследования питьевой воды – анализ безопасности воды из скважин, колодцев, водопровода.',
    ],
    imagePath: 'src/assets/photos/services/water-obj3.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/water-obj3.jpg',
    groups: ['water'],
  },
  {
    id: 'air-emissions',
    title: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    lead: 'Проводим комплексные исследования качества воздушных сред и физических факторов:',
    bullets: [
      'Промышленный контроль – анализ выбросов от стационарных и неорганизованных источников атмосферы.',
      'Определение эффективности газоочистных установок (ГОУ).',
      'Экологический мониторинг – контроль качества атмосферного воздуха санитарно-защитных зон.',
      'Определение уровня шумового воздействия (авиационный шум, шум на территории предприятий и санитарно-защитных зонах).',
    ],
    imagePath: 'src/assets/photos/services/oblaka.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
    groups: ['air', 'physical', 'other'],
  },
  {
    id: 'soil',
    title: 'Исследования почвы',
    lead: 'Проводим исследования почв и грунтов для различных целей:',
    bullets: [
      'Экологический контроль – анализ загрязнения тяжелыми металлами, нефтепродуктами и другими опасными веществами.',
    ],
    closingNote: 'Гарантируем точность результатов в соответствии с ГОСТ, СанПин и другими нормативными документами.',
    imagePath: 'src/assets/photos/services/po.jpeg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/po.jpeg',
    groups: ['soil'],
  },
  {
    id: 'waste',
    title: 'Исследование отходов',
    lead: 'Проводим комплекс исследований различных видов отходов.',
    bullets: [
      'Химический анализ - определение компонентного состава отхода.',
      'Определение морфологического состава отходов.',
      'Определение класса опасности отходов методом биотестирования.',
    ],
    imagePath: 'src/assets/photos/services/othodi.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/othodi.jpg',
    groups: ['soil', 'other'],
  },
  {
    id: 'toxicity',
    title: 'Токсичность воды и почвы',
    lead: 'Проводим комплексную оценку токсикологической опасности водных объектов и почвенных покровов:',
    bullets: [
      'Биотестирование воды и почвы - определение токсичности с использованием тест - организмов.',
    ],
    imagePath: 'src/assets/photos/services/qrQBsXAy.jpeg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/qrQBsXAy.jpeg',
    groups: ['water', 'soil', 'other'],
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    title: 'Ориентация на результат',
    description: 'гарантируем эффективность и точность проводимых исследований.',
  },
  {
    title: 'Оперативность и качество',
    description: 'выполняем работы быстро, без ущерба для их достоверности.',
  },
  {
    title: 'Квалифицированный персонал',
    description: 'в штате работают опытные специалисты с высоким уровнем компетенции.',
  },
  {
    title: 'Соблюдение сроков',
    description: 'строго придерживаемся установленных договоренностей.',
  },
  {
    title: 'Доступные цены и гибкая политика',
    description: 'предлагаем оптимальные условия сотрудничества.',
  },
  {
    title: 'Конфиденциальность',
    description: 'обеспечиваем полную защиту полученных данных.',
  },
  {
    title: 'Индивидуальный подход',
    description: 'учитываем особенности и потребности каждого клиента.',
  },
  {
    title: 'Развитая партнерская сеть',
    description: 'работаем по всей территории России.',
  },
];

export const ACCREDITATION_DOCUMENTS: AccreditationDocument[] = [
  {
    id: 'attestat',
    title: 'Аттестат аккредитации',
    subtitle: 'RA.RU.21НЕ76 · ГОСТ ISO/IEC 17025-2019',
    imageFile: 'public/images/doc/Attestat_RA.RU.21NE76_10.07.2025.png',
    imageSourceUrl: 'https://altera-lab.ru/images/doc/Attestat_RA.RU.21NE76_10.07.2025.png',
    cachePreviewUrl: 'https://altera-lab.ru/media/yootheme/cache/85/Attestat_RA.RU.21NE76_10.07.2025-85eed9c0.png',
    altText: 'Аттестат аккредитации',
    pdfFile: 'public/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfSourceUrl: 'https://altera-lab.ru/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfLabel: 'Открыть PDF (132 Кб)',
    note: 'Файл изображения на сайте имеет дату 10.07.2025 в имени; ссылка PDF на странице аттестата ведёт на RA.RU.21HE76_10.07.2024.pdf. Изображение визуально ещё не открывалось.',
  },
  {
    id: 'prilozhenie',
    title: 'Приложение к аттестату аккредитации',
    subtitle: 'RA.RU.21НЕ76',
    imageFile: 'public/images/doc/Prilozhenie_RA.RU.21NE76_10.07.2024.png',
    imageSourceUrl: 'https://altera-lab.ru/images/doc/Prilozhenie_RA.RU.21NE76_10.07.2024.png',
    cachePreviewUrl: 'https://altera-lab.ru/media/yootheme/cache/3a/Prilozhenie_RA.RU.21NE76_10.07.2024-3afcc761.png',
    altText: 'Приложение к аттестату аккредитации',
    pdfFile: 'public/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfSourceUrl: 'https://altera-lab.ru/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfLabel: 'Открыть PDF (132 Кб)',
    note: 'Файл изображения имеет дату 10.07.2024 в имени; изображение визуально ещё не открывалось.',
  },
  {
    id: 'oa',
    title: 'Область аккредитации',
    subtitle: 'ИСПЫТАТЕЛЬНАЯ ЛАБОРАТОРИЯ (ГОСТ ISO/IEC 17025-2019)',
    imageFile: 'public/images/doc/oa_23.02.2026.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/doc/oa_23.02.2026.jpg',
    cachePreviewUrl: 'https://altera-lab.ru/media/yootheme/cache/40/oa_23.02.2026-409e4b5d.jpg',
    altText: 'Область аккредитации RA.RU.21НЕ76',
    pdfFile: 'public/images/doc/pdf/oa_23.02.2026.pdf',
    pdfSourceUrl: 'https://altera-lab.ru/images/doc/pdf/oa_23.02.2026.pdf',
    pdfLabel: 'Открыть PDF',
    note: 'Файл oa_23.02.2026.jpg визуально не открывался; в одноимённом PDF представлен раздел 3 (пп. 3.1.–3.61., водные объекты). Подпись уточняется после визуальной проверки файла.',
  },
];

export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'client-01',
    fileName: 'agrosila 1-5fbb5594.jpg',
    targetPath: 'public/images/clients/agrosila-1-5fbb5594.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/5f/agrosila%201-5fbb5594.jpg',
  },
  {
    id: 'client-02',
    fileName: 'asteis-366f5ddd.jpg',
    targetPath: 'public/images/clients/asteis-366f5ddd.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/36/asteis-366f5ddd.jpg',
  },
  {
    id: 'client-03',
    fileName: 'avgust-ad8dcb57.jpeg',
    targetPath: 'public/images/clients/avgust-ad8dcb57.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/ad/avgust-ad8dcb57.jpeg',
  },
  {
    id: 'client-04',
    fileName: 'bars tehnology1-6ad202ca.jpg',
    targetPath: 'public/images/clients/bars-tehnology1-6ad202ca.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/6a/bars%20tehnology1-6ad202ca.jpg',
  },
  {
    id: 'client-05',
    fileName: 'begishevo-091c36f7.jpeg',
    targetPath: 'public/images/clients/begishevo-091c36f7.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/09/begishevo-091c36f7.jpeg',
  },
  {
    id: 'client-06',
    fileName: 'elastokam1-0b639034.jpg',
    targetPath: 'public/images/clients/elastokam1-0b639034.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/0b/elastokam1-0b639034.jpg',
  },
  {
    id: 'client-07',
    fileName: 'gazprom 1-e8662df2.jpg',
    targetPath: 'public/images/clients/gazprom-1-e8662df2.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/e8/gazprom%201-e8662df2.jpg',
  },
  {
    id: 'client-08',
    fileName: 'himtrast1-ad9e819d.jpg',
    targetPath: 'public/images/clients/himtrast1-ad9e819d.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/ad/himtrast1-ad9e819d.jpg',
  },
  {
    id: 'client-09',
    fileName: 'kamaz1-b0454979.jpg',
    targetPath: 'public/images/clients/kamaz1-b0454979.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/b0/kamaz1-b0454979.jpg',
  },
  {
    id: 'client-10',
    fileName: 'kamgesenergostroi-2c8da9cd.jpeg',
    targetPath: 'public/images/clients/kamgesenergostroi-2c8da9cd.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/2c/kamgesenergostroi-2c8da9cd.jpeg',
  },
  {
    id: 'client-11',
    fileName: 'kamgesziab-94ac80cc.jpeg',
    targetPath: 'public/images/clients/kamgesziab-94ac80cc.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/94/kamgesziab-94ac80cc.jpeg',
  },
  {
    id: 'client-12',
    fileName: 'mendeleevskazot1-7dcd2cc1.jpg',
    targetPath: 'public/images/clients/mendeleevskazot1-7dcd2cc1.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/7d/mendeleevskazot1-7dcd2cc1.jpg',
  },
  {
    id: 'client-13',
    fileName: 'pek 1-a2f4a0da.jpg',
    targetPath: 'public/images/clients/pek-1-a2f4a0da.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/a2/pek%201-a2f4a0da.jpg',
  },
  {
    id: 'client-14',
    fileName: 'petrolain1-bce64acc.jpg',
    targetPath: 'public/images/clients/petrolain1-bce64acc.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/bc/petrolain1-bce64acc.jpg',
  },
  {
    id: 'client-15',
    fileName: 'rosla-b47fed87.jpeg',
    targetPath: 'public/images/clients/rosla-b47fed87.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/b4/rosla-b47fed87.jpeg',
  },
  {
    id: 'client-16',
    fileName: 'sov-nknh1-3d4eaadb.jpg',
    targetPath: 'public/images/clients/sov-nknh1-3d4eaadb.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/3d/sov-nknh1-3d4eaadb.jpg',
  },
  {
    id: 'client-17',
    fileName: 'stm-servis1-9de388d5.jpg',
    targetPath: 'public/images/clients/stm-servis1-9de388d5.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/9d/stm-servis1-9de388d5.jpg',
  },
  {
    id: 'client-18',
    fileName: 'tatprof 1-c4405955.jpg',
    targetPath: 'public/images/clients/tatprof-1-c4405955.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/c4/tatprof%201-c4405955.jpg',
  },
  {
    id: 'client-19',
    fileName: 'transneft1-2aa9f869.jpg',
    targetPath: 'public/images/clients/transneft1-2aa9f869.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/2a/transneft1-2aa9f869.jpg',
  },
  {
    id: 'client-20',
    fileName: 'zavod tehnokam-3eeedeb0.jpeg',
    targetPath: 'public/images/clients/zavod-tehnokam-3eeedeb0.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/3e/zavod%20tehnokam-3eeedeb0.jpeg',
  },
];

export const LEADERSHIP: LeadershipMember[] = [
  {
    id: 'irisova',
    slug: 'irisova-yuliya-ivanovna',
    url: '/about-us/rukovodstvo-laboratorii/irisova-yuliya-ivanovna',
    name: 'Ирисова Юлия Ивановна',
    role: 'Директор',
    phoneDisplay: '8 (843) 210-15-45 доб. 3205',
    phoneHref: 'tel:+78432101545,3205',
    email: 'L.altera@yandex.ru',
    photoPrimaryFile: 'src/assets/team/irisova.jpg',
    photoPrimarySourceUrl: 'https://altera-lab.ru/media/yootheme/cache/e8/irisova_yulia_ivanovna-e81644a4.jpg',
    photoAltSourceUrl: 'https://altera-lab.ru/media/yootheme/cache/09/irisova_yulia_ivanovna-097e2bee.jpg',
    base64SlotNote: 'На странице присутствует встроенное base64-изображение (требует извлечения из raw HTML).',
  },
  {
    id: 'bilyalova',
    slug: 'bilyalova-regina-renatovna',
    url: '/about-us/rukovodstvo-laboratorii/bilyalova-regina-renatovna',
    name: 'Билялова Регина Ренатовна',
    role: 'Начальник ИЛ',
    phoneDisplay: '8(843) 210-15-45 доб 3207',
    phoneHref: 'tel:+78432101545,3207',
    email: 'L.altera@yandex.ru',
    photoPrimaryFile: 'src/assets/team/bilyalova.jpg',
    photoPrimarySourceUrl: 'https://altera-lab.ru/media/yootheme/cache/e2/bilyalova_regina_renatovna-e20f4a04.jpg',
    photoAltSourceUrl: 'https://altera-lab.ru/media/yootheme/cache/0e/bilyalova_regina_renatovna-0eba9f95.jpg',
    base64SlotNote: 'На странице присутствует встроенное base64-изображение (требует извлечения из raw HTML).',
  },
  {
    id: 'garaeva',
    slug: 'garaeva-gulnara-radikovna',
    url: '/about-us/rukovodstvo-laboratorii/garaeva-gulnara-radikovna',
    name: 'Гараева Гульнара Радиковна',
    role: 'Заместитель начальника ИЛ',
    phoneDisplay: '8(843) 210-15-45 доб. 3207',
    phoneHref: 'tel:+78432101545,3207',
    email: 'L.altera@yandex.ru',
    photoPrimaryFile: 'src/assets/team/garaeva.jpg',
    photoPrimarySourceUrl: 'https://altera-lab.ru/media/yootheme/cache/b4/garaeva_gulnara_radikovna-b44bb4a0.jpg',
    photoAltSourceUrl: 'https://altera-lab.ru/media/yootheme/cache/7d/garaeva_gulnara_radikovna-7d30b0e9.jpg',
    base64SlotNote: 'На странице присутствует встроенное base64-изображение (требует извлечения из raw HTML).',
  },
];

export const APPLICATION_ATTACHMENTS = [
  {
    title: 'Форма заявка на оказание услуг по лабораторным исследованиям',
    subtitle: 'Шаблон заявки для заполнения',
    fileLabel: 'Скачать .docx (19 Кб)',
    sourceUrl: 'https://altera-lab.ru/images/doc/word/shablon_zayavki_altera_new.docx',
    localFile: 'public/images/doc/word/shablon_zayavki_altera_new.docx',
  },
  {
    title: 'Приложение 1 к заявке на лабораторные исследования',
    subtitle: 'Список методик в ФИФ ОЕИ',
    fileLabel: 'Скачать .pdf (367 Кб)',
    sourceUrl: 'https://altera-lab.ru/images/doc/pdf/prilozhenie_1_k_zayavke.pdf',
    localFile: 'public/images/doc/pdf/prilozhenie_1_k_zayavke.pdf',
  },
] as const;

export const SURVEY_ATTACHMENT = {
  title: 'Анкета удовлетворенности',
  fileLabel: 'Скачать .docx (15 Кб)',
  sourceUrl: 'https://altera-lab.ru/images/doc/word/anketa_udovletvorennosti_zakazchika.docx',
  localFile: 'public/images/doc/word/anketa_udovletvorennosti_zakazchika.docx',
  docxEmailNote: 'zaltera@yandex.ru (указан внутри файла анкеты для отправки заполненной анкеты)',
} as const;
