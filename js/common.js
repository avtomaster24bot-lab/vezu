/* ВЕЗУ — общие функции: кодирование визитки, языки, темы, WhatsApp, геолокация, QR, vCard, PWA */
(function () {
  'use strict';

  // Номер WhatsApp для заявок с главной страницы (только цифры).
  var SITE_PHONE = '77714105797';

  var SERVICES = ['Переезды', 'Стройматериалы', 'Мебель', 'Вывоз мусора', 'Грузчики', 'Бытовая техника', 'Межгород', 'Мелкий груз'];
  var CAPACITY = ['0,5 т', '1 т', '1,5 т', '2 т', '3 т'];
  var EXTRAS = ['ex_loaders', 'ex_tent', 'ex_straps'];        // биты 0–2
  var PAYMENTS = ['pay_cash', 'pay_kaspi', 'pay_card'];       // биты 3–5
  var THEMES = ['Аврора', 'Лагуна', 'Закат', 'Неон', 'Хром'];

  var DEMO = { n: 'Имя Водителя', p: '77000000000', c: 'Газель', w: '1,5 т', t: 'Алматы', s: '01234', m: 'Пример визитки — данные вымышленные',
    pr: '8000', pu: 0, hs: 8, he: 22, z: 'Весь город и пригороды', f: 1 | 4 | 8 | 16, x: 1 };

  // ---------- языки (на визитке: рус / қаз) ----------
  var I18N = {
    ru: {
      tag: 'Грузоперевозки до 3 т', demo: 'Пример', upto: 'до {0}', your_name: 'Ваше имя', driver: 'Водитель', ph_meta: 'Машина · до 1,5 т · Город',
      wa: 'Написать в WhatsApp', call: 'Позвонить', contact: 'В контакты', tg: 'Telegram',
      order: 'Быстрый заказ', order_sub: 'Заполните — сообщение уйдёт водителю в WhatsApp.', what: 'Что везём?', from: 'Откуда', to: 'Куда', price: 'Ваша цена',
      when_now: 'Сейчас', when_today: 'Сегодня', when_tomorrow: 'Завтра', when_week: 'На этой неделе', when_any: 'Договоримся',
      q_move: 'Переезд', q_build: 'Стройматериалы', q_furn: 'Мебель', q_trash: 'Вывоз мусора',
      send: 'Отправить заказ', qr_t: 'QR этой визитки', qr_s: 'Покажите клиенту — он наведёт камеру и откроет визитку.', share: 'Поделиться', copy: 'Копировать',
      made: 'Вы водитель? <b>Создайте такую визитку бесплатно →</b>', edit: 'Редактировать визитку', install: 'Установить на телефон',
      open_now: 'Сейчас работает', closed_now: 'Сейчас не работает', h24: 'Круглосуточно', from_h: 'с {0}',
      price_from: 'от {0}', per_trip: 'поездка', per_hour: 'час',
      zones: 'Районы', pay: 'Оплата', extras: 'Есть', ex_loaders: 'Грузчики', ex_tent: 'Тент', ex_straps: 'Ремни', pay_cash: 'Наличные', pay_kaspi: 'Kaspi перевод', pay_card: 'Безнал',
      svc: SERVICES,
      copied: 'Ссылка скопирована', num_copied: 'Номер скопирован: {0}', need_what: 'Укажите хотя бы, что и куда везём',
      geo_btn: 'Где я', geo_aria: 'Определить, где я', geo_busy: 'Ищу…', geo_ok: '📍 Точка сохранена — водитель получит ссылку на карту.', geo_map: 'На карте',
      geo_e1: 'Доступ к геопозиции запрещён. Разрешите его: нажмите на значок слева от адреса сайта (замок или «ⓘ») → «Разрешения» → «Геоданные» → «Разрешить» и снова нажмите «Где я». На iPhone: Настройки → Конфиденциальность → Службы геолокации → включите их и разрешите для Safari/браузера.',
      geo_e2: 'Не удалось определить, где вы. Включите геолокацию (GPS) на телефоне и попробуйте ещё раз — или впишите адрес вручную.',
      geo_e3: 'Телефон слишком долго искал вас. Попробуйте ещё раз (лучше у окна или на улице) — или впишите адрес вручную.',
      geo_e0: 'Этот браузер не умеет определять местоположение. Впишите адрес вручную.',
      wah_inapp: '<b>Если WhatsApp не открылся</b> — нажмите <b>⋮</b> (или «…») вверху и выберите «Открыть в браузере».',
      wah_plain: '<b>Если WhatsApp не открылся</b> — нажмите «Открыть WhatsApp» ещё раз или скопируйте номер.',
      wah_open: 'Открыть WhatsApp', wah_copy: 'Скопировать номер', wah_web: 'Через сайт WhatsApp', wah_aria: 'WhatsApp не открылся', close: 'Закрыть',
      ios_install: 'На iPhone: нажмите «Поделиться» внизу экрана → «На экран „Домой“».',
      inst_t: 'Установить ВЕЗУ на телефон', inst_done: 'Готово! Иконка ВЕЗУ появилась на главном экране.',
      inst_android: '<ol class="inst"><li>Откройте сайт в <b>Chrome</b> (не в Яндексе, Opera, Telegram или WhatsApp).</li><li>Нажмите <b>⋮</b> вверху справа и выберите <b>«Установить приложение»</b>.</li><li>Подтвердите <b>«Установить»</b> — на экране появится иконка ВЕЗУ без значка браузера.</li></ol><p class="fine">Если пункта «Установить приложение» нет: удалите старый ярлык ВЕЗУ, обновите страницу и попробуйте снова.</p>',
      inst_ios: '<ol class="inst"><li>Откройте сайт в <b>Safari</b>.</li><li>Нажмите <b>«Поделиться»</b> (квадрат со стрелкой) внизу экрана.</li><li>Выберите <b>«На экран „Домой“»</b> → <b>«Добавить»</b>.</li></ol>',
      inst_inapp: '<ol class="inst"><li>Сайт открыт внутри Telegram, WhatsApp или другого приложения — отсюда ставится только ярлык, не настоящее приложение.</li><li>Нажмите <b>«Открыть в Chrome»</b> ниже.</li><li>В Chrome: <b>⋮</b> → <b>«Установить приложение»</b>.</li></ol>',
      inst_other: '<ol class="inst"><li>В этом браузере ВЕЗУ ставится только как ярлык со значком браузера.</li><li>Настоящее приложение (без значка браузера) ставится в <b>Chrome</b> или Samsung Internet.</li><li>Откройте сайт в Chrome, затем <b>⋮</b> → <b>«Установить приложение»</b>.</li></ol>',
      inst_desktop: '<ol class="inst"><li>В Chrome или Edge нажмите значок установки в адресной строке справа или меню <b>⋮</b> → <b>«Установить ВЕЗУ»</b>.</li><li>На телефоне откройте этот адрес в <b>Chrome</b> (Android) и нажмите <b>⋮</b> → <b>«Установить приложение»</b>.</li></ol>',
      inst_why: 'После установки иконка ВЕЗУ на главном экране открывает приложение целиком, без рамки браузера, и работает даже без интернета.',
      inst_chrome: 'Открыть в Chrome',
      inst_bar: 'Чтобы установить как приложение, откройте сайт в Chrome.',
      nf_t: 'Визитка не найдена', nf_s: 'Похоже, ссылка обрезана или скопирована не полностью. Попросите водителя прислать её ещё раз.', nf_new: 'Создать свою визитку', nf_home: 'На главную',
      sub_card: 'визитка водителя', qr_aria: 'QR-код визитки', details: 'Подробнее', made_by: 'Сделано на ВЕЗУ — сделай свою визитку', wa_short: 'WhatsApp', qr: 'QR-код', save: 'В контакты', why_geo: 'Что это?'
    },
    kk: {
      tag: '3 т дейін жүк тасымалы', demo: 'Үлгі', upto: '{0} дейін', your_name: 'Атыңыз', driver: 'Жүргізуші', ph_meta: 'Көлік · 1,5 т дейін · Қала',
      wa: 'WhatsApp-қа жазу', call: 'Қоңырау шалу', contact: 'Контактілерге', tg: 'Telegram',
      order: 'Жылдам тапсырыс', order_sub: 'Толтырыңыз — хабарлама жүргізушіге WhatsApp арқылы жетеді.', what: 'Не тасимыз?', from: 'Қайдан', to: 'Қайда', price: 'Бағаңыз',
      when_now: 'Қазір', when_today: 'Бүгін', when_tomorrow: 'Ертең', when_week: 'Осы аптада', when_any: 'Келісеміз',
      q_move: 'Көшу', q_build: 'Құрылыс материалдары', q_furn: 'Жиһаз', q_trash: 'Қоқыс шығару',
      send: 'Тапсырыс жіберу', qr_t: 'Визитканың QR-коды', qr_s: 'Клиентке көрсетіңіз — ол камераны бағыттап, визитканы ашады.', share: 'Бөлісу', copy: 'Көшіру',
      made: 'Жүргізушісіз бе? <b>Осындай визитканы тегін жасаңыз →</b>', edit: 'Визитканы өзгерту', install: 'Телефонға орнату',
      open_now: 'Қазір жұмыс істейді', closed_now: 'Қазір жұмыс істемейді', h24: 'Тәулік бойы', from_h: '{0} бастап',
      price_from: '{0} бастап', per_trip: 'рейс', per_hour: 'сағат',
      zones: 'Аудандар', pay: 'Төлем', extras: 'Бар', ex_loaders: 'Жүк тиеушілер', ex_tent: 'Тент', ex_straps: 'Белдіктер', pay_cash: 'Қолма-қол', pay_kaspi: 'Kaspi аударым', pay_card: 'Қолма-қолсыз',
      svc: ['Көшу', 'Құрылыс материалдары', 'Жиһаз', 'Қоқыс шығару', 'Жүк тиеушілер', 'Тұрмыстық техника', 'Қалааралық', 'Ұсақ жүк'],
      copied: 'Сілтеме көшірілді', num_copied: 'Нөмір көшірілді: {0}', need_what: 'Кем дегенде не және қайда тасымалдайтынын жазыңыз',
      geo_btn: 'Орным', geo_aria: 'Орнымды анықтау', geo_busy: 'Іздеуде…', geo_ok: '📍 Нүкте сақталды — жүргізуші картаға сілтеме алады.', geo_map: 'Картада',
      geo_e1: 'Геолокацияға рұқсат жоқ. Сайт мекенжайының сол жағындағы белгішені (құлып немесе «ⓘ») басыңыз → «Рұқсаттар» → «Геодеректер» → «Рұқсат ету», содан кейін «Орным» батырмасын қайта басыңыз. iPhone-да: Параметрлер → Құпиялылық → Геолокация қызметтері → қосып, браузерге рұқсат беріңіз.',
      geo_e2: 'Орныңызды анықтау мүмкін болмады. Телефонда геолокацияны (GPS) қосып, қайталап көріңіз — немесе мекенжайды қолмен жазыңыз.',
      geo_e3: 'Телефон орныңызды тым ұзақ іздеді. Қайталап көріңіз (терезе жанында не далада) — немесе мекенжайды қолмен жазыңыз.',
      geo_e0: 'Бұл браузер орынды анықтай алмайды. Мекенжайды қолмен жазыңыз.',
      wah_inapp: '<b>WhatsApp ашылмаса</b> — жоғарыдағы <b>⋮</b> (немесе «…») басып, «Браузерде ашу» таңдаңыз.',
      wah_plain: '<b>WhatsApp ашылмаса</b> — «WhatsApp ашу» батырмасын қайта басыңыз немесе нөмірді көшіріңіз.',
      wah_open: 'WhatsApp ашу', wah_copy: 'Нөмірді көшіру', wah_web: 'WhatsApp сайты арқылы', wah_aria: 'WhatsApp ашылмады', close: 'Жабу',
      ios_install: 'iPhone-да: төмендегі «Бөлісу» батырмасын басыңыз → «Басты экранға».',
      inst_t: 'ВЕЗУ-ды телефонға орнату', inst_done: 'Дайын! ВЕЗУ белгішесі басты экранға шықты.',
      inst_android: '<ol class="inst"><li>Сайтты <b>Chrome</b>-да ашыңыз (Яндекс, Opera, Telegram, WhatsApp емес).</li><li>Жоғарғы оң жақтағы <b>⋮</b> басып, <b>«Қолданбаны орнату»</b> таңдаңыз.</li><li><b>«Орнату»</b> басыңыз — ВЕЗУ белгішесі браузер белгісінсіз шығады.</li></ol><p class="fine">«Қолданбаны орнату» жоқ болса: ескі ВЕЗУ жарлығын өшіріп, бетті жаңартып, қайта көріңіз.</p>',
      inst_ios: '<ol class="inst"><li>Сайтты <b>Safari</b>-де ашыңыз.</li><li>Төмендегі <b>«Бөлісу»</b> батырмасын басыңыз.</li><li><b>«Басты экранға»</b> → <b>«Қосу»</b> таңдаңыз.</li></ol>',
      inst_inapp: '<ol class="inst"><li>Сайт Telegram, WhatsApp немесе басқа қолданба ішінде ашық — мұнда тек жарлық қойылады.</li><li>Төмендегі <b>«Chrome-да ашу»</b> басыңыз.</li><li>Chrome-да: <b>⋮</b> → <b>«Қолданбаны орнату»</b>.</li></ol>',
      inst_other: '<ol class="inst"><li>Бұл браузерде ВЕЗУ тек браузер белгішесі бар жарлық ретінде орнатылады.</li><li>Нағыз қолданба <b>Chrome</b> немесе Samsung Internet-те қойылады.</li><li>Сайтты Chrome-да ашып, <b>⋮</b> → <b>«Қолданбаны орнату»</b> басыңыз.</li></ol>',
      inst_desktop: '<ol class="inst"><li>Chrome не Edge-де мекенжай жолындағы орнату белгішесін немесе <b>⋮</b> → <b>«ВЕЗУ орнату»</b> басыңыз.</li><li>Телефонда бұл мекенжайды <b>Chrome</b> (Android) арқылы ашып, <b>⋮</b> → <b>«Қолданбаны орнату»</b> басыңыз.</li></ol>',
      inst_why: 'Орнатқаннан кейін басты экрандағы ВЕЗУ белгішесі қолданбаны браузер жақтауынсыз ашады және интернетсіз де жұмыс істейді.',
      inst_chrome: 'Chrome-да ашу',
      inst_bar: 'Қолданба ретінде орнату үшін сайтты Chrome-да ашыңыз.',
      nf_t: 'Визитка табылмады', nf_s: 'Сілтеме толық көшірілмеген сияқты. Жүргізушіден оны қайта жіберуін сұраңыз.', nf_new: 'Өз визиткаңызды жасау', nf_home: 'Басты бет',
      sub_card: 'жүргізуші визиткасы', qr_aria: 'Визитканың QR-коды', details: 'Толығырақ', made_by: 'ВЕЗУ-да жасалған — өз визиткаңды жаса', wa_short: 'WhatsApp', qr: 'QR-код', save: 'Контактілерге', why_geo: 'Бұл не?'
    }
  };
  var lang = 'ru';
  function t(key) {
    var s = (I18N[lang] && I18N[lang][key] != null) ? I18N[lang][key] : (I18N.ru[key] != null ? I18N.ru[key] : key);
    for (var i = 1; i < arguments.length; i++) s = String(s).replace('{' + (i - 1) + '}', arguments[i]);
    return s;
  }
  function setLang(l, persist) {
    lang = I18N[l] ? l : 'ru';
    document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';
    if (persist) try { localStorage.setItem('vezu-lang', lang); } catch (e) {}
    applyI18n(document);
  }
  function savedLang() {
    try { var l = localStorage.getItem('vezu-lang'); if (l) return l; } catch (e) {}
    return /^kk/i.test(navigator.language || '') ? 'kk' : 'ru';
  }
  function applyI18n(root) {
    root.querySelectorAll('[data-i18n]').forEach(function (el) { el.innerHTML = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    root.querySelectorAll('.geo-btn:not(.busy) span').forEach(function (el) { el.textContent = t('geo_btn'); });
    root.querySelectorAll('.geo-btn').forEach(function (el) { el.setAttribute('aria-label', t('geo_aria')); });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ---------- кодирование визитки ----------
  function b64urlFromBytes(bytes) {
    var bin = ''; for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function bytesFromB64url(s) {
    s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
    var bin = atob(s), b = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return b;
  }
  // v1 (старые ссылки ?d=…): base64url(JSON)
  function decodeLegacy(code) {
    try { return clean(JSON.parse(new TextDecoder().decode(bytesFromB64url(code)))); } catch (e) { return null; }
  }

  function clean(d) {
    d = d || {};
    var out = {};
    ['n', 'c', 't', 'm', 'z', 'i'].forEach(function (k) { if (d[k]) out[k] = String(d[k]).replace(/\s+/g, ' ').trim().slice(0, k === 'i' ? 300 : 80); });
    if (out.i && !/^https:\/\/[^\s"'<>]+$/i.test(out.i)) delete out.i;
    var p = normPhone(d.p); if (p) out.p = p;
    if (d.w && CAPACITY.indexOf(d.w) >= 0) out.w = d.w;
    if (d.s) { var s = ''; String(d.s).replace(/[^0-7]/g, '').split('').sort().forEach(function (c) { if (s.indexOf(c) < 0) s += c; }); if (s) out.s = s; }
    var pr = String(d.pr || '').replace(/\D/g, '').replace(/^0+/, '').slice(0, 9);
    if (pr) { out.pr = pr; out.pu = +d.pu === 1 ? 1 : 0; }
    var hs = parseInt(d.hs, 10), he = parseInt(d.he, 10);
    if (hs >= 0 && hs <= 24 && he >= 0 && he <= 24 && hs !== he) { out.hs = hs; out.he = he; }
    var tg = String(d.tg || '').trim().replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)?@?/i, '');
    if (/^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(tg)) out.tg = tg;
    var f = parseInt(d.f, 10) & 127; if (f) out.f = f;
    var th = parseInt(d.th, 10); if (th > 0 && th < THEMES.length) out.th = th;
    if (d.x) out.x = 1;
    var rt = String(d.rt || '').replace(/[^0-9,]/g, '').split(',').slice(0, 6).map(function (x) { return x.slice(0, 6); });
    while (rt.length < 6) rt.push('');
    if (rt.join('')) out.rt = rt.join(',');
    return out;
  }

  // v2: компактный бинарный формат + однобайтовая кириллица (+ deflate, если короче)
  var CY = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдежзийклмнопрстуфхцчшщъыьэюя';
  var EX = 'ЁёӘәҒғҚқҢңӨөҰұҮүҺһІі₸«»—–№…';
  function txt(s) {
    var o = [];
    for (var i = 0; i < s.length; i++) {
      var ch = s[i], c = s.charCodeAt(i), k;
      if (c < 128) o.push(c);
      else if ((k = CY.indexOf(ch)) >= 0) o.push(0x80 + k);
      else if ((k = EX.indexOf(ch)) >= 0) o.push(0xC0 + k);
      else o.push(0xFF, c >> 8, c & 255);
    }
    return o;
  }
  function untxt(b) {
    var s = '';
    for (var i = 0; i < b.length; i++) {
      var c = b[i];
      if (c < 128) s += String.fromCharCode(c);
      else if (c < 0xC0) s += CY[c - 0x80];
      else if (c === 0xFF) { s += String.fromCharCode((b[i + 1] << 8) | b[i + 2]); i += 2; }
      else s += EX[c - 0xC0] || '';
    }
    return s;
  }
  function W() { this.b = []; }
  W.prototype.u = function (n) { do { var x = n % 128; n = Math.floor(n / 128); this.b.push(n ? x | 128 : x); } while (n); };
  W.prototype.s = function (str) { var t = txt(str); this.u(t.length); for (var i = 0; i < t.length; i++) this.b.push(t[i]); };
  function R(b, p) { this.b = b; this.p = p || 0; }
  R.prototype.byte = function () { if (this.p >= this.b.length) throw new Error('eof'); return this.b[this.p++]; };
  R.prototype.u = function () { var n = 0, m = 1, x; do { x = this.byte(); n += (x & 127) * m; m *= 128; } while (x & 128); return n; };
  R.prototype.s = function () { var l = this.u(); if (this.p + l > this.b.length) throw new Error('eof'); var v = untxt(this.b.slice(this.p, this.p + l)); this.p += l; return v; };

  function pack(d) {
    var w = new W(), mask = 0, body = new W();
    if (d.p) { mask |= 1; var n = +d.p.slice(1); for (var i = 4; i >= 0; i--) body.b.push(Math.floor(n / Math.pow(256, i)) % 256); }
    if (d.n) { mask |= 2; body.s(d.n); }
    if (d.c) { mask |= 4; body.s(d.c); }
    if (d.w) { mask |= 8; body.b.push(CAPACITY.indexOf(d.w)); }
    if (d.t) { mask |= 16; body.s(d.t); }
    if (d.s) { mask |= 32; var sm = 0; d.s.split('').forEach(function (c) { sm |= 1 << +c; }); body.b.push(sm); }
    if (d.m) { mask |= 64; body.s(d.m); }
    if (d.i) { mask |= 128; body.s(d.i.replace(/^https:\/\//i, '')); }
    if (d.pr) { mask |= 256; body.u(+d.pr); body.b.push(d.pu ? 1 : 0); }
    if (d.hs != null) { mask |= 512; body.b.push(d.hs, d.he); }
    if (d.tg) { mask |= 1024; body.s(d.tg); }
    if (d.z) { mask |= 2048; body.s(d.z); }
    if (d.f) { mask |= 4096; body.b.push(d.f); }
    if (d.th) { mask |= 8192; body.b.push(d.th); }
    if (d.x) mask |= 16384;
    if (d.rt) { mask |= 32768; body.s(d.rt); }
    w.u(mask); return w.b.concat(body.b);
  }
  function unpack(b) {
    var r = new R(b), mask = r.u(), d = {};
    if (mask & 1) { var n = 0; for (var i = 0; i < 5; i++) n = n * 256 + r.byte(); d.p = '7' + ('0000000000' + n).slice(-10); }
    if (mask & 2) d.n = r.s();
    if (mask & 4) d.c = r.s();
    if (mask & 8) d.w = CAPACITY[r.byte()];
    if (mask & 16) d.t = r.s();
    if (mask & 32) { var sm = r.byte(), s = ''; for (var k = 0; k < 8; k++) if (sm & (1 << k)) s += k; d.s = s; }
    if (mask & 64) d.m = r.s();
    if (mask & 128) d.i = 'https://' + r.s();
    if (mask & 256) { d.pr = String(r.u()); d.pu = r.byte(); }
    if (mask & 512) { d.hs = r.byte(); d.he = r.byte(); }
    if (mask & 1024) d.tg = r.s();
    if (mask & 2048) d.z = r.s();
    if (mask & 4096) d.f = r.byte();
    if (mask & 8192) d.th = r.byte();
    if (mask & 16384) d.x = 1;
    if (mask & 32768) d.rt = r.s();
    return d;
  }
  function encodeSync(d) { return b64urlFromBytes([2].concat(pack(clean(d)))); }
  function encode(d) {
    var raw = pack(clean(d)), plain = b64urlFromBytes([2].concat(raw));
    if (!window.CompressionStream) return Promise.resolve(plain);
    try {
      var cs = new CompressionStream('deflate-raw'), wr = cs.writable.getWriter();
      wr.write(new Uint8Array(raw)); wr.close();
      return new Response(cs.readable).arrayBuffer().then(function (buf) {
        var hd = new W(); hd.b.push(3); hd.u(raw.length);
        var z = b64urlFromBytes(hd.b.concat(Array.prototype.slice.call(new Uint8Array(buf))));
        return z.length < plain.length ? z : plain;
      }, function () { return plain; });
    } catch (e) { return Promise.resolve(plain); }
  }
  function decode(code) {
    try {
      var b = bytesFromB64url(code);
      if (b[0] === 2) return clean(unpack(b.slice(1)));
      if (b[0] === 3) {
        var r = new R(b, 1), len = r.u(), out = new Uint8Array(len);
        window.tinyInflate(b.slice(r.p), out);
        return clean(unpack(out));
      }
    } catch (e) {}
    return null;
  }
  // Данные визитки из адреса страницы: ?demo, ?c=… (новый формат) или ?d=… (старые ссылки)
  function readCard(search) {
    var q = new URLSearchParams(search == null ? location.search : search);
    if (q.has('demo')) return Object.assign({}, DEMO);
    if (q.get('c')) return decode(q.get('c'));
    if (q.get('d')) return decodeLegacy(q.get('d'));
    return null;
  }

  function baseUrl() { return location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, ''); }
  function cardUrl(d) { return d && d.x ? baseUrl() + 'card.html?demo' : baseUrl() + 'card.html?c=' + encodeSync(d); }
  function cardUrlAsync(d) {
    if (d && d.x) return Promise.resolve(baseUrl() + 'card.html?demo');
    return encode(d).then(function (c) { return baseUrl() + 'card.html?c=' + c; });
  }
  function editUrl(d) {
    if (d && d.x) { var x = Object.assign({}, d); delete x.x; return encode(x).then(function (c) { return baseUrl() + 'new.html?c=' + c; }); }
    return encode(d).then(function (c) { return baseUrl() + 'new.html?c=' + c; });
  }

  function normPhone(p) {
    var d = String(p || '').replace(/\D/g, '');
    if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1);
    if (d.length === 10) d = '7' + d;
    return /^7\d{10}$/.test(d) ? d : '';
  }
  function fmtPhone(d) {
    d = normPhone(d); if (!d) return '';
    return '+7 ' + d.slice(1, 4) + ' ' + d.slice(4, 7) + ' ' + d.slice(7, 9) + ' ' + d.slice(9, 11);
  }
  function waLink(phone, text) {
    var p = normPhone(phone);
    return 'https://wa.me/' + p + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  // ---------- WhatsApp: открываем приложение напрямую на мобильных (в т.ч. из Telegram/Instagram) ----------
  var UA = navigator.userAgent || '';
  var IS_ANDROID = /Android/i.test(UA);
  var IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var IS_MOBILE = IS_ANDROID || IS_IOS;
  function inAppBrowser() {
    return !!(window.TelegramWebviewProxy || window.TelegramWebview || window.TelegramWebviewProxyProto ||
      /Telegram|FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|MicroMessenger|VKClient|OKApp|; wv\)/i.test(UA));
  }
  function isWebApkBrowser() {
    if (!IS_ANDROID || inAppBrowser()) return false;
    if (/SamsungBrowser/i.test(UA)) return true;
    if (/YaBrowser|YaApp|YaSearch|OPR\/|Opera|EdgA|Edg\/|UCBrowser|MiuiBrowser|Mint Browser|HeyTap|Brave|DuckDuckGo|Puffin|Focus/i.test(UA)) return false;
    return /Chrome\//i.test(UA);
  }
  function appStartUrl() {
    try { return new URL('app.html', document.baseURI || (location.origin + location.pathname.replace(/[^/]*$/, ''))).href; }
    catch (e) { return location.origin + '/vezu/app.html'; }
  }
  function chromeIntent(url) {
    var href = url || appStartUrl(), u;
    try { u = new URL(href, location.href); } catch (e) { u = location; }
    var path = u.host + u.pathname + u.search + u.hash;
    return 'intent://' + path + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(u.href) + ';end';
  }
  function waQuery(phone, text) {
    var p = normPhone(phone), q = [];
    if (p) q.push('phone=' + p);
    if (text) q.push('text=' + encodeURIComponent(text));
    return q.join('&');
  }
  function waApp(phone, text) { return 'whatsapp://send?' + waQuery(phone, text); }
  function waApi(phone, text) { return 'https://api.whatsapp.com/send?' + waQuery(phone, text); }
  function waIntent(phone, text) {
    return 'intent://send?' + waQuery(phone, text) + '#Intent;scheme=whatsapp;S.browser_fallback_url=' + encodeURIComponent(waApi(phone, text)) + ';end';
  }
  function waHref(phone, text) {
    if (IS_ANDROID) return waIntent(phone, text);
    if (IS_IOS) return waApp(phone, text);
    return waLink(phone, text);
  }
  function nav(u) { VEZU._nav(u); }
  var waTimer = null;
  // Вызывать только из обработчика нажатия (жест пользователя)
  function openWA(phone, text) {
    if (!IS_MOBILE) { window.open(waLink(phone, text), '_blank', 'noopener'); return; }
    hideWaHint();
    var left = false, mark = function () { left = true; };
    document.addEventListener('visibilitychange', function h() { if (document.hidden) mark(); document.removeEventListener('visibilitychange', h); });
    window.addEventListener('pagehide', mark, { once: true });
    window.addEventListener('blur', mark, { once: true });
    nav(waHref(phone, text));
    clearTimeout(waTimer);
    waTimer = setTimeout(function () {
      if (left || document.hidden) return;
      if (inAppBrowser() || IS_ANDROID) showWaHint(phone, text);
      else nav(waApi(phone, text));
    }, IS_ANDROID ? 1800 : 2000);
  }
  function hideWaHint() { var h = document.querySelector('.wa-hint'); if (h) h.remove(); }
  function showWaHint(phone, text) {
    hideWaHint();
    var p = normPhone(phone);
    var h = document.createElement('div'); h.className = 'wa-hint'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-label', t('wah_aria'));
    h.innerHTML = '<button type="button" class="wa-x" aria-label="' + esc(t('close')) + '">×</button>' +
      '<p>' + (inAppBrowser() ? t('wah_inapp') : t('wah_plain')) + '</p>' +
      '<div class="wa-hint-btns">' +
      '<a class="btn btn-wa btn-sm" data-act="retry" href="' + esc(waApp(phone, text)) + '">' + esc(t('wah_open')) + '</a>' +
      (p ? '<button type="button" class="btn btn-glass btn-sm" data-act="copy">' + esc(t('wah_copy')) + '</button>' : '') +
      '<a class="btn btn-glass btn-sm" data-act="web" href="' + esc(waApi(phone, text)) + '">' + esc(t('wah_web')) + '</a>' +
      '</div>';
    document.body.appendChild(h);
    h.querySelector('.wa-x').addEventListener('click', hideWaHint);
    var cp = h.querySelector('[data-act=copy]');
    if (cp) cp.addEventListener('click', function () { copy('+' + p, t('num_copied', fmtPhone(p))); });
    h.querySelector('[data-act=retry]').addEventListener('click', function (e) { e.preventDefault(); nav(waApp(phone, text)); });
  }
  // Привязать <a> к WhatsApp: рабочий href + открытие приложения по нажатию
  function bindWaLink(a, phone, text) {
    a.href = waHref(phone, text);
    if (IS_MOBILE) a.removeAttribute('target');
    a.addEventListener('click', function (e) { if (IS_MOBILE) { e.preventDefault(); openWA(phone, text); } });
  }

  function fmtNum(v) { var n = String(v || '').replace(/\D/g, ''); return n ? Number(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') : ''; }
  function fmtPrice(v) { var n = fmtNum(v); return n ? n + ' ₸' : ''; }

  // Тип груза (поле cargo в заказе)
  var CARGO = { move: 'Переезд / мебель', appliance: 'Бытовая техника', build: 'Стройматериалы', trash: 'Вывоз мусора', other: 'Другое' };
  function cargoLabel(k) { return CARGO[k] || ''; }
  function orderText(o, toName) {
    var lines = [toName ? 'Здравствуйте, ' + String(toName).split(' ')[0] + '! Нужна перевозка.' : 'Здравствуйте! Нужна грузоперевозка.'];
    if (o.city) lines.push('Город: ' + o.city);
    if (o.from) lines.push('Откуда: ' + o.from);
    if (o.geo) {
      lines.push('Точка на карте (2ГИС): ' + gisLink(o.geo));
      lines.push('Google Maps: ' + gmapsLink(o.geo));
    }
    if (o.to) lines.push('Куда: ' + o.to);
    if (o.cargo && CARGO[o.cargo]) lines.push('Тип груза: ' + CARGO[o.cargo]);
    if (o.what) lines.push('Что везём: ' + o.what);
    if (o.when) lines.push('Когда: ' + o.when);
    if (o.price) lines.push('Моя цена: ' + fmtPrice(o.price));
    if (o.calc && window.VEZU_CALC) lines = lines.concat(window.VEZU_CALC.lines(o.calc));
    if (o.note) lines.push(o.note);
    return lines.join('\n');
  }

  function gisLink(g) { return 'https://2gis.kz/geo/' + g.lon.toFixed(6) + ',' + g.lat.toFixed(6); }

  // ---------- города Казахстана (заказ и визитка водителя) ----------
  var CITIES = ['Караганда', 'Алматы', 'Астана', 'Шымкент', 'Актобе', 'Тараз', 'Павлодар', 'Усть-Каменогорск', 'Семей', 'Атырау', 'Костанай', 'Кызылорда', 'Уральск', 'Петропавловск', 'Актау', 'Туркестан', 'Кокшетау', 'Талдыкорган', 'Экибастуз', 'Темиртау', 'Сарань', 'Балхаш', 'Жезказган', 'Риддер', 'Конаев', 'Каскелен', 'Степногорск', 'Жанаозен', 'Талгар'];
  var CITY_ALIAS = {
    'караганда': 'Караганда', 'karaganda': 'Караганда', 'qaraghandy': 'Караганда', 'qaragandy': 'Караганда', 'караганды': 'Караганда',
    'алматы': 'Алматы', 'almaty': 'Алматы', 'алмата': 'Алматы',
    'астана': 'Астана', 'astana': 'Астана', 'нур-султан': 'Астана', 'нурсултан': 'Астана', 'nur-sultan': 'Астана', 'nursultan': 'Астана',
    'шымкент': 'Шымкент', 'shymkent': 'Шымкент', 'чимкент': 'Шымкент',
    'актобе': 'Актобе', 'aktobe': 'Актобе', 'актюбинск': 'Актобе',
    'тараз': 'Тараз', 'taraz': 'Тараз', 'джамбул': 'Тараз', 'жамбул': 'Тараз', 'жамбыл': 'Тараз',
    'павлодар': 'Павлодар', 'pavlodar': 'Павлодар',
    'усть-каменогорск': 'Усть-Каменогорск', 'усть каменогорск': 'Усть-Каменогорск', 'ust-kamenogorsk': 'Усть-Каменогорск', 'oskemen': 'Усть-Каменогорск', 'оскемен': 'Усть-Каменогорск',
    'семей': 'Семей', 'semey': 'Семей', 'семипалатинск': 'Семей',
    'атырау': 'Атырау', 'atyrau': 'Атырау', 'гурьев': 'Атырау',
    'костанай': 'Костанай', 'kostanay': 'Костанай', 'qostanay': 'Костанай', 'кустанай': 'Костанай',
    'кызылорда': 'Кызылорда', 'kyzylorda': 'Кызылорда', 'qyzylorda': 'Кызылорда', 'кзыл-орда': 'Кызылорда',
    'уральск': 'Уральск', 'oral': 'Уральск', 'орал': 'Уральск',
    'петропавловск': 'Петропавловск', 'petropavlovsk': 'Петропавловск', 'petropavl': 'Петропавловск',
    'актау': 'Актау', 'aktau': 'Актау', 'шевченко': 'Актау',
    'туркестан': 'Туркестан', 'turkestan': 'Туркестан', 'turkistan': 'Туркестан',
    'кокшетау': 'Кокшетау', 'kokshetau': 'Кокшетау', 'кокчетав': 'Кокшетау',
    'талдыкорган': 'Талдыкорган', 'taldykorgan': 'Талдыкорган', 'талды-курган': 'Талдыкорган',
    'экибастуз': 'Экибастуз', 'ekibastuz': 'Экибастуз',
    'темиртау': 'Темиртау', 'temirtau': 'Темиртау',
    'сарань': 'Сарань', 'saran': 'Сарань',
    'балхаш': 'Балхаш', 'balkhash': 'Балхаш',
    'жезказган': 'Жезказган', 'zhezkazgan': 'Жезказган', 'джезказган': 'Жезказган',
    'риддер': 'Риддер', 'ridder': 'Риддер',
    'конаев': 'Конаев', 'qonaev': 'Конаев', 'капшагай': 'Конаев', 'капчагай': 'Конаев',
    'каскелен': 'Каскелен', 'kaskelen': 'Каскелен',
    'степногорск': 'Степногорск', 'жанаозен': 'Жанаозен', 'талгар': 'Талгар'
  };
  // viewbox Nominatim: minLon, minLat, maxLon, maxLat
  var CITY_BOUNDS = {
    'Караганда': [72.70, 49.60, 73.45, 50.15], 'Алматы': [76.70, 43.05, 77.20, 43.45], 'Астана': [71.20, 50.95, 71.75, 51.35],
    'Шымкент': [69.45, 42.20, 69.80, 42.45], 'Актобе': [57.00, 50.15, 57.40, 50.40], 'Тараз': [71.25, 42.85, 71.50, 42.98],
    'Павлодар': [76.85, 52.20, 77.10, 52.40], 'Усть-Каменогорск': [82.50, 49.85, 82.80, 50.05], 'Семей': [80.15, 50.35, 80.35, 50.50],
    'Атырау': [51.80, 47.05, 51.98, 47.18], 'Костанай': [63.50, 53.15, 63.75, 53.28], 'Кызылорда': [65.45, 44.75, 65.60, 44.90],
    'Уральск': [51.30, 51.15, 51.50, 51.30], 'Петропавловск': [69.05, 54.80, 69.25, 54.95], 'Актау': [51.15, 43.60, 51.30, 43.72],
    'Туркестан': [68.20, 43.25, 68.35, 43.35], 'Кокшетау': [69.30, 53.25, 69.50, 53.35], 'Талдыкорган': [78.30, 45.00, 78.50, 45.10],
    'Экибастуз': [75.25, 51.68, 75.50, 51.80], 'Темиртау': [72.90, 50.02, 73.05, 50.12], 'Сарань': [72.80, 49.78, 73.00, 49.85],
    'Балхаш': [74.90, 46.75, 75.05, 46.90], 'Жезказган': [67.68, 47.75, 67.85, 47.85], 'Риддер': [83.45, 50.30, 83.60, 50.40],
    'Конаев': [77.00, 43.80, 77.15, 43.92], 'Каскелен': [76.55, 43.15, 76.70, 43.25], 'Степногорск': [71.85, 52.30, 72.05, 52.40],
    'Жанаозен': [52.80, 43.30, 53.00, 43.40], 'Талгар': [77.20, 43.28, 77.30, 43.35]
  };
  function normCity(s) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (!s) return '';
    var k = s.toLowerCase().replace(/ё/g, 'е');
    if (CITY_ALIAS[k]) return CITY_ALIAS[k];
    var i, c;
    for (i = 0; i < CITIES.length; i++) { c = CITIES[i]; if (c.toLowerCase().replace(/ё/g, 'е') === k) return c; }
    s = s.replace(/[^A-Za-zА-Яа-яЁёІіҢңҒғҮүҰұҚқӨөҺһ \-]/g, '').replace(/\s+/g, ' ').trim();
    return s.length < 2 ? '' : s.slice(0, 60);
  }
  function cityViewbox(city) {
    var b = CITY_BOUNDS[normCity(city)];
    if (!b) return '';
    return '&viewbox=' + b[0] + ',' + b[3] + ',' + b[2] + ',' + b[1] + '&bounded=1';
  }
  function extractCity(j) {
    var a = (j && j.address) || {};
    return normCity(a.city || a.town || a.village || a.municipality || a.county || a.state || '');
  }
  function bindCityPicker(root, opts) {
    opts = opts || {};
    var box = typeof root === 'string' ? document.querySelector(root) : root;
    if (!box) return null;
    if (box._cityPick) return box._cityPick;
    var name = box.getAttribute('data-city-name') || opts.name || 'city';
    var remember = box.getAttribute('data-city-remember') || opts.remember || '';
    var def = box.getAttribute('data-city-default') || opts.defaultCity || '';
    var hid = box.querySelector('[name="' + name + '"]') || box.querySelector('input[type=hidden], input.inp');
    var chips = box.querySelector('.city-chips');
    var otherWrap = box.querySelector('.city-other');
    var otherInp = otherWrap ? otherWrap.querySelector('input') : null;
    var gpsBtn = box.querySelector('[data-city-gps]');
    var gpsMsg = box.querySelector('[data-city-gps-msg]');
    if (!hid) { hid = document.createElement('input'); hid.type = 'hidden'; hid.name = name; box.appendChild(hid); }
    if (!chips) return null;
    chips.innerHTML = CITIES.map(function (c) { return '<button type="button" class="qchip" data-city="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
      '<button type="button" class="qchip" data-city="__other">Другой город</button>';
    function remembered() {
      if (!remember) return '';
      try { return normCity(localStorage.getItem('vezu-city-' + remember) || localStorage.getItem('vezu-city') || ''); } catch (e) { return ''; }
    }
    function persist(v) {
      if (!remember || !v) return;
      try { localStorage.setItem('vezu-city-' + remember, v); localStorage.setItem('vezu-city', v); } catch (e) {}
    }
    function current() { return normCity(hid.value === '__other' ? (otherInp && otherInp.value) : hid.value); }
    function set(v, fromUser) {
      v = v === '__other' ? '__other' : normCity(v);
      var known = v && v !== '__other' && CITIES.indexOf(v) >= 0;
      if (v && v !== '__other' && !known) { hid.value = v; if (otherInp) otherInp.value = v; v = '__other'; }
      else hid.value = v === '__other' ? (fromUser && otherInp ? normCity(otherInp.value) : hid.value && CITIES.indexOf(hid.value) < 0 ? hid.value : '') : v;
      if (v !== '__other') hid.value = v;
      chips.querySelectorAll('[data-city]').forEach(function (b) {
        var on = (v === '__other' && b.dataset.city === '__other') || (v !== '__other' && b.dataset.city === v);
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
      });
      if (otherWrap) otherWrap.hidden = v !== '__other';
      if (v === '__other' && otherInp && fromUser) otherInp.focus({ preventScroll: true });
      var fin = current();
      if (v !== '__other') hid.value = fin;
      if (fromUser && fin) persist(fin);
      if (fromUser) hid.dispatchEvent(new Event('change', { bubbles: true }));
      if (opts.onChange) opts.onChange(fin);
      if (fromUser && fin && window.VEZU && VEZU.cityChanged) VEZU.cityChanged(fin);
    }
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-city]'); if (!b) return;
      set(b.dataset.city, true);
    });
    if (otherInp) otherInp.addEventListener('input', function () {
      hid.value = normCity(otherInp.value);
      persist(hid.value);
      hid.dispatchEvent(new Event('change', { bubbles: true }));
      if (opts.onChange) opts.onChange(hid.value);
    });
    if (gpsBtn) gpsBtn.addEventListener('click', function () {
      if (!navigator.geolocation) { if (gpsMsg) { gpsMsg.hidden = false; gpsMsg.textContent = 'Геопозиция недоступна — выберите город из списка.'; } return; }
      gpsBtn.disabled = true;
      if (gpsMsg) { gpsMsg.hidden = false; gpsMsg.textContent = 'Определяю город…'; }
      navigator.geolocation.getCurrentPosition(function (pos) {
        var url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=ru&zoom=10&addressdetails=1&lat=' + pos.coords.latitude + '&lon=' + pos.coords.longitude;
        fetch(url).then(function (r) { return r.json(); }).then(function (j) {
          gpsBtn.disabled = false;
          var c = extractCity(j);
          if (!c) { if (gpsMsg) gpsMsg.textContent = 'Не удалось определить город — выберите из списка.'; return; }
          set(c, true);
          if (gpsMsg) { gpsMsg.hidden = false; gpsMsg.textContent = 'Похоже, вы в городе «' + c + '». Можно выбрать другой.'; }
        }, function () { gpsBtn.disabled = false; if (gpsMsg) gpsMsg.textContent = 'Не удалось определить город — выберите из списка.'; });
      }, function () {
        gpsBtn.disabled = false;
        if (gpsMsg) { gpsMsg.hidden = false; gpsMsg.textContent = 'Разрешите доступ к геопозиции или выберите город из списка.'; }
      }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 });
    });
    var initial = normCity(opts.value || hid.value) || remembered() || def;
    if (initial) set(initial, false);
    else set('', false);
    var api = { set: set, value: current, el: box };
    box._cityPick = api;
    return api;
  }
  function bindCityPickers(scope) {
    (scope || document).querySelectorAll('[data-city-pick]').forEach(function (el) { bindCityPicker(el); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { bindCityPickers(document); });
  else setTimeout(function () { bindCityPickers(document); }, 0);

  function gmapsLink(g) { return 'https://maps.google.com/?q=' + g.lat.toFixed(6) + ',' + g.lon.toFixed(6); }

  // ---------- геолокация: «Где я» → координаты → короткий адрес (Nominatim) ----------
  function shortAddress(j) {
    var a = (j && j.address) || {};
    var street = a.road || a.pedestrian || a.footway || a.residential || '';
    var place = street ? street + (a.house_number ? ', ' + a.house_number : '') : (a.neighbourhood || a.suburb || a.quarter || a.hamlet || a.village || '');
    var city = a.city || a.town || a.village || a.county || a.state || '';
    var r = [place, city !== place ? city : ''].filter(Boolean).join(', ');
    if (!r && j && j.display_name) r = j.display_name.split(',').slice(0, 3).join(',').trim();
    return r;
  }
  function reverseGeocode(lat, lon) {
    var ctl = window.AbortController ? new AbortController() : null;
    var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 7000);
    return fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=ru&zoom=18&addressdetails=1&lat=' + lat + '&lon=' + lon, ctl ? { signal: ctl.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) { clearTimeout(tm); return shortAddress(j); });
  }
  var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.6" fill="currentColor"/></svg>';
  function bindGeo(form) {
    var from = form.querySelector('[name=from]'); if (!from) return;
    var label = from.closest('label');
    label.classList.add('has-geo');
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'geo-btn'; btn.setAttribute('aria-label', t('geo_aria'));
    btn.innerHTML = PIN + '<span>' + esc(t('geo_btn')) + '</span>';
    label.appendChild(btn);
    var msg = document.createElement('div'); msg.className = 'geo-msg'; msg.setAttribute('aria-live', 'polite'); msg.hidden = true;
    var route = form.querySelector('.route') || label;
    route.parentNode.insertBefore(msg, route.nextSibling);
    function show(html, err) { msg.innerHTML = html; msg.hidden = !html; msg.classList.toggle('geo-err', !!err); }
    function showMap() {
      var g = form._geo;
      show(g ? '<span>' + esc(t('geo_ok')) + '</span> <a href="' + esc(gisLink(g)) + '" target="_blank" rel="noopener">' + esc(t('geo_map')) + '</a>' : '');
    }
    from.addEventListener('input', function () {
      if (form._geo && !from.value.trim()) { form._geo = null; show(''); }
    });
    btn.addEventListener('click', function () {
      if (!navigator.geolocation) { show(esc(t('geo_e0')), true); return; }
      btn.classList.add('busy'); btn.disabled = true; btn.querySelector('span').textContent = t('geo_busy');
      show('');
      var done = function () { btn.classList.remove('busy'); btn.disabled = false; btn.querySelector('span').textContent = t('geo_btn'); };
      navigator.geolocation.getCurrentPosition(function (pos) {
        var g = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        var coords = g.lat.toFixed(5) + ', ' + g.lon.toFixed(5);
        reverseGeocode(g.lat, g.lon).then(function (addr) { return addr || coords; }, function () { return coords; }).then(function (addr) {
          from.value = addr; form._geo = g; done(); showMap();
          from.dispatchEvent(new Event('change'));
        });
      }, function (e) {
        var c = e && e.code;
        done(); show(esc(t(c === 1 ? 'geo_e1' : c === 3 ? 'geo_e3' : 'geo_e2')), true);
      }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 });
    });
  }

  // ---------- визитка ----------
  function services(d) {
    var names = t('svc');
    return String(d.s || '').split('').map(function (i) { return names[+i]; }).filter(Boolean);
  }
  function servicesRu(d) { return String(d.s || '').split('').map(function (i) { return SERVICES[+i]; }).filter(Boolean); }
  function initials(name) {
    var w = String(name || '').trim().split(/\s+/).filter(Boolean);
    return ((w[0] || '?')[0] + (w[1] ? w[1][0] : '')).toUpperCase();
  }
  function metaLine(d) {
    return [d.c, d.w ? t('upto', d.w) : '', d.t].filter(Boolean).join(' · ');
  }
  function hh(h) { return ('0' + h).slice(-2) + ':00'; }
  function is24(d) { return d.hs === 0 && d.he === 24; }
  function hoursText(d) { return d.hs == null ? '' : is24(d) ? t('h24') : hh(d.hs) + '–' + hh(d.he); }
  // Казахстан — единый часовой пояс UTC+5 (с 2024 г.)
  function almatyHour(now) { var x = new Date((now || Date.now()) + 5 * 3600 * 1000); return x.getUTCHours() + x.getUTCMinutes() / 60; }
  function isOpen(d, now) {
    if (d.hs == null) return null;
    if (is24(d)) return true;
    var h = almatyHour(now);
    return d.hs < d.he ? (h >= d.hs && h < d.he) : (h >= d.hs || h < d.he);
  }
  function priceText(d) { return d.pr ? t('price_from', fmtPrice(d.pr)) + ' / ' + t(d.pu ? 'per_hour' : 'per_trip') : ''; }
  function flagList(d, keys, shift) { var o = []; keys.forEach(function (k, i) { if ((d.f || 0) & (1 << (i + shift))) o.push(t(k)); }); return o; }

  function cardHero(d, placeholder, opts) {
    opts = opts || {};
    var name = d.n || (placeholder ? t('your_name') : t('driver'));
    var meta = metaLine(d) || (placeholder ? t('ph_meta') : '');
    var open = isOpen(d), ph = photoSrc(d, opts.local);
    var pills = '';
    if (open !== null) pills += '<span class="pill ' + (open ? 'on' : 'off') + '"><i></i>' + esc(open ? (is24(d) ? t('h24') : t('open_now')) : t('closed_now')) +
      (is24(d) ? '' : ' · ' + esc(open ? hoursText(d) : t('from_h', hh(d.hs)))) + '</span>';
    if (d.pr) pills += '<span class="pill price">' + esc(priceText(d)) + '</span>';
    var stx = statusInfo(opts.status);
    if (stx) pills = '<span class="pill st-' + stx.s + '"><i></i>' + esc(stx.text) + '</span>' + pills;
    var rating = reviewsOn() && opts.rating && opts.rating.n ? '<a class="hc-rate" href="#reviews">★ ' + String(opts.rating.avg).replace('.', ',') + ' · ' + opts.rating.n + ' ' + plural(opts.rating.n, 'отзыв', 'отзыва', 'отзывов') + '</a>' : '';
    return '<div class="hero-card">' +
      '<div class="hc-media"><img class="veh" src="' + vehicleImg(d) + '" alt="" width="520" height="319" decoding="async">' +
      '<span class="hc-tag">' + esc(t('tag')) + '</span>' + (opts.badge ? '<span class="hc-pro">' + esc(opts.badge) + '</span>' : '') + (d.x ? '<span class="hc-demo">' + esc(t('demo')) + '</span>' : '') +
      '<div class="av"><span>' + esc(initials(name)) + '</span>' +
      (ph ? '<img src="' + esc(ph) + '" alt="" referrerpolicy="no-referrer" onerror="this.remove()">' : '') + '</div></div>' +
      '<h1 class="hc-name">' + esc(name) + '</h1>' + (opts.verified ? '<p class="hc-vf"><span class="vf-b" title="Администратор сверил фото машины, госномер и селфи">✓ Проверен</span></p>' : '') + rating +
      (meta ? '<p class="hc-meta">' + esc(meta) + '</p>' : '') +
      (pills ? '<div class="pills">' + pills + '</div>' : '') +
      '</div>';
  }
  // ---------- согласие на обработку персональных данных (галочка не стоит по умолчанию) ----------
  var POLICY = '<a href="privacy.html" target="_blank" rel="noopener">Политике конфиденциальности</a>';
  var CONSENT = {
    driver: { v: 'driver_v1', t: 'Мне 18+. Согласен на обработку и публикацию моих данных (имя, телефон, город, машина, цены, фото) в визитке и каталоге ВЕЗУ по ' + POLICY + '. Пока данные хранятся у Supabase (Германия, ЕС) — согласен на трансграничную передачу. Удалить визитку можно в любой момент.' },
    order: { v: 'order_v1', t: 'Мне 18+. Согласен на обработку имени, телефона и данных заказа, чтобы передать заказ выбранным водителям, по ' + POLICY + '. Телефон увидит только водитель, которого я выберу. Пока данные хранятся у Supabase (Германия, ЕС).' },
    verify: { v: 'verify_v1', t: 'Согласен на обработку госномера и фото моей машины (без людей в кадре) для проверки администратором ВЕЗУ по ' + POLICY + '. Фото и номер видит только администратор; они удаляются после решения, но не позже чем через 30 дней. Пока данные хранятся у Supabase (Германия, ЕС).' },
    pay: { v: 'pay_v1', t: 'Согласен на хранение сведений о моей подписке и оплате в течение 5 лет для налогового учёта по ' + POLICY + '.' }
  };
  function consentHtml(kind, checked) {
    var c = CONSENT[kind];
    return '<label class="consent"><input type="checkbox" data-consent="' + kind + '"' + (checked ? ' checked' : '') + '><span>' + c.t + '</span></label>';
  }
  // Кнопка btn неактивна, пока галочка не поставлена. Возвращает функцию → версия согласия или null.
  function consentGate(root, kind, btn) {
    var cb = root.querySelector('[data-consent="' + kind + '"]');
    function sync() { if (btn) { btn.disabled = !cb.checked; btn.classList.toggle('need-consent', !cb.checked); } }
    cb.addEventListener('change', sync); sync();
    return function () { return cb.checked ? CONSENT[kind].v : null; };
  }
  function reviewsOn() { var c = window.VEZU_CFG; return !!(c && c.REVIEWS_ENABLED); }
  function plural(n, a, b, c) { n = Math.abs(n) % 100; var m = n % 10; return n > 10 && n < 20 ? c : m === 1 ? a : m > 1 && m < 5 ? b : c; }
  // Статус водителя из облака: { s: 'free'|'busy', until } → текст (время — по Алматы)
  function hhmm(iso) { try { return new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Almaty' }); } catch (e) { return ''; } }
  function statusInfo(st) {
    if (!st || !st.s) return null;
    var u = st.until ? new Date(st.until) : null;
    if (st.s === 'free' || (u && u < new Date())) return { s: 'free', text: 'Свободен · готов приехать', short: 'Свободен' };
    var day = function (x) { return new Date(x.getTime() + 5 * 3600e3).getUTCDate(); };
    var txt = u ? 'Занят до ' + (day(u) !== day(new Date()) ? 'завтра ' : '') + hhmm(st.until) : 'Занят';
    return { s: 'busy', text: txt, short: txt };
  }
  // Подробности под первым экраном: услуги, районы, «есть», оплата, заметка
  function cardDetails(d) {
    var sv = services(d), ex = flagList(d, EXTRAS, 0), pay = flagList(d, PAYMENTS, 3), facts = '';
    var ticks = function (a) { return a.map(function (x) { return '<span class="tick">' + esc(x) + '</span>'; }).join(''); };
    if (d.z) facts += '<div class="fact"><dt>' + esc(t('zones')) + '</dt><dd>' + esc(d.z) + '</dd></div>';
    if (ex.length) facts += '<div class="fact"><dt>' + esc(t('extras')) + '</dt><dd>' + ticks(ex) + '</dd></div>';
    if (pay.length) facts += '<div class="fact"><dt>' + esc(t('pay')) + '</dt><dd>' + ticks(pay) + '</dd></div>';
    if (!sv.length && !facts && !d.m) return '';
    return (sv.length ? '<ul class="chips">' + sv.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (d.m ? '<p class="hc-note">' + esc(d.m) + '</p>' : '') +
      (facts ? '<dl class="facts">' + facts + '</dl>' : '');
  }
  function applyTheme(el, th) {
    for (var i = 0; i < THEMES.length; i++) el.classList.remove('th-' + i);
    el.classList.add('th-' + (th || 0));
  }

  // ---------- машина и фото ----------
  var VEHICLES = [
    { k: 'kabluk', l: 'Каблук', c: 'Каблук', w: '0,5 т' },
    { k: 'gazel', l: 'Газель', c: 'Газель', w: '1,5 т' },
    { k: 'gazel-long', l: 'Газель длинная', c: 'Газель удлинённая', w: '2 т' },
    { k: 'truck3', l: 'Грузовик 3 т', c: 'Грузовик', w: '3 т' }
  ];
  function vehicle(d) {
    var c = String(d.c || '').toLowerCase();
    if (/каблук|ларгус|largus|caddy|партн[её]р|berlingo|kangoo|doblo|citan/.test(c)) return 'kabluk';
    if (/удлин|длинн|long|фермер/.test(c)) return 'gazel-long';
    if (/грузовик|бычок|isuzu|исузу|hino|валдай|зил|камаз|foton|jac|hd ?\d|3 ?т/.test(c)) return 'truck3';
    if (d.w === '0,5 т') return 'kabluk';
    if (d.w === '3 т') return 'truck3';
    if (d.w === '2 т') return 'gazel-long';
    return 'gazel';
  }
  // Своё фото машины для отдельных визиток (по номеру телефона водителя). Общие картинки сайта не меняются.
  var OWN_VEH = { '77714105797': 'img/own/77714105797.webp' };
  function vehicleImg(d) { var p = d && normPhone(d.p); return (p && OWN_VEH[p]) || 'img/v-' + vehicle(d) + '.webp'; }
  var TG_PHOTO = 64;
  // Фото с телефона хранится только на этом устройстве и показывается на визитке с тем же номером
  function localPhoto(d, any) {
    try { var x = JSON.parse(localStorage.getItem('vezu-photo') || 'null'); if (x && x.img && (any || (d && d.p && x.p === d.p))) return x.img; } catch (e) {}
    return '';
  }
  function photoSrc(d, anyLocal) {
    return localPhoto(d, anyLocal) || d.i || ((d.f & TG_PHOTO) && d.tg ? 'https://t.me/i/userpic/320/' + d.tg + '.jpg' : '');
  }
  // Сжать фото с телефона до маленького квадрата (для хранения на устройстве)
  function resizePhoto(file, size) {
    size = size || 128;
    return new Promise(function (ok, fail) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(img.naturalWidth, img.naturalHeight), cv = document.createElement('canvas');
        cv.width = cv.height = size;
        var g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
        g.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, size, size);
        URL.revokeObjectURL(url);
        var out = cv.toDataURL('image/webp', 0.7);
        if (out.indexOf('data:image/webp') !== 0) out = cv.toDataURL('image/jpeg', 0.72);
        ok(out);
      };
      img.onerror = function () { URL.revokeObjectURL(url); fail(new Error('bad image')); };
      img.src = url;
    });
  }

  // ---------- всплывающие окна (bottom-sheet) ----------
  var INFO = {
    ru: {
      why: ['Почему это удобнее бумажной визитки', '<ul class="why"><li><b>Не теряется.</b> Ссылка остаётся в WhatsApp и Telegram клиента.</li><li><b>Один клик до WhatsApp.</b> Не нужно переписывать номер.</li><li><b>Адрес и точка на карте приходят сами.</b> Меньше звонков «а где вы?».</li><li><b>Как приложение.</b> Можно установить на телефон — открывается даже без интернета.</li><li><b>Без комиссий.</b> Клиент пишет вам напрямую, без агрегатора.</li></ul>'],
      qr: ['Зачем QR-код', '<p>Клиент наводит камеру телефона на QR — и сразу открывается ваша визитка. Не нужно диктовать номер.</p><p>Распечатайте QR на визитках или на наклейке для машины — его увидят на парковке, у магазина, в пробке.</p>'],
      geo: ['Что такое «Где я»', '<p>Кнопка определяет, где сейчас клиент, и подставляет адрес в поле «Откуда».</p><p>В сообщение водителю добавляется ссылка на точку в 2ГИС и Google Maps — сразу видно, куда ехать.</p><p>Телефон спросит разрешение. Место отправляется только в этом сообщении.</p>'],
      install: ['Зачем установить на телефон', '<p>Визитка появится иконкой на главном экране, как приложение. Открывается за секунду и работает даже без интернета — удобно быстро показать QR клиенту.</p><p><b>Android:</b> кнопка «Установить». <b>iPhone:</b> «Поделиться» → «На экран „Домой“».</p>'],
      pricefrom: ['Что значит «цена от»', '<p>Это ваша минимальная цена — за поездку или за час. Клиент сразу понимает порядок цен.</p><p>Точную сумму вы обсуждаете в WhatsApp: она зависит от расстояния, этажа и грузчиков. Клиент может предложить свою цену прямо в заказе.</p>'],
      photo: ['Как работает фото', '<p><b>Снимайте машину — без людей в кадре.</b> Лица (свои и чужие) и номера чужих машин на фото не нужны.</p><p><b>Бесплатно:</b> фото с телефона хранится только на этом устройстве — вы видите его на своей визитке и на печатных визитках. В ссылку фото не помещается.</p><p><b>С ВЕЗУ Про</b> (7 дней бесплатно) фото загружается в облако ВЕЗУ и его видят все клиенты — включается на шаге 3, «Сохранить в облаке».</p><p>Ещё варианты: «Фото из Telegram» (аватар открытого профиля) или ссылка на фото из интернета.</p><p>Если фото нет — на визитке показывается картинка вашей машины.</p>']
    },
    kk: {
      why: ['Неге бұл қағаз визиткадан ыңғайлы', '<ul class="why"><li><b>Жоғалмайды.</b> Сілтеме клиенттің WhatsApp пен Telegram-ында қалады.</li><li><b>WhatsApp-қа бір басу.</b> Нөмірді қайта жазудың қажеті жоқ.</li><li><b>Мекенжай мен картадағы нүкте өзі келеді.</b></li><li><b>Қосымша сияқты.</b> Телефонға орнатуға болады — интернетсіз де ашылады.</li><li><b>Комиссиясыз.</b> Клиент сізге тікелей жазады.</li></ul>'],
      qr: ['QR-код не үшін', '<p>Клиент телефон камерасын QR-ға бағыттайды — визиткаңыз бірден ашылады. Нөмірді айтып тұрудың қажеті жоқ.</p><p>QR-ды визиткаға немесе көліктегі жапсырмаға басып шығарыңыз.</p>'],
      geo: ['«Орным» деген не', '<p>Батырма клиенттің қазір қай жерде екенін анықтап, «Қайдан» жолына мекенжайды қояды.</p><p>Жүргізушіге хабарламада 2ГИС және Google Maps сілтемесі барады — қайда бару керегі бірден көрінеді.</p><p>Телефон рұқсат сұрайды. Орын тек осы хабарламада жіберіледі.</p>'],
      install: ['Телефонға не үшін орнату', '<p>Визитка басты экранда қосымша сияқты белгіше болып тұрады. Бір секундта ашылады және интернетсіз де жұмыс істейді.</p><p><b>Android:</b> «Орнату» батырмасы. <b>iPhone:</b> «Бөлісу» → «Басты экранға».</p>'],
      pricefrom: ['«Бастап» баға деген не', '<p>Бұл ең төменгі баға — бір рейс немесе бір сағат үшін.</p><p>Нақты соманы WhatsApp-та келісесіз: қашықтыққа, қабатқа және жүк тиеушілерге байланысты. Клиент тапсырыста өз бағасын ұсына алады.</p>']
    }
  };
  var openSheet = null;
  function sheet(title, html, cls) {
    if (openSheet) openSheet();
    var prev = document.activeElement;
    var bg = document.createElement('div'); bg.className = 'sheet-bg';
    var el = document.createElement('div'); el.className = 'sheet' + (cls ? ' ' + cls : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = '<div class="sheet-grab" aria-hidden="true"></div><button type="button" class="sheet-x" aria-label="' + esc(t('close')) + '">×</button>' +
      (title ? '<h2 class="sheet-t">' + esc(title) + '</h2>' : '') + '<div class="sheet-b">' + html + '</div>';
    if (title) el.setAttribute('aria-label', title);
    bg.appendChild(el); document.body.appendChild(bg);
    document.body.classList.add('noscroll');
    requestAnimationFrame(function () { bg.classList.add('in'); });
    function close() {
      if (openSheet !== close) return;
      openSheet = null; document.removeEventListener('keydown', key);
      document.body.classList.remove('noscroll');
      bg.classList.remove('in'); setTimeout(function () { bg.remove(); }, 220);
      if (prev && prev.focus) try { prev.focus({ preventScroll: true }); } catch (e) {}
    }
    function key(e) { if (e.key === 'Escape') close(); }
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    el.querySelector('.sheet-x').addEventListener('click', close);
    document.addEventListener('keydown', key);
    openSheet = close;
    setTimeout(function () { el.querySelector('.sheet-x').focus({ preventScroll: true }); }, 30);
    return { el: el, close: close };
  }
  function info(key) {
    var x = (INFO[lang] && INFO[lang][key]) || INFO.ru[key]; if (!x) return;
    return sheet(x[0], x[1], 'sheet-info');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-info]');
    if (b) { e.preventDefault(); info(b.dataset.info); }
  });

  // ---------- QR ----------
  function makeQR(text) {
    if (typeof qrcode !== 'function') return null;
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
    var q = qrcode(0, 'L'); q.addData(text, 'Byte'); q.make(); return q;
  }
  function qrSvg(text, fg, bg) {
    var q = makeQR(text); if (!q) return '';
    var n = q.getModuleCount(), m = 2, path = '';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) path += 'M' + (c + m) + ' ' + (r + m) + 'h1v1h-1z';
    var s = n + m * 2;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" shape-rendering="crispEdges" role="img" aria-label="' + esc(t('qr_aria')) + '">' +
      '<rect width="' + s + '" height="' + s + '" fill="' + (bg || '#fff') + '"/><path d="' + path + '" fill="' + (fg || '#0b0b1f') + '"/></svg>';
  }
  function qrPng(text, caption, sub) {
    var q = makeQR(text); if (!q) return '';
    var n = q.getModuleCount(), quiet = 4, cell = Math.max(8, Math.floor(880 / (n + quiet * 2)));
    var qs = (n + quiet * 2) * cell, capH = caption ? 170 : 0;
    var cv = document.createElement('canvas'); cv.width = qs; cv.height = qs + capH;
    var g = cv.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#0b0b1f';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) g.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
    if (caption) {
      g.textAlign = 'center';
      g.font = '800 54px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
      g.fillText(caption, qs / 2, qs + 40);
      if (sub) { g.fillStyle = '#5a5a7a'; g.font = '500 36px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'; g.fillText(sub, qs / 2, qs + 100); }
    }
    return cv.toDataURL('image/png');
  }

  // ---------- В контакты ----------
  // Android: сразу открыть системный экран «Новый контакт» (ContactsContract.Intents.Insert) с именем и номером.
  // Если ничего не открылось (WebView, нет приложения контактов) — скачать .vcf. iOS и компьютер — .vcf.
  function contactIntent(d, url) {
    var q = function (s) { return encodeURIComponent(String(s || '')); };
    var note = [servicesRu(d).join(', '), d.m, url].filter(Boolean).join('. ');
    return 'intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.dir%2Fcontact;' +
      'S.name=' + q(d.n) + ';' + (d.p ? 'S.phone=' + q('+' + d.p) + ';i.phone_type=2;' : '') +
      'S.company=' + q('VEZU · Грузоперевозки') + ';' + (d.c || d.w ? 'S.job_title=' + q([d.c, d.w ? 'до ' + d.w : ''].filter(Boolean).join(' ')) + ';' : '') +
      (note ? 'S.notes=' + q(note.slice(0, 300)) + ';' : '') + 'end';
  }
  function addContact(d, url) {
    var file = function () { download(fileName(d.n) + '.vcf', vcf(d, url), 'text/vcard;charset=utf-8'); };
    if (!IS_ANDROID) return file();
    var left = false, mark = function () { left = true; };
    document.addEventListener('visibilitychange', function h() { if (document.hidden) { mark(); document.removeEventListener('visibilitychange', h); } });
    window.addEventListener('pagehide', mark, { once: true });
    window.addEventListener('blur', mark, { once: true });
    try { nav(contactIntent(d, url)); } catch (e) { return file(); }
    setTimeout(function () { if (!left && !document.hidden) file(); }, 1600);
  }

  // ---------- vCard ----------
  function vcf(d, url) {
    var e = function (s) { return String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1'); };
    var L = ['BEGIN:VCARD', 'VERSION:3.0', 'N:;' + e(d.n) + ';;;', 'FN:' + e(d.n),
      'ORG:' + e('Грузоперевозки' + (d.c ? ' — ' + d.c : '')),
      'TITLE:' + e([d.c, d.w ? 'до ' + d.w : '', d.t].filter(Boolean).join(' · '))];
    if (d.p) L.push('TEL;TYPE=CELL:+' + d.p);
    if (d.t) L.push('ADR;TYPE=WORK:;;;' + e(d.t) + ';;;Казахстан');
    if (url) L.push('URL:' + url);
    if (d.tg) L.push('X-SOCIALPROFILE;TYPE=telegram:https://t.me/' + d.tg);
    var sv = servicesRu(d); if (sv.length || d.m) L.push('NOTE:' + e([sv.join(', '), d.m].filter(Boolean).join('. ')));
    L.push('END:VCARD');
    return L.join('\r\n') + '\r\n';
  }
  function download(name, data, type) {
    var a = document.createElement('a');
    a.href = typeof data === 'string' && data.indexOf('data:') === 0 ? data : URL.createObjectURL(new Blob([data], { type: type }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { a.remove(); }, 1000);
  }
  function fileName(s) { return (String(s || 'vizitka').trim().replace(/[\\/:*?"<>|\s]+/g, '_') || 'vizitka'); }

  function toast(msg, ms) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el._h); el._h = setTimeout(function () { el.classList.remove('show'); }, ms || 2200);
  }
  function copy(text, okMsg) {
    var done = function () { toast(okMsg || t('copied')); };
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    fallbackCopy(text); done();
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove();
  }
  function share(title, text, url) {
    if (navigator.share) return navigator.share({ title: title, text: text, url: url }).catch(function () {});
    copy(url);
  }

  // ---------- форма заказа ----------
  function bindOrderForm(form, getPhone, getName, opts) {
    opts = opts || {};
    bindGeo(form);
    bindCityPickers(form);
    if (!opts.city) opts.city = function () { return getCity() || (function () { var i = form.querySelector('[name=city], [name=t]'); return i ? normCity(i.value) : ''; })(); };
    if (window.VEZU_CALC && !opts.noCalc) window.VEZU_CALC.bind(form, opts);
    form.querySelectorAll('[data-fill]').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = form.querySelector('[name="' + b.dataset.fill + '"]');
        inp.value = b.dataset.v || b.textContent.trim();
        form.querySelectorAll('[data-fill="' + b.dataset.fill + '"]').forEach(function (x) { x.classList.toggle('on', x === b); });
        inp.dispatchEvent(new Event('input'));
      });
    });
    var cg = form.querySelector('input[name=cargo]');
    if (cg) form.querySelectorAll('[data-cargo]').forEach(function (b) {
      b.addEventListener('click', function () {
        cg.value = cg.value === b.dataset.cargo ? '' : b.dataset.cargo;
        form.querySelectorAll('[data-cargo]').forEach(function (x) { var on = x.dataset.cargo === cg.value; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        cg.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
    // шаблоны заказа: заполняют «что везём», тип груза и грузчиков (цену не подставляют)
    var TPL = { flat1: ['Переезд 1-комнатной квартиры: мебель, техника, коробки', 'move', 2], sofa: ['Диван и холодильник', 'move', 2],
      build: ['Стройматериалы (мешки, листы, доски)', 'build', 0], trash: ['Вывоз мусора (мешки, старая мебель)', 'trash', 1] };
    form.querySelectorAll('[data-tpl]').forEach(function (b) {
      b.addEventListener('click', function () {
        var x = TPL[b.dataset.tpl]; if (!x) return;
        form.querySelectorAll('[data-tpl]').forEach(function (y) { y.classList.toggle('on', y === b); });
        var w = form.querySelector('[name=what]'); if (w) { w.value = x[0]; w.dispatchEvent(new Event('input', { bubbles: true })); }
        if (cg && cg.value !== x[1]) { var cb = form.querySelector('[data-cargo="' + x[1] + '"]'); if (cb) cb.click(); }
        var lb = form.querySelector('[data-c=loaders] [data-v="' + x[2] + '"]'); if (lb) lb.click();
        var fr = form.querySelector('[name=from]'); if (fr && !fr.value) fr.focus({ preventScroll: true });
        toast('Шаблон подставлен — укажите адреса');
      });
    });
    var price = form.querySelector('[name=price]');
    if (price) price.addEventListener('input', function () { price.value = fmtNum(price.value.replace(/\D/g, '').slice(0, 9)); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var o = {}; ['from', 'to', 'what', 'when', 'price', 'cargo', 'city'].forEach(function (k) { var i = form.querySelector('[name=' + k + ']'); o[k] = i ? i.value.trim() : ''; });
      if (window.VEZU && VEZU.normCity) o.city = VEZU.normCity(o.city || (form.querySelector('[name=city_other]') && form.querySelector('[name=city_other]').value) || '');
      if (form._geo && o.from) o.geo = form._geo;
      if (form._calc) o.calc = form._calc;
      if (opts.note) o.note = opts.note();
      if (!o.from && !o.to && !o.what && !o.cargo) { toast(t('need_what')); (form.querySelector('[name=what]') || form.querySelector('input')).focus(); return; }
      openWA(getPhone(), orderText(o, getName && getName()));
    });
  }

  // ---------- PWA ----------
  // Кнопка «Установить на телефон»: есть beforeinstallprompt — системное окно WebAPK;
  // нет — инструкция «Chrome → ⋮ → Установить приложение». В Telegram/WhatsApp — ссылка intent:// в Chrome.
  var installEvt = null, installBtns = [];
  function standalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function syncInstall() { var hide = standalone(); installBtns.forEach(function (b) { b.hidden = hide; }); }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; syncInstall(); });
  window.addEventListener('appinstalled', function () { installEvt = null; toast(t('inst_done'), 4000); });
  function chromeBtn() {
    if (!IS_ANDROID || standalone()) return '';
    return '<p style="margin-top:14px"><a class="btn btn-grad btn-block" href="' + chromeIntent() + '">' + t('inst_chrome') + '</a></p>';
  }
  function installHelp() {
    var k = inAppBrowser() ? 'inst_inapp' : IS_IOS ? 'inst_ios' : (IS_ANDROID && !isWebApkBrowser()) ? 'inst_other' : IS_ANDROID ? 'inst_android' : 'inst_desktop';
    return sheet(t('inst_t'), t(k) + chromeBtn() + '<p class="muted" style="margin-top:12px">' + t('inst_why') + '</p>', 'sheet-info');
  }
  function doInstall() {
    if (inAppBrowser() || (IS_ANDROID && !isWebApkBrowser())) return installHelp();
    if (installEvt) {
      var ev = installEvt;
      ev.prompt();
      ev.userChoice.then(function (c) { if (c && c.outcome === 'accepted') installEvt = null; }, function () {});
    } else installHelp();
  }
  function bindInstall(btn) {
    if (!btn || btn._inst) return;
    btn._inst = true; installBtns.push(btn);
    btn.hidden = standalone();
    btn.addEventListener('click', function (e) { e.preventDefault(); doInstall(); });
  }
  function showOpenChromeBar() {
    if (!inAppBrowser() || standalone() || document.querySelector('.open-chrome-bar')) return;
    try { if (sessionStorage.getItem('vezu-chrome-bar') === '1') return; } catch (e) {}
    var bar = document.createElement('div');
    bar.className = 'open-chrome-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>' + t('inst_bar') + '</span><span class="open-chrome-actions"><a class="btn btn-grad btn-sm" href="' + chromeIntent() + '">' + t('inst_chrome') + '</a><button type="button" class="btn btn-glass btn-sm" data-chrome-dismiss aria-label="Закрыть">✕</button></span>';
    bar.querySelector('[data-chrome-dismiss]').addEventListener('click', function () {
      try { sessionStorage.setItem('vezu-chrome-bar', '1'); } catch (e) {}
      bar.remove();
    });
    document.body.insertBefore(bar, document.body.firstChild);
  }
  function bindAllInstall() { document.querySelectorAll('[data-install], #install').forEach(bindInstall); showOpenChromeBar(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindAllInstall); else bindAllInstall();
  // Больше не подменяем манифест визитки (blob: / <slug>.webmanifest ломает WebAPK).
  function cardManifest() {}
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    var hadCtrl = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadCtrl || reloaded) return; reloaded = true;
      if (!document.querySelector('input:focus, textarea:focus')) location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' }).then(function (r) { if (r.update) r.update(); }).catch(function () {});
    });
  }



  // ---------- один город на всё приложение ----------
  var CITY_KEY = 'vezu_city';
  var appCity = null;           // null — ещё не читали, '' — не выбран, иначе название
  var driverCityCache = null, settingsSheet = null, citySheet = null, citySaving = false;
  var citySubs = [];

  function readStoredCity() {
    try {
      var v = normCity(localStorage.getItem(CITY_KEY) || localStorage.getItem('vezu-city') || localStorage.getItem('vezu-city-order') || '');
      if (v) {
        try { if (!localStorage.getItem(CITY_KEY)) localStorage.setItem(CITY_KEY, v); } catch (e) {}
      }
      return v;
    } catch (e) { return ''; }
  }
  function getCity() {
    if (appCity != null) return appCity;
    appCity = readStoredCity();
    return appCity;
  }
  function persistCity(v) {
    v = normCity(v);
    appCity = v;
    try {
      if (v) {
        localStorage.setItem(CITY_KEY, v);
        localStorage.setItem('vezu-city', v);
        localStorage.setItem('vezu-city-order', v);
      }
    } catch (e) {}
    try {
      var card = JSON.parse(localStorage.getItem('vezu-card') || 'null');
      if (card && typeof card === 'object') { card.t = v; localStorage.setItem('vezu-card', JSON.stringify(card)); }
    } catch (e) {}
    return v;
  }
  function isDriver() {
    try { return !!(window.VZC && VZC.key && VZC.key()); } catch (e) { return false; }
  }
  function onCityChange(fn) { if (typeof fn === 'function') citySubs.push(fn); }
  function notifyCity(v) {
    citySubs.forEach(function (fn) { try { fn(v); } catch (e) {} });
    try { document.dispatchEvent(new CustomEvent('vezu-city', { detail: { city: v } })); } catch (e) {}
  }
  function setCity(v, opts) {
    opts = opts || {};
    v = normCity(v);
    var prev = getCity();
    persistCity(v);
    paintCityUi();
    if (isDriver() && v && !opts.skipSave) saveDriverCity(v);
    if (v !== prev || opts.force) notifyCity(v);
    return v;
  }
  function knownCity() { return getCity(); }
  function rememberedCity() { return getCity(); }
  function cityChanged(v, opts) { return setCity(v, opts); }

  function loadDriverCity() {
    if (!isDriver() || !window.VZC.rpc) return Promise.resolve(getCity());
    return window.VZC.rpc('vz_me', { p_key: window.VZC.key() }).then(function (c) {
      var t = normCity((c && c.d && c.d.t) || (c && c.city) || '');
      driverCityCache = t;
      var local = getCity();
      if (!local && t) setCity(t, { skipSave: true });
      else if (local && t !== local) saveDriverCity(local);
      return getCity();
    }, function () { return getCity(); });
  }
  function saveDriverCity(v) {
    v = normCity(v);
    if (!isDriver() || !v || !window.VZC.rpc || citySaving) return Promise.resolve();
    if (driverCityCache && driverCityCache === v) return Promise.resolve();
    citySaving = true;
    var Cld = window.VZC, cons = (Cld.ls && Cld.ls('vezu-consent-driver')) || (CONSENT.driver && CONSENT.driver.v) || 'driver_v1';
    return Cld.rpc('vz_me', { p_key: Cld.key() }).then(function (c) {
      if (!c || !c.d) throw new Error('Сначала сохраните визитку в облаке');
      var d = {};
      Object.keys(c.d).forEach(function (k) { d[k] = c.d[k]; });
      d.t = v;
      return Cld.rpc('vz_save_card', {
        p_key: Cld.key(), p_data: d, p_slug: c.slug || null,
        p_veh: (window.VEZU && VEZU.vehicle && VEZU.vehicle(d)) || '',
        p_published: c.is_published !== false, p_consent: cons
      });
    }).then(function () {
      driverCityCache = v;
      citySaving = false;
    }, function (e) {
      citySaving = false;
      toast((e && e.message) || 'Не удалось сохранить город в визитке');
    });
  }

  function paintCityChip() {
    var b = document.getElementById('citychip');
    if (!b) return;
    var city = getCity();
    var name = b.querySelector('[data-city-chip-name]');
    if (name) name.textContent = city || 'Выбрать город';
    b.setAttribute('aria-label', city ? ('Ваш город: ' + city + '. Нажмите, чтобы сменить') : 'Выбрать город');
    b.classList.toggle('is-empty', !city);
  }
  function paintCityDisplays() {
    var city = getCity();
    document.querySelectorAll('[data-city-label]').forEach(function (el) { el.textContent = city || 'не выбран'; });
    document.querySelectorAll('[data-city-display] input[type=hidden], [data-city-display] [name="city"], [data-city-display] [name="t"]').forEach(function (i) { i.value = city; });
    paintCityChip();
  }
  function paintCityUi() { paintCityDisplays(); }
  var GOLOS_URL = 'https://avtomaster24bot-lab.github.io/vezu-golos/';
  function openGolos() { location.href = GOLOS_URL; }
  function headerActionsHost() {
    var wrap = document.querySelector('header.top .wrap');
    if (!wrap) return null;
    if (document.querySelector('main.admin, #adm, main.tarify, .legal')) return null;
    if (!document.querySelector('[data-city-display], [data-city-pick], main.app, main.catalog, #build, .build')) return null;
    return wrap;
  }
  function ensureHeaderActions() {
    var wrap = headerActionsHost();
    if (!wrap) return null;
    var actions = wrap.querySelector('.top-actions');
    if (!actions) {
      actions = document.createElement('div');
      actions.className = 'top-actions';
      var nav = wrap.querySelector('.topnav, .lang');
      var city = document.getElementById('citychip');
      if (city && city.parentNode === wrap) wrap.insertBefore(actions, city);
      else if (nav) wrap.insertBefore(actions, nav);
      else wrap.appendChild(actions);
      if (city && city.parentNode === wrap) actions.appendChild(city);
    }
    return actions;
  }
  function ensureCityChip() {
    if (document.getElementById('citychip')) { ensureHeaderActions(); return; }
    var actions = ensureHeaderActions();
    if (!actions) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'citychip';
    b.className = 'city-chip';
    b.setAttribute('data-open-city', '');
    b.innerHTML = '📍 <span data-city-chip-name>Выбрать город</span> <span class="city-chip-c" aria-hidden="true">▾</span>';
    actions.appendChild(b);
    paintCityChip();
  }
  function ensureGolosChip() {
    if (document.getElementById('goloschip')) return;
    var actions = ensureHeaderActions();
    if (!actions) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'goloschip';
    b.className = 'golos-chip';
    b.setAttribute('data-open-golos', '');
    b.setAttribute('aria-label', 'Открыть ВЕЗУ — груз — заказ машины голосом и кнопками');
    b.innerHTML = '🎙 ВЕЗУ — груз';
    var city = document.getElementById('citychip');
    if (city && city.parentNode === actions) actions.insertBefore(b, city);
    else actions.insertBefore(b, actions.firstChild);
  }

  function openCitySheet() {
    if (citySheet) { try { citySheet.close(); } catch (e) {} citySheet = null; }
    var cur = getCity();
    var html = '<label class="fld city-search-f"><span class="sr">Найти город</span><input class="inp" name="q" type="search" placeholder="Найти город" autocomplete="off"></label>' +
      '<div class="city-sheet-list" role="listbox" aria-label="Города"></div>' +
      '<div class="city-other-row" hidden>' +
        '<label class="fld"><span>Название города</span><input class="inp" name="other" maxlength="40" placeholder="Например: Темиртау"></label>' +
        '<button type="button" class="btn btn-grad btn-block" data-other-go>Сохранить этот город</button>' +
      '</div>' +
      '<button type="button" class="lnk city-gps" data-gps>Определить город по геопозиции</button>' +
      '<p class="fine city-gps-msg" data-gps-msg hidden></p>';
    var sh = sheet('Ваш город', html, 'sheet-city');
    citySheet = sh;
    var list = sh.el.querySelector('.city-sheet-list');
    var q = sh.el.querySelector('[name=q]');
    var otherRow = sh.el.querySelector('.city-other-row');
    var otherInp = sh.el.querySelector('[name=other]');
    function render() {
      var s = (q.value || '').trim().toLowerCase().replace(/ё/g, 'е');
      var items = CITIES.filter(function (c) { return !s || c.toLowerCase().replace(/ё/g, 'е').indexOf(s) >= 0; });
      var otherOn = !!(cur && CITIES.indexOf(cur) < 0);
      list.innerHTML = items.map(function (c) {
        var on = c === cur;
        return '<button type="button" class="city-opt' + (on ? ' on' : '') + '" data-city="' + esc(c) + '" role="option" aria-selected="' + on + '">' + esc(c) + (on ? ' <span class="ok">✓</span>' : '') + '</button>';
      }).join('') +
        '<button type="button" class="city-opt' + (otherOn ? ' on' : '') + '" data-city="__other" role="option">Другой город' + (otherOn ? ' <span class="ok">✓</span>' : '') + '</button>';
    }
    render();
    q.addEventListener('input', render);
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-city]'); if (!b) return;
      if (b.dataset.city === '__other') {
        otherRow.hidden = false;
        otherInp.value = (cur && CITIES.indexOf(cur) < 0) ? cur : '';
        otherInp.focus({ preventScroll: true });
        return;
      }
      setCity(b.dataset.city);
      sh.close();
    });
    sh.el.querySelector('[data-other-go]').addEventListener('click', function () {
      var v = normCity(otherInp.value);
      if (!v) { toast('Напишите название города'); otherInp.focus(); return; }
      setCity(v);
      sh.close();
    });
    var gpsBtn = sh.el.querySelector('[data-gps]'), gpsMsg = sh.el.querySelector('[data-gps-msg]');
    if (gpsBtn) gpsBtn.addEventListener('click', function () {
      if (!navigator.geolocation) { if (gpsMsg) { gpsMsg.hidden = false; gpsMsg.textContent = 'Геопозиция недоступна — выберите город из списка.'; } return; }
      gpsBtn.disabled = true;
      if (gpsMsg) { gpsMsg.hidden = false; gpsMsg.textContent = 'Определяю город…'; }
      navigator.geolocation.getCurrentPosition(function (pos) {
        var url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=ru&zoom=10&addressdetails=1&lat=' + pos.coords.latitude + '&lon=' + pos.coords.longitude;
        fetch(url).then(function (r) { return r.json(); }).then(function (j) {
          gpsBtn.disabled = false;
          var cty = extractCity(j);
          if (!cty) { if (gpsMsg) gpsMsg.textContent = 'Не удалось определить город — выберите из списка.'; return; }
          setCity(cty);
          sh.close();
        }, function () { gpsBtn.disabled = false; if (gpsMsg) gpsMsg.textContent = 'Не удалось определить город — выберите из списка.'; });
      }, function () {
        gpsBtn.disabled = false;
        if (gpsMsg) { gpsMsg.hidden = false; gpsMsg.textContent = 'Разрешите доступ к геопозиции или выберите город из списка.'; }
      }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 });
    });
    var prev = sh.close;
    sh.close = function () { citySheet = null; prev(); };
    try { sessionStorage.setItem('vezu_city_prompted', '1'); } catch (e) {}
    return sh;
  }

  function soundLabel() {
    if (window.VEZU_SOUND && VEZU_SOUND.label) return VEZU_SOUND.label();
    var on = false;
    try { on = JSON.parse(localStorage.getItem('vezu-feed-sound') || 'false') === true; } catch (e) {}
    return on ? '🔔 Звук заказов: вкл' : '🔔 Звук заказов: выкл';
  }
  function paintSettingsSound() {
    var b = document.getElementById('setsnd');
    if (!b) return;
    var lab = soundLabel();
    b.textContent = lab;
    b.setAttribute('aria-pressed', /: вкл$/.test(lab) ? 'true' : 'false');
  }
  function toggleSoundFromSettings() {
    if (window.VEZU_SOUND && VEZU_SOUND.toggle) { VEZU_SOUND.toggle(); paintSettingsSound(); return; }
    var on = false;
    try { on = JSON.parse(localStorage.getItem('vezu-feed-sound') || 'false') === true; } catch (e) {}
    try { localStorage.setItem('vezu-feed-sound', JSON.stringify(!on)); } catch (e) {}
    paintSettingsSound();
    toast(!on ? 'Звук заказов включён — откройте ленту, чтобы услышать уведомление' : 'Звук заказов выключен');
  }
  function fillSettingsTg(el) {
    if (!el) return;
    if (!isDriver() || !window.VZC || !window.VZC.rpc) {
      el.innerHTML = '<p class="muted">Уведомления в Telegram — для водителей с визиткой в облаке.</p>';
      return;
    }
    el.innerHTML = '<p class="muted">Загружаю…</p>';
    window.VZC.rpc('vz_tg_status', { p_key: window.VZC.key() }).then(function (st) {
      if (!st || !st.linked) {
        return window.VZC.rpc('vz_tg_link', { p_key: window.VZC.key() }).then(function (tok) {
          el.innerHTML = '<p class="muted">Пока приложение закрыто, новые заказы вашего города придут в Telegram.</p>' +
            (getCity() ? '<p class="fine">Город: «' + esc(getCity()) + '».</p>' : '<p class="fine">Сначала выберите город в шапке, иначе общие заказы не придут.</p>') +
            '<a class="btn btn-tg btn-block" href="https://t.me/' + esc((st && st.bot) || 'vezu_orders_bot') + '?start=' + esc(tok) + '" target="_blank" rel="noopener"><svg><use href="#i-tg"></use></svg>Подключить Telegram</a>' +
            '<p class="fine">Откроется бот — нажмите «Старт». Ссылка действует 30 минут.</p>';
        });
      }
      el.innerHTML = '<p class="tg-ok">✅ Подключено — заказы приходят в @' + esc(st.bot) + '</p>' +
        (st.enabled ? '<p class="fine">Уведомления включены.</p>' : '<p class="fine">Бот подключён, но уведомления выключены. Включить можно в кабинете.</p>') +
        '<a class="btn btn-glass btn-block" href="new.html">Открыть кабинет водителя</a>';
    }, function () { el.innerHTML = '<p class="muted">Не удалось загрузить статус Telegram. Сохраните визитку в облаке.</p>'; });
  }
  function openSettings(section) {
    if (settingsSheet) { settingsSheet.close(); settingsSheet = null; }
    var city = getCity();
    var langNow = (window.VEZU && VEZU.lang && VEZU.lang()) || savedLang();
    var html = '' +
      '<section class="set-sec" id="set-golos">' +
        '<div class="set-golos-card">' +
          '<p class="set-golos-title">🎙 ВЕЗУ — груз — заказ машины голосом и кнопками</p>' +
          '<button type="button" class="btn btn-grad btn-block" data-open-golos>Открыть</button>' +
        '</div>' +
      '</section>' +
      '<section class="set-sec" id="set-city">' +
        '<h3>Город</h3>' +
        '<p class="muted">Один город на всё приложение: лента, заказ и список водителей. Меняется здесь или по нажатию на город в шапке.</p>' +
        '<button type="button" class="set-city-row" data-open-city>' +
          '<span>Сейчас</span><strong data-city-label>' + esc(city || 'не выбран') + '</strong><em>Изменить</em>' +
        '</button>' +
      '</section>' +
      '<section class="set-sec" id="set-sound">' +
        '<h3>Звук заказов</h3>' +
        '<button type="button" class="feed-sound" id="setsnd" aria-pressed="false">🔔 Звук заказов: выкл</button>' +
        '<p class="fine">Звук работает, пока приложение открыто. Если свернёте телефон — придёт уведомление в Telegram.</p>' +
      '</section>' +
      '<section class="set-sec" id="set-tg">' +
        '<h3>Уведомления в Telegram</h3>' +
        '<div data-set-tg></div>' +
      '</section>' +
      '<section class="set-sec" id="set-lang">' +
        '<h3>Язык</h3>' +
        '<div class="qchips" role="group" aria-label="Язык">' +
          '<button type="button" class="qchip' + (langNow === 'ru' ? ' on' : '') + '" data-set-lang="ru" aria-pressed="' + (langNow === 'ru') + '">Русский</button>' +
          '<button type="button" class="qchip' + (langNow === 'kk' ? ' on' : '') + '" data-set-lang="kk" aria-pressed="' + (langNow === 'kk') + '">Қазақша</button>' +
        '</div>' +
      '</section>' +
      '<section class="set-sec" id="set-more">' +
        '<h3>Ещё</h3>' +
        (isDriver() ? '<a class="btn btn-glass btn-block" href="app.html#mycard">🪪 Моя визитка</a>' : '') +
        '<a class="btn btn-glass btn-block" href="new.html"><svg><use href="#i-user"></use></svg>Визитка: заполнить или исправить</a>' +
        '<button type="button" class="btn btn-glass btn-block" data-install id="set-install"><svg><use href="#i-install"></use></svg>Установить на телефон</button>' +
        '<a class="btn btn-glass btn-block" href="privacy.html">Политика конфиденциальности</a>' +
      '</section>';
    var sh = sheet('Настройки', html, 'sheet-settings');
    settingsSheet = sh;
    paintSettingsSound();
    fillSettingsTg(sh.el.querySelector('[data-set-tg]'));
    var inst = sh.el.querySelector('#set-install');
    if (inst) bindInstall(inst);
    sh.el.addEventListener('click', function (e) {
      if (e.target.closest('#setsnd')) { e.preventDefault(); toggleSoundFromSettings(); }
      var lb = e.target.closest('[data-set-lang]');
      if (lb) {
        setLang(lb.dataset.setLang, true);
        sh.el.querySelectorAll('[data-set-lang]').forEach(function (x) {
          var on = x === lb; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on);
        });
      }
    });
    var prevClose = sh.close;
    sh.close = function () {
      settingsSheet = null;
      prevClose();
      if (location.hash === '#settings') {
        var back = sh._back || (document.querySelector('main.app') ? '#order' : '');
        if (back) location.hash = back;
        else if (history.length > 1) history.back();
      }
    };
    if (section === 'city') openCitySheet();
    return sh;
  }
  function openSettingsFrom(section, ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    var sh = openSettings(section);
    if (sh && location.hash && location.hash !== '#settings') sh._back = location.hash;
    return sh;
  }
  function maybePromptCity() {
    if (getCity()) return;
    try { if (sessionStorage.getItem('vezu_city_prompted') === '1') return; } catch (e) {}
    if (!document.getElementById('citychip')) return;
    openCitySheet();
  }
  function initCityUi() {
    ensureCityChip();
    ensureGolosChip();
    paintCityUi();
    var go = function () { paintCityUi(); maybePromptCity(); };
    if (isDriver()) loadDriverCity().then(go); else go();
  }
  document.addEventListener('click', function (e) {
    var golosBtn = e.target.closest && e.target.closest('[data-open-golos]');
    if (golosBtn) { e.preventDefault(); e.stopPropagation(); openGolos(); return; }
    var cityBtn = e.target.closest && e.target.closest('[data-open-city], #citychip');
    if (cityBtn) { e.preventDefault(); e.stopPropagation(); openCitySheet(); return; }
    var b = e.target.closest && e.target.closest('[data-open-settings]');
    if (b) { e.preventDefault(); openSettingsFrom(b.getAttribute('data-open-settings') || '', e); return; }
    var a = e.target.closest && e.target.closest('a[href$="#settings"], a[href="#settings"]');
    if (a) { e.preventDefault(); openSettingsFrom('', e); }
  });
  function bootCityUi() { setTimeout(initCityUi, 0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootCityUi);
  else bootCityUi();

  var VEZU = window.VEZU = {
    SITE_PHONE: SITE_PHONE, SERVICES: SERVICES, CAPACITY: CAPACITY, EXTRAS: EXTRAS, PAYMENTS: PAYMENTS, THEMES: THEMES, DEMO: DEMO,
    VEHICLES: VEHICLES, vehicle: vehicle, vehicleImg: vehicleImg, TG_PHOTO: TG_PHOTO, localPhoto: localPhoto, photoSrc: photoSrc, resizePhoto: resizePhoto,
    sheet: sheet, info: info, t: t, setLang: setLang, savedLang: savedLang, applyI18n: applyI18n, lang: function () { return lang; },
    esc: esc, clean: clean, encode: encode, encodeSync: encodeSync, decode: decode, decodeLegacy: decodeLegacy, decodeCard: decodeLegacy, readCard: readCard,
    cardUrl: cardUrl, cardUrlAsync: cardUrlAsync, editUrl: editUrl,
    normPhone: normPhone, fmtPhone: fmtPhone, waLink: waLink, waApp: waApp, waApi: waApi, waIntent: waIntent, waHref: waHref, openWA: openWA, bindWaLink: bindWaLink, inAppBrowser: inAppBrowser,
    IS_MOBILE: IS_MOBILE, IS_ANDROID: IS_ANDROID, IS_IOS: IS_IOS, _nav: function (u) { location.href = u; }, gisLink: gisLink, gmapsLink: gmapsLink, fmtNum: fmtNum, fmtPrice: fmtPrice, orderText: orderText,
    services: services, initials: initials, metaLine: metaLine, hoursText: hoursText, isOpen: isOpen, almatyHour: almatyHour, priceText: priceText, cardHero: cardHero, statusInfo: statusInfo, reviewsOn: reviewsOn, CONSENT: CONSENT, CARGO: CARGO, cargoLabel: cargoLabel, consentHtml: consentHtml, consentGate: consentGate, plural: plural, hhmm: hhmm, cardDetails: cardDetails, applyTheme: applyTheme,
    qrSvg: qrSvg, qrPng: qrPng, vcf: vcf, contactIntent: contactIntent, addContact: addContact, download: download, fileName: fileName,
    CITIES: CITIES, normCity: normCity, cityViewbox: cityViewbox, bindCityPicker: bindCityPicker, bindCityPickers: bindCityPickers,
    getCity: getCity, setCity: setCity, knownCity: knownCity, rememberedCity: rememberedCity, cityChanged: cityChanged, openCitySheet: openCitySheet, openSettings: openSettings, paintCityChip: paintCityChip, onCityChange: onCityChange,
    toast: toast, copy: copy, share: share, bindOrderForm: bindOrderForm, bindInstall: bindInstall, cardManifest: cardManifest
  };
})();
