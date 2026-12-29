'use strict';
(() => {
  // Turkce sayfanin kendisinde, Ingilizce data-en... alanlarinda durur.
  const kok = document.documentElement, AL = ['href', 'src', 'alt', 'aria-label'], akis = document.querySelector('.akis');
  const metin = [...document.querySelectorAll('[data-en]')].map(o => [o, o.textContent, o.dataset.en]);
  const alan = AL.flatMap(a => [...document.querySelectorAll(`[data-en-${a}]`)].map(o => [o, a, o.getAttribute(a), o.getAttribute('data-en-' + a)]));
  function dil(d) {
    kok.lang = d; const i = d === 'en' ? 1 : 0;
    metin.forEach(m => { m[0].textContent = m[1 + i]; });
    alan.forEach(m => { if (m[0].getAttribute(m[1]) !== m[2 + i]) m[0].setAttribute(m[1], m[2 + i]); });
    document.title = window.BASLIK[0][i]; document.querySelector('meta[name=description]').content = window.BASLIK[1][i];
    document.querySelectorAll('[data-dil]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dil === d));
    // Planli video, yayin saati gelince kendiliginden gorunur.
    document.querySelectorAll('[data-tr-saat]').forEach(f => { f.hidden = Date.now() < Date.parse(f.getAttribute(`data-${d}-saat`)); });
    akis.classList.toggle('bes', akis.querySelectorAll('figure:not([hidden])').length > 4);
  }
  let kayit = null; try { kayit = localStorage.getItem('dil'); } catch { /* kapali olabilir */ }
  const adres = new URLSearchParams(location.search).get('lang');
  dil([adres, kayit].find(x => x === 'tr' || x === 'en') || (/^tr/i.test(navigator.language) ? 'tr' : 'en'));
  document.querySelectorAll('[data-dil]').forEach(b => b.addEventListener('click', () => { dil(b.dataset.dil); try { localStorage.setItem('dil', b.dataset.dil); } catch { /* kapali olabilir */ } }));
})();
