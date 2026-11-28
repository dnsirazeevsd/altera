# ASSETS.md — Перечень файлов и материалов для финальной сборки

> **Правило:** До финальной сборки все ассеты должны находиться локально в репозитории (в папке `assets/` или `public/`). В прототипах направлений используется явная подпись плейсхолдеров без описания содержимого неоткрытых изображений. Пропорции изображений, которые ещё не открывались локально, помечены как **«пропорции не проверены (TODO)»**.

---

## 1. Логотипы и иконка сайта

| Путь-источник (`https://altera-lab.ru...`) | Назначение | Куда положить в проекте | Пропорции / примечания |
| --- | --- | --- | --- |
| `/images/logo_color.svg` | Основной цветной логотип для шапки | `public/images/logo_color.svg` | Векторный SVG; пропорции проверить после загрузки |
| `/images/logo_color_kolba.svg` | Логотип с колбой (Hero на `/`) | `public/images/logo_color_kolba.svg` | Векторный SVG; пропорции проверить после загрузки |
| `/images/logo_footer_white.svg` | Белый логотип для тёмного подвала | `public/images/logo_footer_white.svg` | Векторный SVG; пропорции проверить после загрузки |
| Favicon (путь уточнить из `<head>` raw HTML) | Иконка вкладки браузера (`favicon.ico` / `.svg` / `.png`) | `public/favicon.*` | Путь неизвестен, т.к. `<head>` отрезан при извлечении текста |

---

## 2. Фотографии страниц (главная, услуги, руководство)

> *Примечание:* Для файлов из `/media/yootheme/cache/...` требуется по возможности передать оригиналы из `/images/...` большего разрешения (без угадывания URL). Низкоразрешённые реальные фото не растягиваются.

### Главная страница (`/`)
- `/media/yootheme/cache/15/himicheskiy-analiz-vozduha-15fbc4a0.jpg` → `src/assets/photos/himicheskiy-analiz-vozduha.jpg` *(пропорции не проверены — TODO; желательно оригинал)*
- `/media/yootheme/cache/06/zamer_shuma-06f26d7d.jpg` → `src/assets/photos/zamer_shuma.jpg` *(пропорции не проверены — TODO; желательно оригинал)*

### Страница услуг (`/uslugi`)
- `/images/services/water-obj3.jpg` → `src/assets/photos/services/water-obj3.jpg` *(пропорции не проверены — TODO)*
- `/images/services/oblaka.jpg` → `src/assets/photos/services/oblaka.jpg` *(пропорции не проверены — TODO)*
- `/images/services/po.jpeg` → `src/assets/photos/services/po.jpeg` *(пропорции не проверены — TODO)*
- `/images/services/othodi.jpg` → `src/assets/photos/services/othodi.jpg` *(пропорции не проверены — TODO)*
- `/images/services/qrQBsXAy.jpeg` → `src/assets/photos/services/qrQBsXAy.jpeg` *(пропорции не проверены — TODO)*

### Руководство лаборатории (`/about-us/rukovodstvo-laboratorii/*`)
- Ирисова Юлия Ивановна:
  - `/media/yootheme/cache/e8/irisova_yulia_ivanovna-e81644a4.jpg` *(и вариант `09/...-097e2bee.jpg` / оригинал)* → `src/assets/team/irisova.jpg` *(пропорции TODO)*
  - Встроенное base64-изображение на `id=8` (извлечь из raw HTML или подтвердить необходимость)
- Билялова Регина Ренатовна:
  - `/media/yootheme/cache/e2/bilyalova_regina_renatovna-e20f4a04.jpg` *(и вариант `0e/...-0eba9f95.jpg` / оригинал)* → `src/assets/team/bilyalova.jpg` *(пропорции TODO)*
  - Встроенное base64-изображение на `id=9`
- Гараева Гульнара Радиковна:
  - `/media/yootheme/cache/b4/garaeva_gulnara_radikovna-b44bb4a0.jpg` *(и вариант `7d/...-7d30b0e9.jpg` / оригинал)* → `src/assets/team/garaeva.jpg` *(пропорции TODO)*
  - Встроенное base64-изображение на `id=10`

---

## 3. Документы аккредитации и формы заявок (изображения, PDF, DOCX)

