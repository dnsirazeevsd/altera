# Карта 301-редиректов и настройки сервера

Для сохранения индексации и старых ссылок со старой Joomla-версии `altera-lab.ru` подготовлены готовые файлы и правила:

- `public/_redirects` — для Cloudflare Pages / Netlify и совместимых статических хостингов.
- `public/.htaccess` — для Apache (в т.ч. большинства российских виртуальных хостингов: Reg.ru, Timeweb, Beget и др.).

## Пример конфигурации для Nginx

```nginx
# Внутри блока server { ... } для altera-lab.ru:
location = /about-us {
    return 301 /;
}
location = /about-us/ {
    return 301 /;
}
location = /kontakty {
    return 301 /#contacts;
}

# Редиректы старых query-URL Joomla (?view=article&id=...)
if ($args ~* "(^|&)view=article(&|$).*id=1(:|&|$)") {
    return 301 /;
}
if ($args ~* "(^|&)view=article(&|$).*id=2(:|&|$)") {
    return 301 /uslugi;
}
if ($args ~* "(^|&)view=article(&|$).*id=3(:|&|$)") {
    return 301 /politika-obrabotki-personalnykh-dannykh;
}
if ($args ~* "(^|&)view=article(&|$).*id=4(:|&|$)") {
    return 301 /forma-zayavki;
}
if ($args ~* "(^|&)view=article(&|$).*id=5(:|&|$)") {
    return 301 /zhaloby;
}
if ($args ~* "(^|&)view=article(&|$).*id=6(:|&|$)") {
    return 301 /otzyvy;
}
if ($args ~* "(^|&)view=article(&|$).*id=7(:|&|$)") {
    return 301 /about-us/attestat-akkreditatsii;
}
if ($args ~* "(^|&)view=article(&|$).*id=8(:|&|$)") {
    return 301 /about-us/rukovodstvo-laboratorii/irisova-yuliya-ivanovna;
}
if ($args ~* "(^|&)view=article(&|$).*id=9(:|&|$)") {
    return 301 /about-us/rukovodstvo-laboratorii/bilyalova-regina-renatovna;
}
if ($args ~* "(^|&)view=article(&|$).*id=10(:|&|$)") {
    return 301 /about-us/rukovodstvo-laboratorii/garaeva-gulnara-radikovna;
}

error_page 404 /404.html;
```

Кроме серверных правил, на главной странице (`/`) и в страницах-алиасах (`/about-us/`, `/kontakty/`) предусмотрены резервные переходы на случай размещения на хостинге без поддержки серверных редиректов.
