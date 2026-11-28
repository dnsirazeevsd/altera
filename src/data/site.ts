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
  shortTitle: string;
  text: string;
  primaryGroup: ServiceGroupId;
  groups: ServiceGroupId[];
  detailSectionTitle: string;
  detailPoints: string[];
  photoCaption: string;
  photoTargetPath: string;
  photoSourceUrl: string;
  measuredParameters?: SearchableParameterBlock;
}

export interface ServiceDetailSection {
  id: string;
  linkedServiceId: string;
  title: string;
  lead: string;
  bullets: string[];
  closingNote?: string;
  imageCaption: string;
  imageTargetPath: string;
  imageSourceUrl: string;
  groups: ServiceGroupId[];
}

export interface AdvantageItem {
  title: string;
  description: string;
  featured?: boolean;
}

export interface AccreditationDocument {
  id: string;
  title: string;
  subtitle?: string;
  fileDateLabel: string;
  imageFile: string;
  imageSourceUrl: string;
  cachePreviewUrl: string;
  localAvif?: string;
  localWebp?: string;
  width?: number;
  height?: number;
  altText: string;
  pdfFile?: string;
  pdfSourceUrl?: string;
  pdfLabel?: string;
  note: string;
}

export interface HomeEditorialPhoto {
  id: string;
  alt: string;
  caption: string;
  desktop: {
    width: number;
    height: number;
    avifSrcSet: string;
    webpSrcSet: string;
    fallbackSrc: string;
    sizes: string;
  };
  mobile: {
    width: number;
    height: number;
    avifSrcSet: string;
    webpSrcSet: string;
    sizes: string;
  };
}

export interface EditorialClientLogo {
  id: string;
  name: string;
  alt: string;
  avifSrc: string;
  webpSrc: string;
  nativeWidth: number;
  nativeHeight: number;
  opticalWidth: number;
  opticalHeight: number;
}

