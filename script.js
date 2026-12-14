/* Переключатель языка (UA / EN) и адрес почты. */
(function () {
  'use strict';

  // ВПИШИ СВОЮ ПОШТУ МІЖ ЛАПКАМИ, наприклад: 'name@gmail.com'
  var CONTACT_EMAIL = 'arhumag42@gmail.com';

  var T = {
    uk: {
      title: 'Baxcol — сайти для місцевого бізнесу',
      nav_services: 'Послуги', nav_work: 'Роботи', nav_learning: 'Навчання', nav_contact: 'Контакт',
      h1: 'Прості й швидкі сайти для місцевого бізнесу',
      lead: 'Сайт-візитка, адаптація під телефон і дрібні правки для вашого сайту. Працюю письмово: ви коротко описуєте задачу, я відповідаю з планом і строками.',
      cta: 'Написати на пошту',
      services_h: 'Чим можу допомогти',
      s1_h: 'Сайт-візитка', s1_p: 'Одна сторінка: хто ви, що пропонуєте, ціни, години роботи, контакти та мапа. Зручно відкривається на телефоні.',
      s2_h: 'Адаптація під телефон', s2_p: 'Якщо ваш сайт незручно читати зі смартфона, виправлю відображення, кнопки та текст.',
      s3_h: 'Дрібні правки', s3_p: 'Оновити ціни й тексти, додати кнопку «зателефонувати», виправити помилки на сторінці.',
      price_note: 'Вартість називаю після опису задачі, без прихованих доплат.',
      work_h: 'Роботи',
      w1_h: 'Трекер звичок і навчання',
      w1_p: 'Веб-застосунок, який об\'єднує звички та навчання: підходи, відсотки, статистика за день, тиждень і місяць, календар, вихідні, офлайн-режим і встановлення на телефон. Написаний на чистих HTML, CSS і JavaScript без фреймворків.',
      w1_note: 'Інтерфейс доступний трьома мовами: English, Українська, Русский.',
      w1_open: 'Відкрити застосунок', w1_code: 'Код на GitHub',
      w2_h: 'Демо: сайт-візитка барбершопа',
      w2_p: 'Одна сторінка для вигаданого барбершопа: ціни, години роботи зі статусом «відкрито зараз» і контакти. Зручна на телефоні, без жодних фреймворків.',
      w2_note: 'Демонстраційний концепт, бізнес вигаданий.',
      w2_open: 'Відкрити демо',
      w3_h: 'Демо: сайт-візитка кав\'ярні',
      w3_p: 'Одна сторінка для вигаданої кав\'ярні: меню з цінами, статус «відкрито зараз», години роботи й контакти. Розрахована на відкриття за QR-кодом зі столика.',
      w3_note: 'Демонстраційний концепт, бізнес вигаданий.',
      w3_open: 'Відкрити демо',
      w4_h: 'Демо: сайт-візитка ресторану',
      w4_p: 'Одна сторінка для вигаданого ресторану: меню з вкладками, бізнес-ланч, статус «відкрито зараз» і контакти. Світла й темна тема.',
      w4_note: 'Демонстраційний концепт, бізнес вигаданий.',
      w4_open: 'Відкрити демо',
      learn_h: 'Навчання',
      l1_t: 'freeCodeCamp: Застарілий адаптивний вебдизайн V8', l1_d: '≈300 годин, 17 вересня 2026', l1_link: 'перевірити сертифікат',
      l2_t: 'SoloLearn: Introduction to JavaScript', l2_d: '1 липня 2026',
      l_cw: 'Codewars: 4 kyu (JavaScript), 168 розв\'язаних ката.',
      l3: '130+ днів безперервної практики з HTML, CSS і JavaScript.',
      contact_h: 'Контакт',
      contact_p: 'Поки що спілкуюся лише письмово, на пошті. Опишіть задачу кількома реченнями й додайте посилання на ваш сайт, якщо він є.',
      contact_btn: 'Написати на пошту',
      mail_subject: 'Запит щодо сайту',
      mail_missing: 'Адреса пошти скоро з\'явиться.',
      foot: 'Зроблено на GitHub Pages'
    },
    en: {
      title: 'Baxcol — websites for local businesses',
      nav_services: 'Services', nav_work: 'Work', nav_learning: 'Learning', nav_contact: 'Contact',
      h1: 'Simple, fast websites for local businesses',
      lead: 'One-page sites, mobile-friendly fixes and small updates for your existing website. I work in writing: you describe the task briefly, and I reply with a plan and timeline.',
      cta: 'Email me',
      services_h: 'How I can help',
      s1_h: 'One-page business site', s1_p: 'One page with who you are, what you offer, prices, opening hours, contacts and a map. Works well on a phone.',
      s2_h: 'Mobile adaptation', s2_p: 'If your site is hard to read on a smartphone, I will fix the layout, buttons and text.',
      s3_h: 'Small updates', s3_p: 'Update prices and texts, add a "call us" button, fix mistakes on a page.',
      price_note: 'I give the price after you describe the task, with no hidden extras.',
      work_h: 'Work',
      w1_h: 'Habit & study tracker',
      w1_p: 'A web app that combines habits and studying: sessions, percentages, daily, weekly and monthly statistics, a calendar, days off, offline mode and installation on a phone. Written in plain HTML, CSS and JavaScript, no frameworks.',
      w1_note: 'The interface is available in English, Ukrainian and Russian.',
      w1_open: 'Open the app', w1_code: 'Code on GitHub',
      w2_h: 'Demo: barbershop one-page site',
      w2_p: 'A one-page site for a fictional barbershop: prices, opening hours with an “open now” status, and contacts. Works well on a phone, no frameworks.',
      w2_note: 'A demonstration concept, the business is fictional.',
      w2_open: 'Open the demo',
      w3_h: 'Demo: coffee shop one-page site',
      w3_p: 'A one-page site for a fictional coffee shop: menu with prices, an “open now” status, opening hours and contacts. Made to open from a QR code on the table.',
      w3_note: 'A demonstration concept, the business is fictional.',
      w3_open: 'Open the demo',
      w4_h: 'Demo: restaurant one-page site',
      w4_p: 'A one-page site for a fictional restaurant: tabbed menu, a business lunch, an “open now” status and contacts. Light and dark theme.',
      w4_note: 'A demonstration concept, the business is fictional.',
      w4_open: 'Open the demo',
      learn_h: 'Learning',
      l1_t: 'freeCodeCamp: Legacy Responsive Web Design V8', l1_d: '≈300 hours, 17 September 2026', l1_link: 'verify certificate',
      l2_t: 'SoloLearn: Introduction to JavaScript', l2_d: '1 July 2026',
      l_cw: 'Codewars: 4 kyu (JavaScript), 168 katas completed.',
      l3: '130+ days of continuous practice in HTML, CSS and JavaScript.',
      contact_h: 'Contact',
      contact_p: 'For now I communicate in writing only, by email. Describe the task in a few sentences and add a link to your website if you have one.',
      contact_btn: 'Email me',
      mail_subject: 'Website inquiry',
      mail_missing: 'The email address will appear soon.',
      foot: 'Built on GitHub Pages'
    }
  };

  var lang = 'uk';
  try {
    var saved = localStorage.getItem('portfolio.lang');
    if (saved === 'uk' || saved === 'en') lang = saved;
  } catch (e) { /* без запам'ятовування теж працює */ }

  function setMail() {
    var a = document.getElementById('mail'), t = document.getElementById('mailtext');
    if (!a || !t) return;
    if (!CONTACT_EMAIL) {
      a.style.display = 'none';
      t.textContent = T[lang].mail_missing;
      return;
    }
    a.style.display = '';
    a.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(T[lang].mail_subject);
    t.textContent = CONTACT_EMAIL;
  }

  function setLang(l) {
    lang = l;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var v = T[l][nodes[i].getAttribute('data-i18n')];
      if (v !== undefined) nodes[i].textContent = v;
    }
    var btns = document.querySelectorAll('.lang button');
    for (var j = 0; j < btns.length; j++) {
      var on = btns[j].getAttribute('data-lang') === l;
      btns[j].className = on ? 'on' : '';
      btns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    document.documentElement.lang = l;
    document.title = T[l].title;
    setMail();
    try { localStorage.setItem('portfolio.lang', l); } catch (e) { /* не страшно */ }
  }

  var btns = document.querySelectorAll('.lang button');
  for (var k = 0; k < btns.length; k++) {
    btns[k].addEventListener('click', function () { setLang(this.getAttribute('data-lang')); });
  }

  setLang(lang);

  /* ---------- Зайці внизу: один зайчик на кожну роботу ---------- */
  var SVG = '<svg viewBox="0 0 64 64" width="52" height="52" focusable="false">' +
    '<ellipse class="ear l" cx="24" cy="15" rx="5" ry="13"/>' +
    '<ellipse class="ear r" cx="39" cy="15" rx="5" ry="13"/>' +
    '<ellipse class="in l" cx="24" cy="16" rx="2.2" ry="8.5"/>' +
    '<ellipse class="in r" cx="39" cy="16" rx="2.2" ry="8.5"/>' +
    '<ellipse cx="32" cy="50" rx="16" ry="12"/>' +
    '<circle cx="32" cy="34" r="13"/>' +
    '<ellipse cx="22" cy="60" rx="7" ry="3.6"/><ellipse cx="42" cy="60" rx="7" ry="3.6"/>' +
    '<circle class="eye" cx="26.5" cy="33" r="1.9"/><circle class="eye" cx="37.5" cy="33" r="1.9"/>' +
    '<ellipse class="eye" cx="32" cy="38" rx="2" ry="1.3"/>' +
    '<ellipse class="arm l" cx="17" cy="50" rx="4" ry="8.5"/>' +
    '<ellipse class="arm r" cx="47" cy="50" rx="4" ry="8.5"/></svg>';

  var strip = document.getElementById('bunnies');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canAnimate = !!(document.createElement('div').animate) && !reduce;
  var onScreen = true, BW = 52;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function makeBunny(i, count) {
    var outer = document.createElement('div'), mv = document.createElement('div'), fl = document.createElement('div');
    outer.className = 'bun'; mv.className = 'mv'; fl.className = 'fl';
    fl.innerHTML = SVG; mv.appendChild(fl); outer.appendChild(mv); strip.appendChild(outer);
    var W = function () { return Math.max(strip.clientWidth - BW, 0); };
    var x = (count === 1 ? 0.5 : (i + 0.5) / count) * W();
    var dir = Math.random() < 0.5 ? -1 : 1;
    function place() { outer.style.transform = 'translateX(' + Math.round(x) + 'px)'; fl.style.transform = 'scaleX(' + dir + ')'; }
    if (count > 5 && i % 2) outer.style.bottom = '12px'; // когда зайчиков много, они стоят в два ряда
    place();

    // нажали на зайчика: он замирает и закрывает глазки лапками
    var shy = false, shyT = null, cur = null;
    outer.addEventListener('click', function () {
      shy = true;
      outer.classList.add('shy');
      if (cur) { try { cur.finish(); } catch (e) { /* уже закончилась */ } }
      clearTimeout(shyT);
      shyT = setTimeout(function () { shy = false; outer.classList.remove('shy'); }, 2600);
    });
    if (!canAnimate) return;

    function clampDx(dx) { var nx = Math.max(0, Math.min(W(), x + dx)); return nx - x; }
    function run(frames, ms, dx, done) {
      var a = mv.animate(frames, { duration: ms, easing: 'ease-in-out' });
      cur = a;
      a.onfinish = function () { cur = null; x += dx; place(); done(); };
    }
    function next() { setTimeout(act, rnd(1400, 3600)); }
    function act() {
      if (shy || !onScreen || document.hidden) { return setTimeout(act, 500); }
      var kind = pick(['hop', 'hop', 'hop', 'roll', 'fall', 'twitch']);
      var dx = clampDx(pick([-1, 1]) * rnd(50, 130));
      if (kind !== 'twitch' && Math.abs(dx) < 20) dx = clampDx(-dx || 60);
      if (dx !== 0) { dir = dx > 0 ? 1 : -1; fl.style.transform = 'scaleX(' + dir + ')'; }
      if (kind === 'hop') {
        run([{ transform: 'translate(0,0) scale(1,1)' }, { transform: 'translate(' + dx * 0.15 + 'px,0) scale(1.08,.88)', offset: 0.15 },
          { transform: 'translate(' + dx * 0.5 + 'px,-34px) scale(.95,1.06)', offset: 0.5 }, { transform: 'translate(' + dx + 'px,0) scale(1.1,.86)', offset: 0.9 },
          { transform: 'translate(' + dx + 'px,0) scale(1,1)' }], 720, dx, next);
      } else if (kind === 'roll') {
        var turns = dir * 360 * Math.max(1, Math.round(Math.abs(dx) / 55));
        run([{ transform: 'translate(0,0) rotate(0deg)' }, { transform: 'translate(' + dx + 'px,0) rotate(' + turns + 'deg)' }], 1000, dx, next);
      } else if (kind === 'fall') {
        var fdx = clampDx(dir * 30);
        run([{ transform: 'translate(0,0) rotate(0deg)' }, { transform: 'translate(' + fdx * 0.4 + 'px,-14px) rotate(' + dir * 40 + 'deg)', offset: 0.2 },
          { transform: 'translate(' + fdx + 'px,6px) rotate(' + dir * 90 + 'deg)', offset: 0.4 }, { transform: 'translate(' + fdx + 'px,6px) rotate(' + dir * 90 + 'deg)', offset: 0.75 },
          { transform: 'translate(' + fdx + 'px,0) rotate(0deg)' }], 1700, fdx, next);
      } else {
        var ears = fl.querySelectorAll('.ear, .in');
        for (var e = 0; e < ears.length; e++) ears[e].classList.add('wig');
        setTimeout(function () { for (var e2 = 0; e2 < ears.length; e2++) ears[e2].classList.remove('wig'); next(); }, 900);
      }
    }
    setTimeout(act, rnd(500, 2000) + i * 400);
  }

  if (strip) {
    var count = Math.max(1, document.querySelectorAll('.card.work').length);
    for (var b = 0; b < count; b++) makeBunny(b, count);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; }).observe(strip);
    }
  }
})();
