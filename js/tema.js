'use strict';

// Bu dosya <head> içinde hemen çalışır. Böylece koyu tema seçiliyken
// sayfa açılırken kısa süre beyaz görünmez.
(function temayiUygula() {
  let kayitliTema = null;
  try {
    kayitliTema = localStorage.getItem('aski-tema');
  } catch (hata) {
    // Tarayıcı depolamayı engellediyse sistem tercihi kullanılır.
  }
  const sistemKoyu = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const koyuMu = kayitliTema ? kayitliTema === 'koyu' : sistemKoyu;
  document.documentElement.classList.toggle('karanlik', koyuMu);
})();
