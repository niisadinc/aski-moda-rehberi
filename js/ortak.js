'use strict';

// Tüm sayfaların kullandığı yardımcı fonksiyonlar, menü, tema ve favoriler.

const FAVORI_ANAHTARI = 'aski-favoriler';

/* ---------- localStorage ---------- */

function depodanOku(anahtar, varsayilan) {
  try {
    const deger = JSON.parse(localStorage.getItem(anahtar));
    return deger === null ? varsayilan : deger;
  } catch (hata) {
    return varsayilan;
  }
}

function depoyaYaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
    return true;
  } catch (hata) {
    return false;
  }
}

/* ---------- DOM yardımcıları ---------- */

// Öğe oluşturur. Metin her zaman textContent ile yazılır, innerHTML kullanılmaz.
function ogeOlustur(etiket, sinif, metin) {
  const oge = document.createElement(etiket);
  if (sinif) oge.className = sinif;
  if (metin !== undefined) oge.textContent = metin;
  return oge;
}

function baglantiOlustur(adres, metin, sinif) {
  const baglanti = ogeOlustur('a', sinif, metin);
  baglanti.href = adres;
  return baglanti;
}

function gorselOlustur(stil) {
  const gorsel = ogeOlustur('img');
  gorsel.src = stil.gorsel;
  gorsel.alt = stil.alt;
  gorsel.loading = 'lazy';
  gorsel.decoding = 'async';
  gorsel.width = 300;
  gorsel.height = 400;
  return gorsel;
}

function durumGoster(oge, metin, hataMi = false) {
  oge.textContent = metin;
  oge.classList.toggle('hatali', hataMi);
}

function stilAdresi(stil) {
  return `stil.html?id=${encodeURIComponent(stil.id)}`;
}

// "Kış" ile "kis" aynı sonucu versin diye Türkçe harfleri sadeleştirir.
function aramaMetni(metin) {
  return metin
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .replace(/’/g, "'");
}

/* ---------- Veri çekme ---------- */

async function jsonGetir(adres) {
  const yanit = await fetch(adres);
  if (!yanit.ok) throw new Error(`Sunucu ${yanit.status} döndürdü`);
  return yanit.json();
}

// data.json dosyasını çeker; yükleniyor ve hata durumunu ekrana yazar.
// Hata olursa null döner, çağıran sayfa işlemi durdurur.
async function modaVerisiniGetir(durumOgesi) {
  durumGoster(durumOgesi, 'Yükleniyor…');
  try {
    const veri = await jsonGetir('data.json');
    durumGoster(durumOgesi, '');
    return veri;
  } catch (hata) {
    if (typeof MODA_YEDEK_VERISI !== 'undefined') {
      durumGoster(durumOgesi, '');
      return MODA_YEDEK_VERISI;
    }
    const aciklama = location.protocol === 'file:'
      ? 'Veriler yüklenemedi. Dosya doğrudan açıldığında tarayıcı data.json’u engeller; siteyi VS Code Live Server ile aç.'
      : 'Veriler yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.';
    durumGoster(durumOgesi, aciklama, true);
    return null;
  }
}

/* ---------- Favoriler ---------- */

function favorileriOku() {
  const kayit = depodanOku(FAVORI_ANAHTARI, []);
  return Array.isArray(kayit) ? kayit : [];
}

function favoriDegistir(stilId) {
  const favoriler = favorileriOku();
  const yeniListe = favoriler.includes(stilId)
    ? favoriler.filter((id) => id !== stilId)
    : [...favoriler, stilId];
  depoyaYaz(FAVORI_ANAHTARI, yeniListe);
}

function favoriDugmesiOlustur(stil, degisince) {
  const dugme = ogeOlustur('button', 'dugme favori');
  dugme.type = 'button';

  function gorunumuGuncelle() {
    const favoriMi = favorileriOku().includes(stil.id);
    dugme.textContent = favoriMi ? '♥ Favorilerde' : '♡ Favoriye ekle';
    dugme.setAttribute('aria-pressed', String(favoriMi));
  }

  dugme.addEventListener('click', () => {
    favoriDegistir(stil.id);
    gorunumuGuncelle();
    if (degisince) degisince();
  });

  gorunumuGuncelle();
  return dugme;
}

/* ---------- Stil kartı ---------- */

function stilKartiOlustur(stil, grupAdi, favoriDegisince) {
  const kart = ogeOlustur('article', 'kart');
  kart.style.setProperty('--kart-rengi', stil.zemin);

  const gorselAlani = ogeOlustur('div', 'kart-gorsel');
  gorselAlani.append(gorselOlustur(stil));

  const baslik = ogeOlustur('h3');
  baslik.append(baglantiOlustur(stilAdresi(stil), stil.ad));

  const govde = ogeOlustur('div', 'kart-govde');
  govde.append(
    ogeOlustur('p', 'kart-grup', grupAdi),
    baslik,
    ogeOlustur('p', '', stil.ozet),
    favoriDugmesiOlustur(stil, favoriDegisince)
  );

  kart.append(gorselAlani, govde);
  return kart;
}

/* ---------- Tek seçimli filtre düğmeleri ---------- */

function filtreDugmesiOlustur(deger, metin, secilince) {
  const dugme = ogeOlustur('button', 'filtre', metin);
  dugme.type = 'button';
  dugme.dataset.deger = deger;
  dugme.addEventListener('click', () => secilince(deger));
  return dugme;
}

function seciliFiltreyiIsaretle(kapsayici, deger) {
  kapsayici.querySelectorAll('.filtre').forEach((dugme) => {
    dugme.setAttribute('aria-pressed', String(dugme.dataset.deger === deger));
  });
}

/* ---------- Menü ve tema ---------- */

function menuyuHazirla() {
  const dugme = document.querySelector('#menu-dugmesi');
  const menu = document.querySelector('#ana-menu');

  function menuyuAyarla(acikMi) {
    menu.classList.toggle('acik', acikMi);
    dugme.setAttribute('aria-expanded', String(acikMi));
    dugme.textContent = acikMi ? 'Kapat' : 'Menü';
  }

  dugme.addEventListener('click', () => menuyuAyarla(!menu.classList.contains('acik')));

  document.addEventListener('keydown', (olay) => {
    if (olay.key === 'Escape' && menu.classList.contains('acik')) {
      menuyuAyarla(false);
      dugme.focus();
    }
  });
}

function temaDugmesiniHazirla() {
  const dugme = document.querySelector('#tema-dugmesi');
  const kok = document.documentElement;

  function metniGuncelle() {
    dugme.textContent = kok.classList.contains('karanlik') ? 'Açık tema' : 'Koyu tema';
  }

  dugme.addEventListener('click', () => {
    const koyuMu = kok.classList.toggle('karanlik');
    try {
      localStorage.setItem('aski-tema', koyuMu ? 'koyu' : 'acik');
    } catch (hata) {
      // Tercih saklanamazsa tema yalnızca bu sayfada değişir.
    }
    metniGuncelle();
  });

  metniGuncelle();
}

menuyuHazirla();
temaDugmesiniHazirla();
