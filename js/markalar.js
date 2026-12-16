'use strict';

// Markalar sayfası: ülke ve segment filtresi, ada göre arama.

const markaArama = document.querySelector('#marka-arama');
const ulkeSecimi = document.querySelector('#ulke');
const segmentSecimi = document.querySelector('#segment');
const markaDurumu = document.querySelector('#marka-durumu');
const markaListesi = document.querySelector('#marka-listesi');

function secenekleriDoldur(secimKutusu, degerler) {
  const benzersiz = [...new Set(degerler)].sort((a, b) => a.localeCompare(b, 'tr'));
  secimKutusu.append(...benzersiz.map((deger) => ogeOlustur('option', '', deger)));
}

function resmiSiteSatiriOlustur(marka) {
  const satir = ogeOlustur('p', 'marka-site');
  const baglanti = baglantiOlustur(marka.site, 'Resmî site ↗');
  baglanti.target = '_blank';
  baglanti.rel = 'noopener noreferrer';
  baglanti.setAttribute('aria-label', `${marka.ad} resmî site, yeni sekmede açılır`);
  satir.append(baglanti);
  return satir;
}

function markaKartiOlustur(marka, stiller) {
  const kart = ogeOlustur('article', 'marka');
  kart.id = marka.id;

  const stilBaglantilari = ogeOlustur('div', 'marka-stiller');
  stiller
    .filter((stil) => stil.markalar.includes(marka.id))
    .forEach((stil) => stilBaglantilari.append(baglantiOlustur(stilAdresi(stil), stil.ad)));

  const segment = marka.segment.toLocaleLowerCase('tr');
  kart.append(
    ogeOlustur('h2', '', marka.ad),
    ogeOlustur('p', 'marka-bilgi', `${marka.ulke}, ${marka.kurulus}. Segment: ${segment}`),
    ogeOlustur('p', '', marka.aciklama),
    stilBaglantilari
  );
  if (marka.site) kart.append(resmiSiteSatiriOlustur(marka));
  return kart;
}

function markalariCiz(veri) {
  const aranan = aramaMetni(markaArama.value.trim());
  const sonuc = veri.markalar.filter((marka) =>
    aramaMetni(marka.ad).includes(aranan)
    && (!ulkeSecimi.value || marka.ulke === ulkeSecimi.value)
    && (!segmentSecimi.value || marka.segment === segmentSecimi.value)
  );
  markaListesi.replaceChildren(...sonuc.map((marka) => markaKartiOlustur(marka, veri.stiller)));
  durumGoster(markaDurumu, sonuc.length > 0
    ? `${sonuc.length} marka gösteriliyor`
    : 'Bu seçime uyan marka yok. Filtrelerden birini kaldırmayı dene.');
}

// Kartlar sonradan oluştuğu için adresteki #marka hedefine elle gidilir.
function adrestekiMarkayaGit() {
  const hedefId = location.hash.slice(1);
  if (hedefId && document.getElementById(hedefId)) location.replace(`#${hedefId}`);
}

async function markalarSayfasiniBaslat() {
  const veri = await modaVerisiniGetir(markaDurumu);
  if (!veri) return;

  veri.markalar.sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  secenekleriDoldur(ulkeSecimi, veri.markalar.map((marka) => marka.ulke));
  secenekleriDoldur(segmentSecimi, veri.markalar.map((marka) => marka.segment));

  markaArama.addEventListener('input', () => markalariCiz(veri));
  ulkeSecimi.addEventListener('change', () => markalariCiz(veri));
  segmentSecimi.addEventListener('change', () => markalariCiz(veri));

  markalariCiz(veri);
  adrestekiMarkayaGit();
}

markalarSayfasiniBaslat();
