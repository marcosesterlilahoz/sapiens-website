// Visit statistics (Google Analytics 4) for sapiensrobotics.ai, sapiens.industries and /es.
// Paste the measurement ID below. While it is empty, nothing loads and nothing is recorded.
(function () {
  'use strict';
  var ID = 'G-QCFJHPRBKD'; // property "Sapiens website" in Google Analytics
  var q = new URLSearchParams(location.search), store = window.localStorage, key = 'sapiens-visits';
  function get(k) { try { return store.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { store.setItem(k, v); } catch (e) {} }
  // Founders: open /?team=1 once in each browser and your own visits stop counting. /?team=0 undoes it.
  if (q.get('team') === '1') set('sapiens-team', '1');
  if (q.get('team') === '0') set('sapiens-team', '0');
  var local = /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:';
  var test = local && q.get('visits') === 'test'; // on this computer: prints the events, sends nothing
  if (!test && (!ID || local || get('sapiens-team') === '1' || navigator.globalPrivacyControl)) return;

  var es = document.documentElement.lang === 'es', on = false;
  function send(name, data) {
    if (!on) return;
    data = data || {}; data.site_language = es ? 'es' : 'en';
    if (test) { (window.__visits = window.__visits || []).push([name, data]); return; }
    window.gtag('event', name, data);
  }
  function start() {
    if (on) return; on = true;
    if (!test) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      window.gtag('js', new Date());
      window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
      var s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
      document.head.appendChild(s);
    }
    watch();
  }

  // What people do on the page. The email address itself is never sent.
  function watch() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('a,button'); if (!el) return;
      if (el.id === 'visit') return send('contact_start_pilot');
      if (el.id === 'email') return send(el.tagName === 'A' ? 'contact_email_open' : 'contact_email_shown');
      var to = el.getAttribute('href') || '';
      if (to.charAt(0) !== '#') return;
      var place = el.closest('.hero') ? 'hero' : el.closest('header') ? 'menu' : 'page';
      send('button_click', { button: el.classList.contains('hero-tag') ? 'careers' : to === '#contact' ? 'contact' : to.slice(1), place: place });
    }, true);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (list) {
        list.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); send('section_view', { section: x.target.id }); } });
      }, { rootMargin: '-35% 0px -35% 0px' });
      ['what', 'robots', 'about', 'contact'].forEach(function (id) { var n = document.getElementById(id); if (n) io.observe(n); });
    }
  }

  // Europe: ask first. Elsewhere: count from the start.
  var zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var europe = /^(Europe\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|Africa\/Ceuta|Asia\/Nicosia)/.test(zone) || q.get('ask') === '1';
  var said = get(key);
  if (said === 'no') return;
  if (!europe || said === 'yes') { start(); return; }
  var bar = document.createElement('div');
  bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', es ? 'Estadísticas de visitas' : 'Visit statistics');
  bar.style.cssText = 'position:fixed;left:16px;bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:60;max-width:calc(100vw - 32px);display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;padding:12px 14px;background:#fff;border:1px solid #C3CBDA;border-radius:6px;font:400 12px/1.5 "Geist Mono",monospace;color:#002663';
  var text = document.createElement('span'); text.textContent = es ? '¿Podemos contar tu visita con cookies? ' : 'May we count your visit with cookies? ';
  var more = document.createElement('a'); more.href = '/privacy.html'; more.textContent = es ? 'Privacidad' : 'Privacy'; text.appendChild(more); bar.appendChild(text);
  [[es ? 'Sí' : 'Yes', 'yes'], ['No', 'no']].forEach(function (o) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = o[0];
    b.style.cssText = 'height:32px;min-width:52px;padding:0 14px;border:1px solid #002663;border-radius:6px;background:#fff;color:#002663;font:500 12px/1 "Geist Mono",monospace;cursor:pointer';
    b.addEventListener('click', function (e) { e.stopPropagation(); set(key, o[1]); bar.remove(); if (o[1] === 'yes') start(); });
    bar.appendChild(b);
  });
  document.body.appendChild(bar);
})();
