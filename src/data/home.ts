/**
 * Home page image + service-group data for the 2026-11 redesign.
 *
 * All photographic assets here are AI-generated atmosphere images.
 * They illustrate the *objects the laboratory tests* (air, water, soil,
 * physical factors, living test organisms) and are never captioned as
 * photographs of this laboratory, its staff, its equipment or its work.
 * See IMAGE_MANIFEST.md — every file is marked "demo only".
 *
 * Native pixel sizes are recorded so nothing is ever upscaled:
 * the generator returns 1408×768 (1600×768 capped) and 768×1376 for the
 * portrait hero; display boxes are sized to those limits.
 */

export interface HomeImage {
  id: string;
  /** Native width of the largest generated derivative. */
  width: number;
  height: number;
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
  sizes: string;
  alt: string;
}

export const HOME_IMAGES: Record<string, HomeImage> = {
  hero: {
    id: 'hero',
    width: 1408,
    height: 597,
    avifSrcSet:
      '/media/home/hero-640.avif 640w, /media/home/hero-960.avif 960w, /media/home/hero-1280.avif 1280w, /media/home/hero-1408.avif 1408w',
    webpSrcSet:
      '/media/home/hero-640.webp 640w, /media/home/hero-960.webp 960w, /media/home/hero-1280.webp 1280w, /media/home/hero-1408.webp 1408w',
    fallbackSrc: '/media/home/hero-1280.webp',
    sizes: '100vw',
    alt: 'Тихое озеро в пасмурный день: тёмная вода, полоса камыша и лес в тумане на дальнем берегу.',
  },
  heroMobile: {
    id: 'hero-mobile',
    width: 768,
    height: 1376,
    avifSrcSet: '/media/home/hero-mobile-480.avif 480w, /media/home/hero-mobile-768.avif 768w',
    webpSrcSet: '/media/home/hero-mobile-480.webp 480w, /media/home/hero-mobile-768.webp 768w',
    fallbackSrc: '/media/home/hero-mobile-768.webp',
    sizes: '100vw',
    alt: 'Тихое лесное озеро: камыш на переднем плане, туман над водой и хвойный лес на берегу.',
  },
  air: {
    id: 'air',
    width: 1408,
    height: 768,
    avifSrcSet: '/media/home/air-640.avif 640w, /media/home/air-1000.avif 1000w, /media/home/air-1408.avif 1408w',
    webpSrcSet: '/media/home/air-640.webp 640w, /media/home/air-1000.webp 1000w, /media/home/air-1408.webp 1408w',
    fallbackSrc: '/media/home/air-1000.webp',
    sizes: '(min-width: 1024px) 46vw, 92vw',
    alt: 'Слоистое облачное небо с полосой мягкой дымки над горизонтом.',
  },
  water: {
    id: 'water',
    width: 1408,
    height: 768,
    avifSrcSet: '/media/home/water-640.avif 640w, /media/home/water-1000.avif 1000w, /media/home/water-1408.avif 1408w',
    webpSrcSet: '/media/home/water-640.webp 640w, /media/home/water-1000.webp 1000w, /media/home/water-1408.webp 1408w',
    fallbackSrc: '/media/home/water-1000.webp',
    sizes: '(min-width: 1024px) 46vw, 92vw',
    alt: 'Крупный план поверхности воды с тонкими кругами от капли и отражением пасмурного неба.',
  },
  soil: {
    id: 'soil',
    width: 1408,
    height: 768,
    avifSrcSet: '/media/home/soil-640.avif 640w, /media/home/soil-1000.avif 1000w, /media/home/soil-1408.avif 1408w',
    webpSrcSet: '/media/home/soil-640.webp 640w, /media/home/soil-1000.webp 1000w, /media/home/soil-1408.webp 1408w',
    fallbackSrc: '/media/home/soil-1000.webp',
    sizes: '(min-width: 1024px) 46vw, 92vw',
    alt: 'Разрез грунта: тёмный гумусовый горизонт, плотная бурая глина и светлый минеральный слой.',
  },
  physical: {
    id: 'physical',
    width: 1408,
    height: 768,
    avifSrcSet: '/media/home/physical-640.avif 640w, /media/home/physical-1000.avif 1000w, /media/home/physical-1408.avif 1408w',
    webpSrcSet: '/media/home/physical-640.webp 640w, /media/home/physical-1000.webp 1000w, /media/home/physical-1408.webp 1408w',
    fallbackSrc: '/media/home/physical-1000.webp',
    sizes: '(min-width: 1024px) 46vw, 92vw',
    alt: 'Ветровые волны на влажном песке: параллельные гребни и тени во впадинах.',
  },
  other: {
    id: 'other',
    width: 1408,
    height: 768,
    avifSrcSet: '/media/home/other-640.avif 640w, /media/home/other-1000.avif 1000w, /media/home/other-1408.avif 1408w',
    webpSrcSet: '/media/home/other-640.webp 640w, /media/home/other-1000.webp 1000w, /media/home/other-1408.webp 1408w',
    fallbackSrc: '/media/home/other-1000.webp',
    sizes: '(min-width: 1024px) 46vw, 92vw',
    alt: 'Макро: стебли камыша выходят из тёмной воды, у поверхности — мелкие пузырьки и взвесь.',
  },
  protocols: {
    id: 'protocols',
    width: 1408,
    height: 588,
    avifSrcSet: '/media/home/protocols-640.avif 640w, /media/home/protocols-1000.avif 1000w, /media/home/protocols-1408.avif 1408w',
    webpSrcSet: '/media/home/protocols-640.webp 640w, /media/home/protocols-1000.webp 1000w, /media/home/protocols-1408.webp 1408w',
    fallbackSrc: '/media/home/protocols-1000.webp',
    sizes: '100vw',
    alt: 'Сумеречный вид на заболоченную пойму: тёмная вода, камыш и низкие облака.',
  },
};

