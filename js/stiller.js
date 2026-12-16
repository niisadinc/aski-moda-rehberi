'use strict';

// Stiller sayfası: arama, sezon/dönem filtresi, sıralama ve favoriler.

const aramaKutusu = document.querySelector('#arama');
const siralamaSecimi = document.querySelector('#siralama');
const favoriFiltresi = document.querySelector('#favori-filtresi');
const favoriSayisi = document.querySelector('#favori-sayisi');
const grupFiltreleri = document.querySelector('#grup-filtreleri');
const listeDurumu = document.querySelector('#liste-durumu');
const stilListesi = document.querySelector('#stil-listesi');

const secim = { grup: 'tumu', yalnizFavoriler: false };
let gruplar = new Map();
let stiller = [];

// Her stil için aranacak kelimeleri bir kez hazırlar. Arama kelime başına göre
// yapılır; yoksa "kis" yazınca "çekiş" gibi ilgisiz kelimeler de bulunur.
function aramaMetniEkle(stil, markaAdlari) {
  const parcalar = [
    stil.ad, stil.ozet, stil.aciklama, gruplar.get(stil.grup).ad,
    ...stil.parcalar,
    ...stil.renkler.map((renk) => renk.ad),
    ...stil.markalar.map((id) => markaAdlari.get(id))
  ];
  return { ...stil, aranacakKelimeler: aramaMetni(parcalar.join(' ')).split(/[^a-z0-9]+/) };
}

function grubaUyuyor(stil) {
  return secim.grup === 'tumu'
    || secim.grup === stil.grup
    || secim.grup === gruplar.get(stil.grup).tur;
}

function filtreleVeSirala() {
  const kelimeler = aramaMetni(aramaKutusu.value).split(/[^a-z0-9]+/).filter(Boolean);
  const favoriler = favorileriOku();

  const sonuc = stiller.filter((stil) =>
    grubaUyuyor(stil)
    && (!secim.yalnizFavoriler || favoriler.includes(stil.id))
    && kelimeler.every((kelime) => stil.aranacakKelimeler.some((aday) => aday.startsWith(kelime)))
  );

  if (siralamaSecimi.value === 'ad') {
    sonuc.sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  } else if (siralamaSecimi.value === 'yeni') {
    // Sezonlar güncel sayılır ve önce gelir; dönemler yeniden eskiye dizilir.
    const yil = (stil) => parseInt(stil.grup, 10) || 9999;
    sonuc.sort((a, b) => yil(b) - yil(a));
  }
  return sonuc;
}

function durumMetni(sonucSayisi) {
  if (sonucSayisi > 0) return `${sonucSayisi} stil gösteriliyor`;
  if (secim.yalnizFavoriler && favorileriOku().length === 0) {
    return 'Henüz favorin yok. Bir stilin altındaki “Favoriye ekle” düğmesine bas.';
  }
  return 'Bu seçime uyan stil yok. Başka bir kelime dene ya da filtreleri kaldır.';
}

function favoriSayisiniGuncelle() {
  favoriSayisi.textContent = favorileriOku().length;
}

function listeyiCiz() {
  const sonuc = filtreleVeSirala();
  favoriSayisiniGuncelle();
  seciliFiltreyiIsaretle(grupFiltreleri, secim.grup);
  stilListesi.replaceChildren(
    ...sonuc.map((stil) => stilKartiOlustur(stil, gruplar.get(stil.grup).ad, favoriDegisti))
  );
  durumGoster(listeDurumu, durumMetni(sonuc.length));
}

function favoriDegisti() {
  if (secim.yalnizFavoriler) {
    listeyiCiz();
    favoriFiltresi.focus(); // Basılan düğme listeden kalktığı için odak taşınır
  } else {
    favoriSayisiniGuncelle();
  }
}

function grupSec(grupId) {
  secim.grup = grupId;
  // Seçim adrese yazılır; sayfa yenilenince ya da paylaşılınca korunur.
  const adres = grupId === 'tumu' ? 'stiller.html' : `stiller.html?grup=${encodeURIComponent(grupId)}`;
  history.replaceState(null, '', adres);
  listeyiCiz();
}

function filtreleriHazirla() {
  const secenekler = [
    ['tumu', 'Tümü'],
    ['sezon', 'Sezonlar'],
    ['donem', 'Dönemler'],
    ...[...gruplar.values()].map((grup) => [grup.id, grup.ad])
  ];
  secenekler.forEach(([deger, metin]) => {
    grupFiltreleri.append(filtreDugmesiOlustur(deger, metin, grupSec));
  });

  const adrestekiGrup = new URLSearchParams(location.search).get('grup');
  if (secenekler.some(([deger]) => deger === adrestekiGrup)) secim.grup = adrestekiGrup;

  aramaKutusu.addEventListener('input', listeyiCiz);
  siralamaSecimi.addEventListener('change', listeyiCiz);
  favoriFiltresi.addEventListener('click', () => {
    secim.yalnizFavoriler = !secim.yalnizFavoriler;
    favoriFiltresi.setAttribute('aria-pressed', String(secim.yalnizFavoriler));
    listeyiCiz();
  });
}

async function stillerSayfasiniBaslat() {
  const veri = await modaVerisiniGetir(listeDurumu);
  if (!veri) return;
  gruplar = new Map(veri.gruplar.map((grup) => [grup.id, grup]));
  const markaAdlari = new Map(veri.markalar.map((marka) => [marka.id, marka.ad]));
  stiller = veri.stiller.map((stil) => aramaMetniEkle(stil, markaAdlari));
  filtreleriHazirla();
  listeyiCiz();
}

stillerSayfasiniBaslat();
