/* Çerez onayı ve reklam ölçümü.
   Google etiketi yalnızca ziyaretçi "Kabul et" derse yüklenir. */
(function () {
  var ETIKET = 'AW-18631723335';
  var DONUSUM = ETIKET + '/fDT3CMrVj8sdEMeSprRF';
  var ANAHTAR = 'cerez-tercihi';
  var SURE = 180 * 24 * 60 * 60 * 1000; // 180 gün sonra yeniden sorulur
  var canli = /(^|\.)ozelmasajsalonu\.com\.tr$/.test(location.hostname);
  var yuklendi = false, sayilan = {}, bant;

  function oku() {
    try {
      var k = JSON.parse(localStorage.getItem(ANAHTAR));
      return k && Date.now() - k.t < SURE ? k.v : null;
    } catch (e) { return null; }
  }
  function yaz(v) {
    try { localStorage.setItem(ANAHTAR, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function etiketiYukle() {
    if (yuklendi) return;
    yuklendi = true;
    gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('js', new Date());
    gtag('config', ETIKET, { allow_ad_personalization_signals: false });
    if (!canli) return; // bilgisayarda denerken Google'a veri gitmesin
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ETIKET;
    document.head.appendChild(s);
  }

  function cerezleriSil() {
    document.cookie.split(';').forEach(function (c) {
      var ad = c.split('=')[0].trim();
      if (!/^_gcl/.test(ad)) return;
      ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (d) {
        document.cookie = ad + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }

  function sec(v) {
    yaz(v);
    bant.hidden = true;
    if (v === 'kabul') { etiketiYukle(); return; }
    cerezleriSil();
    if (yuklendi) location.reload(); // onay geri çekildi: etiket sayfadan kalksın
  }

  function bandiKur() {
    var st = document.createElement('style');
    st.textContent =
      '.cerez{position:fixed;left:16px;right:16px;bottom:16px;z-index:40;max-width:560px;margin:0 auto;background:#fffdf9;color:#1d2622;border:1px solid #d8ccb9;border-radius:16px;padding:18px 20px;box-shadow:0 10px 30px rgba(0,0,0,.28);font:15px/1.5 Figtree,system-ui,sans-serif}' +
      '.cerez[hidden]{display:none}.cerez p{margin:0 0 14px}.cerez a{color:#2e5a4f}' +
      '.cerez div{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '.cerez button{min-height:46px;border:0;border-radius:999px;background:#21423a;color:#f3ede3;font:700 15px Figtree,system-ui,sans-serif;cursor:pointer}' +
      '.cerez button:focus-visible,.cerez-ac:focus-visible{outline:3px solid #d9a441;outline-offset:3px}' +
      '.cerez-ac{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}' +
      '@media(max-width:760px){.cerez{bottom:76px;padding:12px 14px;font-size:13px}.cerez p{margin-bottom:10px}.cerez button{min-height:44px}}'; // randevu düğmeleri açıkta kalsın
    document.head.appendChild(st);
    bant = document.createElement('section');
    bant.className = 'cerez';
    bant.hidden = true;
    bant.setAttribute('aria-label', 'Çerez tercihi');
    bant.innerHTML = '<p>Reklamlarımızı ölçmek için Google çerezi kullanmak istiyoruz. Reddederseniz site aynı şekilde çalışır. <a href="gizlilik.html#cerezler">Ayrıntılar</a></p><div><button type="button">Reddet</button><button type="button">Kabul et</button></div>';
    var d = bant.querySelectorAll('button');
    d[0].onclick = function () { sec('ret'); };
    d[1].onclick = function () { sec('kabul'); };
    document.body.appendChild(bant);
  }

  bandiKur();
  document.querySelectorAll('.cerez-ac').forEach(function (b) {
    b.addEventListener('click', function () { bant.hidden = false; bant.querySelector('button').focus(); });
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !yuklendi) return;
    var tur = /^tel:/.test(a.href) ? 'telefon' : /^https:\/\/wa\.me\//.test(a.href) ? 'whatsapp' : '';
    if (!tur || sayilan[tur]) return; // aynı ziyarette aynı düğme bir kez sayılır
    sayilan[tur] = true;
    gtag('event', 'conversion', { send_to: DONUSUM, value: 1.0, currency: 'TRY' });
  });

  var tercih = oku();
  if (tercih === 'kabul') etiketiYukle();
  else if (!tercih) bant.hidden = false;
})();