export interface ClientLogoItem {
  id: string;
  label: string;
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
  fsaLegalAddress:
    '423818, РОССИЯ, РЕСПУБЛИКА ТАТАРСТАН, ГОРОД НАБЕРЕЖНЫЕ ЧЕЛНЫ, ПРОСПЕКТ МИРА, ДОМ 76, КОМНАТА 4',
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

export const GROUP_LABELS_MAP: Record<ServiceGroupId, string> = {
  air: 'Воздух и выбросы',
  water: 'Вода и стоки',
  soil: 'Почва и отходы',
  physical: 'Физические факторы',
  other: 'ГОУ и биотестирование',
};

/**
 * Проверенные измеряемые показатели из oa_23.02.2026.pdf (раздел 3, пп. 3.1.–3.61., водные объекты).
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
    shortTitle: 'Промышленные выбросы и дымовые газы',
    text: 'Химический анализ производственных выбросов, анализ состава дымовых газов;',
    primaryGroup: 'air',
    groups: ['air'],
    detailSectionTitle: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    detailPoints: [
      'Промышленный контроль – анализ выбросов от стационарных и неорганизованных источников атмосферы.',
    ],
    photoCaption: 'Анализ атмосферного воздуха и промышленных выбросов',
    photoTargetPath: 'src/assets/photos/services/oblaka.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
  },
  {
    id: 'gou',
    shortTitle: 'Эффективность пылегазовых (газоочистных) установок',
    text: 'Проверка эффективности работы пылегазовых установок;',
    primaryGroup: 'other',
    groups: ['air', 'other'],
    detailSectionTitle: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    detailPoints: ['Определение эффективности газоочистных установок (ГОУ).'],
    photoCaption: 'Проверка газоочистных установок',
    photoTargetPath: 'src/assets/photos/services/oblaka.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
  },
  {
    id: 'szz-air',
    shortTitle: 'Атмосферный воздух санитарно-защитной зоны',
    text: 'Химический анализ атмосферного воздуха санитарно-защитной зоны;',
    primaryGroup: 'air',
    groups: ['air'],
    detailSectionTitle: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    detailPoints: [
      'Экологический мониторинг – контроль качества атмосферного воздуха санитарно-защитных зон.',
    ],
    photoCaption: 'Контроль атмосферного воздуха санитарно-защитных зон',
    photoTargetPath: 'src/assets/photos/services/oblaka.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
  },
  {
    id: 'water-chem',
    shortTitle: 'Питьевые, природные и сточные воды',
    text: 'Химический анализ питьевых, природных и сточных вод;',
    primaryGroup: 'water',
    groups: ['water'],
    detailSectionTitle: 'Исследование воды',
    detailPoints: [
      'Производственный контроль – мониторинг сточных вод предприятий.',
      'Экологический мониторинг – контроль качества природных вод.',
      'Исследования питьевой воды – анализ безопасности воды из скважин, колодцев, водопровода.',
    ],
    photoCaption: 'Исследование питьевых, природных и сточных вод',
    photoTargetPath: 'src/assets/photos/services/water-obj3.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/water-obj3.jpg',
    measuredParameters: {
      sourceLabel: 'Область аккредитации RA.RU.21НЕ76 (раздел 3, пп. 3.1.–3.61.)',
      items: OA_WATER_PARAMETERS,
    },
  },
  {
    id: 'toxicity',
    shortTitle: 'Токсичность воды и почвы (биотестирование)',
    text: 'Определение токсичности воды и почвы;',
    primaryGroup: 'other',
    groups: ['water', 'soil', 'other'],
    detailSectionTitle: 'Токсичность воды и почвы',
    detailPoints: [
      'Биотестирование воды и почвы - определение токсичности с использованием тест - организмов.',
    ],
    photoCaption: 'Токсичность воды и почвы',
    photoTargetPath: 'src/assets/photos/services/qrQBsXAy.jpeg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/qrQBsXAy.jpeg',
  },
  {
    id: 'soil-waste-chem',
    shortTitle: 'Почвы, донные отложения, грунты, отходы',
    text: 'Химический анализ почв, донных отложений, грунтов, отходов;',
    primaryGroup: 'soil',
    groups: ['soil'],
    detailSectionTitle: 'Исследования почвы / Исследование отходов',
    detailPoints: [
      'Экологический контроль – анализ загрязнения тяжелыми металлами, нефтепродуктами и другими опасными веществами.',
      'Химический анализ - определение компонентного состава отхода.',
      'Определение морфологического состава отходов.',
    ],
    photoCaption: 'Исследования почв, грунтов и отходов',
    photoTargetPath: 'src/assets/photos/services/po.jpeg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/po.jpeg',
  },
  {
    id: 'waste-hazard',
    shortTitle: 'Класс опасности отходов',
    text: 'Определение класса опасности отходов;',
    primaryGroup: 'soil',
    groups: ['soil', 'other'],
    detailSectionTitle: 'Исследование отходов',
    detailPoints: ['Определение класса опасности отходов методом биотестирования.'],
    photoCaption: 'Исследование отходов и класса опасности',
    photoTargetPath: 'src/assets/photos/services/othodi.jpg',
    photoSourceUrl: 'https://altera-lab.ru/images/services/othodi.jpg',
  },
  {
    id: 'noise',
    shortTitle: 'Уровни шумового фона и воздействия',
    text: 'Исследования уровней шумового фона санитарно-защитных, жилых и производственных зон;',
    primaryGroup: 'physical',
    groups: ['physical'],
    detailSectionTitle: 'Физические факторы',
    detailPoints: [
      'Определение уровня шумового воздействия (авиационный шум, шум на территории предприятий и санитарно-защитных зонах).',
    ],
    photoCaption: 'Замер уровня шумового воздействия',
    photoTargetPath: 'src/assets/photos/zamer_shuma.jpg',
    photoSourceUrl: 'https://altera-lab.ru/media/yootheme/cache/06/zamer_shuma-06f26d7d.jpg',
  },
];

export const USLUGI_SECTIONS: ServiceDetailSection[] = [
  {
    id: 'water',
    linkedServiceId: 'water-chem',
    title: 'Исследование воды',
    lead: 'Проводим комплексный анализ воды для различных целей:',
    bullets: [
      'Производственный контроль – мониторинг сточных вод предприятий.',
      'Экологический мониторинг – контроль качества природных вод.',
      'Исследования питьевой воды – анализ безопасности воды из скважин, колодцев, водопровода.',
    ],
    imageCaption: 'Исследование воды',
    imageTargetPath: 'src/assets/photos/services/water-obj3.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/water-obj3.jpg',
    groups: ['water'],
  },
  {
    id: 'air-emissions',
    linkedServiceId: 'emissions',
    title: 'АНАЛИЗ АТМОСФЕРНОГО ВОЗДУХА И ПРОМЫШЛЕННЫХ ВЫБРОСОВ',
    lead: 'Проводим комплексные исследования качества воздушных сред и физических факторов:',
    bullets: [
      'Промышленный контроль – анализ выбросов от стационарных и неорганизованных источников атмосферы.',
      'Определение эффективности газоочистных установок (ГОУ).',
      'Экологический мониторинг – контроль качества атмосферного воздуха санитарно-защитных зон.',
      'Определение уровня шумового воздействия (авиационный шум, шум на территории предприятий и санитарно-защитных зонах).',
    ],
    imageCaption: 'Анализ атмосферного воздуха и промышленных выбросов',
    imageTargetPath: 'src/assets/photos/services/oblaka.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/oblaka.jpg',
    groups: ['air', 'physical', 'other'],
  },
  {
    id: 'soil',
    linkedServiceId: 'soil-waste-chem',
    title: 'Исследования почвы',
    lead: 'Проводим исследования почв и грунтов для различных целей:',
    bullets: [
      'Экологический контроль – анализ загрязнения тяжелыми металлами, нефтепродуктами и другими опасными веществами.',
    ],
    closingNote:
      'Гарантируем точность результатов в соответствии с ГОСТ, СанПин и другими нормативными документами.',
    imageCaption: 'Исследования почвы',
    imageTargetPath: 'src/assets/photos/services/po.jpeg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/po.jpeg',
    groups: ['soil'],
  },
  {
    id: 'waste',
    linkedServiceId: 'waste-hazard',
    title: 'Исследование отходов',
    lead: 'Проводим комплекс исследований различных видов отходов.',
    bullets: [
      'Химический анализ - определение компонентного состава отхода.',
      'Определение морфологического состава отходов.',
      'Определение класса опасности отходов методом биотестирования.',
    ],
    imageCaption: 'Исследование отходов',
    imageTargetPath: 'src/assets/photos/services/othodi.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/othodi.jpg',
    groups: ['soil', 'other'],
  },
  {
    id: 'toxicity',
    linkedServiceId: 'toxicity',
    title: 'Токсичность воды и почвы',
    lead: 'Проводим комплексную оценку токсикологической опасности водных объектов и почвенных покровов:',
    bullets: [
      'Биотестирование воды и почвы - определение токсичности с использованием тест - организмов.',
    ],
    imageCaption: 'Токсичность воды и почвы',
    imageTargetPath: 'src/assets/photos/services/qrQBsXAy.jpeg',
    imageSourceUrl: 'https://altera-lab.ru/images/services/qrQBsXAy.jpeg',
    groups: ['water', 'soil', 'other'],
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    title: 'Ориентация на результат',
    description: 'гарантируем эффективность и точность проводимых исследований.',
    featured: true,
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
    featured: true,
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
    featured: true,
  },
];

export const ACCREDITATION_DOCUMENTS: AccreditationDocument[] = [
  {
    id: 'attestat',
    title: 'Аттестат аккредитации',
    subtitle: 'RA.RU.21НЕ76 · ГОСТ ISO/IEC 17025-2019',
    fileDateLabel: 'Дата выписки на листе: 24.02.2023 · Имя файла: 10.07.2025 · PDF: 10.07.2024',
    imageFile: 'public/images/doc/Attestat_RA.RU.21NE76_10.07.2025.png',
    imageSourceUrl: 'https://altera-lab.ru/images/doc/Attestat_RA.RU.21NE76_10.07.2025.png',
    cachePreviewUrl:
      'https://altera-lab.ru/media/yootheme/cache/85/Attestat_RA.RU.21NE76_10.07.2025-85eed9c0.png',
    localAvif: '/media/docs/attestat-424.avif',
    localWebp: '/media/docs/attestat-424.webp',
    width: 424,
    height: 300,
    altText: 'Выписка из реестра: аттестат аккредитации RA.RU.21НЕ76 ООО «Альтера», ГОСТ ISO/IEC 17025-2019',
    pdfFile: 'public/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfSourceUrl: 'https://altera-lab.ru/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfLabel: 'Открыть PDF (132 Кб)',
    note: 'Дата внесения в реестр аккредитованных лиц: 29 июня 2018 г. (выписка реестра аккредитованных лиц Федеральной службы по аккредитации).',
  },
  {
    id: 'prilozhenie',
    title: 'Приложение к аттестату аккредитации',
    subtitle: 'RA.RU.21НЕ76 · Места осуществления деятельности',
    fileDateLabel: 'Дата выписки: 10 июля 2024 г.',
    imageFile: 'public/images/doc/Prilozhenie_RA.RU.21NE76_10.07.2024.png',
    imageSourceUrl: 'https://altera-lab.ru/images/doc/Prilozhenie_RA.RU.21NE76_10.07.2024.png',
    cachePreviewUrl:
      'https://altera-lab.ru/media/yootheme/cache/3a/Prilozhenie_RA.RU.21NE76_10.07.2024-3afcc761.png',
    localAvif: '/media/docs/prilozhenie-212.avif',
    localWebp: '/media/docs/prilozhenie-212.webp',
    width: 212,
    height: 300,
    altText: 'Приложение к аттестату аккредитации RA.RU.21НЕ76: адрес осуществления деятельности в г. Азнакаево',
    pdfFile: 'public/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfSourceUrl: 'https://altera-lab.ru/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf',
    pdfLabel: 'Открыть PDF (132 Кб)',
    note: 'Содержит сведения об адресах места осуществления деятельности в г. Азнакаево (ул. Пушкина, д. 18, 3-й этаж).',
  },
  {
    id: 'oa',
    title: 'Область аккредитации',
    subtitle: 'ИСПЫТАТЕЛЬНАЯ ЛАБОРАТОРИЯ (ГОСТ ISO/IEC 17025-2019)',
    fileDateLabel: 'RA.RU.21НЕ76',
    imageFile: 'public/images/doc/oa_23.02.2026.jpg',
    imageSourceUrl: 'https://altera-lab.ru/images/doc/oa_23.02.2026.jpg',
    cachePreviewUrl: 'https://altera-lab.ru/media/yootheme/cache/40/oa_23.02.2026-409e4b5d.jpg',
    localAvif: '/media/docs/oa-425.avif',
    localWebp: '/media/docs/oa-425.webp',
    width: 425,
    height: 300,
    altText: 'Титульный лист области аккредитации испытательной лаборатории ООО «Альтера» RA.RU.21НЕ76',
    pdfFile: 'public/images/doc/pdf/oa_23.02.2026.pdf',
    pdfSourceUrl: 'https://altera-lab.ru/images/doc/pdf/oa_23.02.2026.pdf',
    pdfLabel: 'Открыть PDF',
    note: 'Испытания (исследования), измерения объектов окружающей среды (в доступном PDF — раздел 3, пп. 3.1.–3.61.).',
  },
];

export const HOME_EDITORIAL_PHOTOS: {
  labHero: HomeEditorialPhoto;
  noiseProtocols: HomeEditorialPhoto;
} = {
  labHero: {
    id: 'lab-hero',
    alt: 'Специалист в белом халате, защитных очках и голубых перчатках работает за компьютером в лаборатории; на столе — два монитора, бинокулярный микроскоп, пробирки с жидкостью и стеклянные флаконы с синими крышками.',
    caption: 'Лабораторное рабочее место: микроскоп, пробирки, стеклянные флаконы с реагентами и рабочие станции анализа.',
    desktop: {
      width: 865,
      height: 506,
      avifSrcSet:
        '/media/photos/lab-hero-desktop-480.avif 480w, /media/photos/lab-hero-desktop-640.avif 640w, /media/photos/lab-hero-desktop-865.avif 865w',
      webpSrcSet:
        '/media/photos/lab-hero-desktop-480.webp 480w, /media/photos/lab-hero-desktop-640.webp 640w, /media/photos/lab-hero-desktop-865.webp 865w',
      fallbackSrc: '/media/photos/lab-hero-desktop-865.webp',
      sizes: '(min-width: 1024px) 56vw, 94vw',
    },
    mobile: {
      width: 759,
      height: 506,
      avifSrcSet:
        '/media/photos/lab-hero-mobile-480.avif 480w, /media/photos/lab-hero-mobile-759.avif 759w',
      webpSrcSet:
        '/media/photos/lab-hero-mobile-480.webp 480w, /media/photos/lab-hero-mobile-759.webp 759w',
      sizes: '(max-width: 639px) 92vw, 759px',
    },
  },
  noiseProtocols: {
    id: 'noise-protocols',
    alt: 'Рука в синем рукаве держит портативный шумомер с показанием 84,2 дБ(A) на фоне производственного цеха с линией розлива и оператора у пульта управления.',
    caption: 'Замер уровня звука в производственном цехе: на дисплее шумомера зафиксировано значение 84,2 дБ(A).',
    desktop: {
      width: 899,
      height: 674,
      avifSrcSet:
        '/media/photos/noise-protocols-desktop-480.avif 480w, /media/photos/noise-protocols-desktop-680.avif 680w, /media/photos/noise-protocols-desktop-899.avif 899w',
      webpSrcSet:
        '/media/photos/noise-protocols-desktop-480.webp 480w, /media/photos/noise-protocols-desktop-680.webp 680w, /media/photos/noise-protocols-desktop-899.webp 899w',
      fallbackSrc: '/media/photos/noise-protocols-desktop-899.webp',
      sizes: '(min-width: 1024px) 54vw, 94vw',
    },
    mobile: {
      width: 676,
      height: 507,
      avifSrcSet:
        '/media/photos/noise-protocols-mobile-480.avif 480w, /media/photos/noise-protocols-mobile-676.avif 676w',
      webpSrcSet:
        '/media/photos/noise-protocols-mobile-480.webp 480w, /media/photos/noise-protocols-mobile-676.webp 676w',
      sizes: '(max-width: 639px) 92vw, 676px',
    },
  },
};

export const HOME_CLIENT_LOGOS: EditorialClientLogo[] = [
  {
    id: 'mendeleevskazot',
    name: 'МенделеевскАзот',
    alt: 'МенделеевскАзот',
    avifSrc: '/media/clients/mendeleevskazot.avif',
    webpSrc: '/media/clients/mendeleevskazot.webp',
    nativeWidth: 286,
    nativeHeight: 50,
    opticalWidth: 160,
    opticalHeight: 28,
  },
  {
    id: 'begishevo',
    name: 'Международный аэропорт Бегишево имени Н.В. Лемаева',
    alt: 'Международный аэропорт Бегишево имени Н.В. Лемаева',
    avifSrc: '/media/clients/begishevo.avif',
    webpSrc: '/media/clients/begishevo.webp',
    nativeWidth: 251,
    nativeHeight: 50,
    opticalWidth: 150,
    opticalHeight: 30,
  },
  {
    id: 'avgust',
    name: 'Август',
    alt: 'Август — 30 лет',
    avifSrc: '/media/clients/avgust.avif',
    webpSrc: '/media/clients/avgust.webp',
    nativeWidth: 238,
    nativeHeight: 50,
    opticalWidth: 143,
    opticalHeight: 30,
  },
  {
    id: 'tehnonikol',
    name: 'ТЕХНОНИКОЛЬ',
    alt: 'TN ТЕХНОНИКОЛЬ',
    avifSrc: '/media/clients/tehnonikol.avif',
    webpSrc: '/media/clients/tehnonikol.webp',
    nativeWidth: 221,
    nativeHeight: 50,
    opticalWidth: 141,
    opticalHeight: 32,
  },
  {
    id: 'kamgesziab',
    name: 'КамгэсЗЯБ',
    alt: 'КамгэсЗЯБ',
    avifSrc: '/media/clients/kamgesziab.avif',
    webpSrc: '/media/clients/kamgesziab.webp',
    nativeWidth: 188,
    nativeHeight: 50,
    opticalWidth: 128,
    opticalHeight: 34,
  },
  {
    id: 'transneft',
    name: 'Транснефть',
    alt: 'Транснефть',
    avifSrc: '/media/clients/transneft.avif',
    webpSrc: '/media/clients/transneft.webp',
    nativeWidth: 186,
    nativeHeight: 50,
    opticalWidth: 126,
    opticalHeight: 34,
  },
  {
    id: 'tatprof',
    name: 'Татпроф',
    alt: 'Татпроф',
    avifSrc: '/media/clients/tatprof.avif',
    webpSrc: '/media/clients/tatprof.webp',
    nativeWidth: 164,
    nativeHeight: 50,
    opticalWidth: 118,
    opticalHeight: 36,
  },
  {
    id: 'eaz',
    name: 'ЕАЗ',
    alt: 'ЕАЗ — Елабужский аккумуляторный завод',
    avifSrc: '/media/clients/eaz.avif',
    webpSrc: '/media/clients/eaz.webp',
    nativeWidth: 160,
    nativeHeight: 50,
    opticalWidth: 118,
    opticalHeight: 37,
  },
  {
    id: 'himtrast',
    name: 'Химтраст',
    alt: 'Химтраст',
    avifSrc: '/media/clients/himtrast.avif',
    webpSrc: '/media/clients/himtrast.webp',
    nativeWidth: 159,
    nativeHeight: 50,
    opticalWidth: 118,
    opticalHeight: 37,
  },
  {
    id: 'asteis',
    name: 'ASTAIS',
    alt: 'ASTAIS',
    avifSrc: '/media/clients/asteis.avif',
    webpSrc: '/media/clients/asteis.webp',
    nativeWidth: 143,
    nativeHeight: 50,
    opticalWidth: 109,
    opticalHeight: 38,
  },
  {
    id: 'pek',
    name: 'Поволжская Экологическая Компания',
    alt: 'Поволжская Экологическая Компания',
    avifSrc: '/media/clients/pek.avif',
    webpSrc: '/media/clients/pek.webp',
    nativeWidth: 157,
    nativeHeight: 50,
    opticalWidth: 100,
    opticalHeight: 32,
  },
  {
    id: 'petrolain',
    name: 'Петролайн-А',
    alt: 'Петролайн-А',
    avifSrc: '/media/clients/petrolain.avif',
    webpSrc: '/media/clients/petrolain.webp',
    nativeWidth: 152,
    nativeHeight: 50,
    opticalWidth: 97,
    opticalHeight: 32,
  },
  {
    id: 'rosla',
    name: 'Росла',
    alt: 'Росла',
    avifSrc: '/media/clients/rosla.avif',
    webpSrc: '/media/clients/rosla.webp',
    nativeWidth: 104,
    nativeHeight: 50,
    opticalWidth: 87,
    opticalHeight: 42,
  },
  {
    id: 'stm-servis',
    name: 'СТМ Сервис',
    alt: 'СТМ Сервис',
    avifSrc: '/media/clients/stm-servis.avif',
    webpSrc: '/media/clients/stm-servis.webp',
    nativeWidth: 92,
    nativeHeight: 50,
    opticalWidth: 74,
    opticalHeight: 40,
  },
];

export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'client-01',
    label: 'Заказчик лаборатории № 1',
    fileName: 'agrosila 1-5fbb5594.jpg',
    targetPath: 'public/images/clients/agrosila-1-5fbb5594.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/5f/agrosila%201-5fbb5594.jpg',
  },
  {
    id: 'client-02',
    label: 'Заказчик лаборатории № 2',
    fileName: 'asteis-366f5ddd.jpg',
    targetPath: 'public/images/clients/asteis-366f5ddd.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/36/asteis-366f5ddd.jpg',
  },
  {
    id: 'client-03',
    label: 'Заказчик лаборатории № 3',
    fileName: 'avgust-ad8dcb57.jpeg',
    targetPath: 'public/images/clients/avgust-ad8dcb57.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/ad/avgust-ad8dcb57.jpeg',
  },
  {
    id: 'client-04',
    label: 'Заказчик лаборатории № 4',
    fileName: 'bars tehnology1-6ad202ca.jpg',
    targetPath: 'public/images/clients/bars-tehnology1-6ad202ca.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/6a/bars%20tehnology1-6ad202ca.jpg',
  },
  {
    id: 'client-05',
    label: 'Заказчик лаборатории № 5',
    fileName: 'begishevo-091c36f7.jpeg',
    targetPath: 'public/images/clients/begishevo-091c36f7.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/09/begishevo-091c36f7.jpeg',
  },
  {
    id: 'client-06',
    label: 'Заказчик лаборатории № 6',
    fileName: 'elastokam1-0b639034.jpg',
    targetPath: 'public/images/clients/elastokam1-0b639034.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/0b/elastokam1-0b639034.jpg',
  },
  {
    id: 'client-07',
    label: 'Заказчик лаборатории № 7',
    fileName: 'gazprom 1-e8662df2.jpg',
    targetPath: 'public/images/clients/gazprom-1-e8662df2.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/e8/gazprom%201-e8662df2.jpg',
  },
  {
    id: 'client-08',
    label: 'Заказчик лаборатории № 8',
    fileName: 'himtrast1-ad9e819d.jpg',
    targetPath: 'public/images/clients/himtrast1-ad9e819d.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/ad/himtrast1-ad9e819d.jpg',
  },
  {
    id: 'client-09',
    label: 'Заказчик лаборатории № 9',
    fileName: 'kamaz1-b0454979.jpg',
    targetPath: 'public/images/clients/kamaz1-b0454979.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/b0/kamaz1-b0454979.jpg',
  },
  {
    id: 'client-10',
    label: 'Заказчик лаборатории № 10',
    fileName: 'kamgesenergostroi-2c8da9cd.jpeg',
    targetPath: 'public/images/clients/kamgesenergostroi-2c8da9cd.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/2c/kamgesenergostroi-2c8da9cd.jpeg',
  },
  {
    id: 'client-11',
    label: 'Заказчик лаборатории № 11',
    fileName: 'kamgesziab-94ac80cc.jpeg',
    targetPath: 'public/images/clients/kamgesziab-94ac80cc.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/94/kamgesziab-94ac80cc.jpeg',
  },
  {
    id: 'client-12',
    label: 'Заказчик лаборатории № 12',
    fileName: 'mendeleevskazot1-7dcd2cc1.jpg',
    targetPath: 'public/images/clients/mendeleevskazot1-7dcd2cc1.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/7d/mendeleevskazot1-7dcd2cc1.jpg',
  },
  {
    id: 'client-13',
    label: 'Заказчик лаборатории № 13',
    fileName: 'pek 1-a2f4a0da.jpg',
    targetPath: 'public/images/clients/pek-1-a2f4a0da.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/a2/pek%201-a2f4a0da.jpg',
  },
  {
    id: 'client-14',
    label: 'Заказчик лаборатории № 14',
    fileName: 'petrolain1-bce64acc.jpg',
    targetPath: 'public/images/clients/petrolain1-bce64acc.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/bc/petrolain1-bce64acc.jpg',
  },
  {
    id: 'client-15',
    label: 'Заказчик лаборатории № 15',
    fileName: 'rosla-b47fed87.jpeg',
    targetPath: 'public/images/clients/rosla-b47fed87.jpeg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/b4/rosla-b47fed87.jpeg',
  },
  {
    id: 'client-16',
    label: 'Заказчик лаборатории № 16',
    fileName: 'sov-nknh1-3d4eaadb.jpg',
    targetPath: 'public/images/clients/sov-nknh1-3d4eaadb.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/3d/sov-nknh1-3d4eaadb.jpg',
  },
  {
    id: 'client-17',
    label: 'Заказчик лаборатории № 17',
    fileName: 'stm-servis1-9de388d5.jpg',
    targetPath: 'public/images/clients/stm-servis1-9de388d5.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/9d/stm-servis1-9de388d5.jpg',
  },
  {
    id: 'client-18',
    label: 'Заказчик лаборатории № 18',
    fileName: 'tatprof 1-c4405955.jpg',
    targetPath: 'public/images/clients/tatprof-1-c4405955.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/c4/tatprof%201-c4405955.jpg',
  },
  {
    id: 'client-19',
    label: 'Заказчик лаборатории № 19',
    fileName: 'transneft1-2aa9f869.jpg',
    targetPath: 'public/images/clients/transneft1-2aa9f869.jpg',
    sourceUrl: 'https://altera-lab.ru/media/yootheme/cache/2a/transneft1-2aa9f869.jpg',
  },
  {
    id: 'client-20',
    label: 'Заказчик лаборатории № 20',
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
    photoPrimarySourceUrl:
      'https://altera-lab.ru/media/yootheme/cache/e8/irisova_yulia_ivanovna-e81644a4.jpg',
    photoAltSourceUrl:
      'https://altera-lab.ru/media/yootheme/cache/09/irisova_yulia_ivanovna-097e2bee.jpg',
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
    photoPrimarySourceUrl:
      'https://altera-lab.ru/media/yootheme/cache/e2/bilyalova_regina_renatovna-e20f4a04.jpg',
    photoAltSourceUrl:
      'https://altera-lab.ru/media/yootheme/cache/0e/bilyalova_regina_renatovna-0eba9f95.jpg',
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
    photoPrimarySourceUrl:
      'https://altera-lab.ru/media/yootheme/cache/b4/garaeva_gulnara_radikovna-b44bb4a0.jpg',
    photoAltSourceUrl:
      'https://altera-lab.ru/media/yootheme/cache/7d/garaeva_gulnara_radikovna-7d30b0e9.jpg',
  },
];

export const APPLICATION_ATTACHMENTS = [
  {
    title: 'Форма заявка на оказание услуг по лабораторным исследованиям',
    subtitle: 'Заявка на оказание услуг по лабораторным исследованиям (шаблон Microsoft Word)',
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
  title: 'Анкета оценки удовлетворенности заказчика услугами испытательной лаборатории',
  fileLabel: 'Скачать .docx (15 Кб)',
  sourceUrl: 'https://altera-lab.ru/images/doc/word/anketa_udovletvorennosti_zakazchika.docx',
  localFile: 'public/images/doc/word/anketa_udovletvorennosti_zakazchika.docx',
} as const;
