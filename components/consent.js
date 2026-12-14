/*
 * Anadoa Naturhaus – Cookie-Einwilligung (DSGVO / TDDDG)
 * Google Tag Manager wird erst NACH aktiver Einwilligung geladen.
 * Zusätzlich wird Google Consent Mode v2 gesetzt (Standard: alles abgelehnt).
 * Einstellungen jederzeit erneut öffnen: window.anadoaConsent.open()
 */
(function () {
  var KEY = 'anadoa-consent-v1';
  var GTM_ID = 'GTM-K2P899XX';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  if (!window.gtag) window.gtag = gtag;

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted'
  });

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { } }

  var gtmLoaded = false;
  function loadGTM() {
    if (gtmLoaded) return;
    gtmLoaded = true;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function grantAll() {
    gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
    loadGTM();
  }

  function clearTrackingCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat|_gcl|_fbp|_uet|IDE|_ttp)/.test(name)) {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  if (read() === 'all') grantAll();

  var box = null;

  function close() {
    if (box && box.parentNode) box.parentNode.removeChild(box);
    box = null;
  }

  function choose(value) {
    var before = read();
    save(value);
    close();
    if (value === 'all') {
      grantAll();
    } else if (before === 'all') {
      // Einwilligung widerrufen: Tracking-Cookies löschen und Seite neu laden,
      // damit bereits geladene Skripte nicht weiterlaufen.
      clearTrackingCookies();
      location.reload();
    }
  }

  function btnStyle(primary) {
    return 'flex:1 1 180px;min-height:46px;padding:12px 20px;border-radius:999px;font:600 15px/1.2 "Source Sans 3",system-ui,sans-serif;cursor:pointer;' +
      (primary
        ? 'background:#5f3c17;color:#fff;border:2px solid #5f3c17;'
        : 'background:#fff;color:#5f3c17;border:2px solid #5f3c17;');
  }

  function open() {
    if (box) return;
    box = document.createElement('div');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'false');
    box.setAttribute('aria-labelledby', 'anadoa-consent-title');
    box.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:640px;margin:0 auto;' +
      'background:#fbf5eb;color:#2C2623;border:1px solid #c19768;border-radius:20px;box-shadow:0 20px 50px rgba(44,38,35,.25);' +
      'padding:22px 22px 18px;font:400 15px/1.55 "Source Sans 3",system-ui,sans-serif;';
    box.innerHTML =
      '<p id="anadoa-consent-title" style="margin:0 0 6px;font:700 19px/1.3 Fraunces,Georgia,serif;color:#5f3c17;">Ihre Privatsphäre ist uns wichtig</p>' +
      '<p style="margin:0 0 16px;">Wir verwenden technisch notwendige Speicherungen, damit diese Website funktioniert. ' +
      'Mit Ihrer Einwilligung nutzen wir zusätzlich den Google Tag Manager und Google-Dienste für Statistik und Marketing. ' +
      'Dabei können Daten an Google, auch in die USA, übermittelt werden. Ihre Einwilligung ist freiwillig und jederzeit ' +
      'über „Cookie-Einstellungen“ im Footer widerrufbar. Mehr in der <a href="datenschutz.html" style="color:#5f3c17;text-decoration:underline;">Datenschutzerklärung</a>.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
      '<button type="button" data-c="necessary" style=\'' + btnStyle(false) + '\'>Nur notwendige</button>' +
      '<button type="button" data-c="all" style=\'' + btnStyle(true) + '\'>Alle akzeptieren</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]');
      if (b) choose(b.getAttribute('data-c'));
    });
    document.body.appendChild(box);
    var first = box.querySelector('button');
    if (first && !read()) { try { first.focus({ preventScroll: true }); } catch (e) { } }
  }

  window.anadoaConsent = { open: open, get: read };

  function init() {
    if (!read()) open();
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); open(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