### Сканы / изображения документов (полноразмерные)
- `/images/doc/Attestat_RA.RU.21NE76_10.07.2025.png` → `public/images/doc/Attestat_RA.RU.21NE76_10.07.2025.png` *(пропорции не проверены — TODO)*
- `/images/doc/Prilozhenie_RA.RU.21NE76_10.07.2024.png` → `public/images/doc/Prilozhenie_RA.RU.21NE76_10.07.2024.png` *(пропорции не проверены — TODO)*
- `/images/doc/oa_23.02.2026.jpg` → `public/images/doc/oa_23.02.2026.jpg` *(пропорции и содержимое не проверены — TODO: открыть после загрузки и подтвердить подпись)*

*(Опционально превью из cache: `Attestat_...-85eed9c0.png`, `Attestat_...-cb4c5ffe.png`, `Prilozhenie_...-3afcc761.png`, `oa_23.02.2026-409e4b5d.jpg`, `oa_23.02.2026-beb4c7a2.jpg`, хотя в статическом Astro-сайте превью лучше генерировать локально из полноразмерных исходников).*

### PDF и DOCX файлы (имена файлов сохраняем)
- `/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf` → `public/images/doc/pdf/RA.RU.21HE76_10.07.2024.pdf`
- `/images/doc/pdf/oa_23.02.2026.pdf` → `public/images/doc/pdf/oa_23.02.2026.pdf`
- `/images/doc/pdf/prilozhenie_1_k_zayavke.pdf` → `public/images/doc/pdf/prilozhenie_1_k_zayavke.pdf`
- `/images/doc/word/shablon_zayavki_altera_new.docx` → `public/images/doc/word/shablon_zayavki_altera_new.docx`
- `/images/doc/word/anketa_udovletvorennosti_zakazchika.docx` → `public/images/doc/word/anketa_udovletvorennosti_zakazchika.docx`

---

## 4. Логотипы клиентов («Нам доверяют» — все 20 файлов)

Перенести в `public/images/clients/` (предпочтительно оригиналы без `-cache`, либо сами файлы кеша). Названия для `alt` необходимо подтвердить после просмотра изображений:

1. `/media/yootheme/cache/5f/agrosila%201-5fbb5594.jpg`
2. `/media/yootheme/cache/36/asteis-366f5ddd.jpg`
3. `/media/yootheme/cache/ad/avgust-ad8dcb57.jpeg`
4. `/media/yootheme/cache/6a/bars%20tehnology1-6ad202ca.jpg`
5. `/media/yootheme/cache/09/begishevo-091c36f7.jpeg`
6. `/media/yootheme/cache/0b/elastokam1-0b639034.jpg`
7. `/media/yootheme/cache/e8/gazprom%201-e8662df2.jpg`
8. `/media/yootheme/cache/ad/himtrast1-ad9e819d.jpg`
9. `/media/yootheme/cache/b0/kamaz1-b0454979.jpg`
10. `/media/yootheme/cache/2c/kamgesenergostroi-2c8da9cd.jpeg`
11. `/media/yootheme/cache/94/kamgesziab-94ac80cc.jpeg`
12. `/media/yootheme/cache/7d/mendeleevskazot1-7dcd2cc1.jpg`
13. `/media/yootheme/cache/a2/pek%201-a2f4a0da.jpg`
14. `/media/yootheme/cache/bc/petrolain1-bce64acc.jpg`
15. `/media/yootheme/cache/b4/rosla-b47fed87.jpeg`
16. `/media/yootheme/cache/3d/sov-nknh1-3d4eaadb.jpg`
17. `/media/yootheme/cache/9d/stm-servis1-9de388d5.jpg`
18. `/media/yootheme/cache/c4/tatprof%201-c4405955.jpg`
19. `/media/yootheme/cache/2a/transneft1-2aa9f869.jpg`
20. `/media/yootheme/cache/3e/zavod%20tehnokam-3eeedeb0.jpeg`

*(Пропорции всех 20 логотипов не проверены — TODO.)*

---

## 5. Сырые HTML-фрагменты (нужны до этапа 4–5)

1. Полный HTML `<footer>` (включая точный текст дисклеймера и ссылку на Политику ПДн).
2. Полный HTML `<header>` и `<head>` (favicon, точные мета-теги, скрипт Яндекс.Метрики `100852790`).
3. HTML тегов `<form>` на `/forma-zayavki`, `/zhaloby`, `/otzyvy` (`action`, `method`, `name`, `accept`, `required`, защита от спама).
4. HTML страниц руководства (`id=8,9,10`) для извлечения 3 встроенных base64-изображений.