export type TestObjectId = 'air' | 'water' | 'soil' | 'physical' | 'other';

export interface TestObjectGroup {
  id: TestObjectId;
  label: string;
  short: string;
  image: keyof typeof HOME_IMAGES;
  /** Verified wording, taken from the laboratory's own service list. */
  intro: string;
  /** Service ids from HOME_SERVICES that belong to this tested object. */
  serviceIds: string[];
}

/**
 * Groups follow the laboratory's own accreditation logic (объекты
 * окружающей и производственной среды). «ГОУ и биотестирование» is a
 * first-class object — not a leftover bucket.
 */
export const TEST_OBJECTS: TestObjectGroup[] = [
  {
    id: 'air',
    label: 'Воздух и выбросы',
    short: 'Атмосфера и промышленные выбросы',
    image: 'air',
    intro:
      'Промышленный контроль выбросов, состав дымовых газов и качество атмосферного воздуха санитарно-защитных зон.',
    serviceIds: ['emissions', 'szz-air'],
  },
  {
    id: 'water',
    label: 'Вода и стоки',
    short: 'Питьевые, природные и сточные воды',
    image: 'water',
    intro:
      'Химический анализ питьевых, природных и сточных вод по 64 показателям области аккредитации.',
    serviceIds: ['water-chem'],
  },
  {
    id: 'soil',
    label: 'Почва и отходы',
    short: 'Почвы, грунты, донные отложения, отходы',
    image: 'soil',
    intro:
      'Загрязнение тяжёлыми металлами и нефтепродуктами, компонентный и морфологический состав отходов, класс опасности.',
    serviceIds: ['soil-waste-chem', 'waste-hazard'],
  },
  {
    id: 'physical',
    label: 'Шум и физические факторы',
    short: 'Шумовой фон и шумовое воздействие',
    image: 'physical',
    intro:
      'Уровни шумового фона санитарно-защитных, жилых и производственных зон, авиационный шум.',
    serviceIds: ['noise'],
  },
  {
    id: 'other',
    label: 'ГОУ и биотестирование',
    short: 'Газоочистные установки и тест-организмы',
    image: 'other',
    intro:
      'Эффективность пылегазовых (газоочистных) установок и определение токсичности воды и почвы с использованием тест-организмов.',
    serviceIds: ['gou', 'toxicity'],
  },
];
