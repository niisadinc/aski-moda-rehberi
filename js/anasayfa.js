'use strict';

// Ana sayfa: dönem rayı, hava durumuna göre öneri ve sezon kartları.

const SEHIR_ANAHTARI = 'aski-sehir';
const SEHIRLER = [
  { ad: 'Adana', enlem: 37.0, boylam: 35.32 },
  { ad: 'Ankara', enlem: 39.93, boylam: 32.86 },
  { ad: 'Antalya', enlem: 36.9, boylam: 30.7 },
  { ad: 'Bursa', enlem: 40.19, boylam: 29.06 },
  { ad: 'Diyarbakır', enlem: 37.91, boylam: 40.24 },
  { ad: 'Erzurum', enlem: 39.9, boylam: 41.27 },
  { ad: 'İstanbul', enlem: 41.01, boylam: 28.98 },
  { ad: 'İzmir', enlem: 38.42, boylam: 27.14 },
  { ad: 'Rize', enlem: 41.02, boylam: 40.52 },
  { ad: 'Trabzon', enlem: 41.0, boylam: 39.72 }
];

const sehirSecimi = document.querySelector('#sehir');
const havaSonucu = document.querySelector('#hava-sonucu');
const havaOnerileri = document.querySelector('#hava-onerileri');
const havaTekrarDugmesi = document.querySelector('#hava-tekrar');
let sonIstekNo = 0;

/* ---------- Dönem rayı ---------- */

function donemRayiniCiz(veri) {
  const ray = document.querySelector('#donem-rayi');
  veri.gruplar
    .filter((grup) => grup.tur === 'donem')
    .forEach((grup) => {
      const stil = veri.stiller.find((aday) => aday.grup === grup.id);
      const parca = baglantiOlustur(stilAdresi(stil), undefined, 'ray-parca');
      parca.append(
        gorselOlustur(stil),
        ogeOlustur('strong', '', grup.ad),
        ogeOlustur('span', '', stil.ad)
      );
      ray.append(parca);
    });
}

/* ---------- Hava durumu (Open-Meteo, anahtar gerektirmez) ---------- */

// WMO hava kodunu Türkçe açıklamaya çevirir.
function havaAciklamasi(kod) {
  if (kod === 0) return 'açık';
  if (kod <= 3) return 'bulutlu';
  if (kod <= 48) return 'sisli';
  if ((kod >= 71 && kod <= 77) || kod === 85 || kod === 86) return 'karlı';
  if (kod >= 95) return 'fırtınalı';
  return 'yağmurlu';
}

// Sıcaklık bir aralığın içindeyse puan 0'a yakındır, dışındaysa uzaklık kadardır.
function sicaklikUzakligi(stil, sicaklik) {
  const [alt, ust] = stil.sicaklik;
  if (sicaklik < alt) return alt - sicaklik;
  if (sicaklik > ust) return sicaklik - ust;
  return Math.abs(sicaklik - (alt + ust) / 2) / 100;
}

function sicakligaUygunStiller(stiller, sicaklik) {
  return stiller
    .filter((stil) => stil.sicaklik)
    .sort((a, b) => sicaklikUzakligi(a, sicaklik) - sicaklikUzakligi(b, sicaklik))
    .slice(0, 2);
}

// İlk üç parçayı tek cümle gibi yazar: "Uzun yün kaban, kalın örgü atkı, ..."
function parcaOzeti(parcalar) {
  const [ilk, ...digerleri] = parcalar.slice(0, 3);
  return [ilk, ...digerleri.map((parca) => parca.toLocaleLowerCase('tr'))].join(', ');
}

function havaOnerisiOlustur(stil) {
  const oneri = baglantiOlustur(stilAdresi(stil), undefined, 'hava-oneri');
  oneri.style.setProperty('--kart-rengi', stil.zemin);
  const metin = ogeOlustur('div');
  metin.append(
    ogeOlustur('strong', '', stil.ad),
    ogeOlustur('span', '', parcaOzeti(stil.parcalar))
  );
  oneri.append(gorselOlustur(stil), metin);
  return oneri;
}

async function havayaGoreOner(stiller) {
  const sehir = SEHIRLER.find((aday) => aday.ad === sehirSecimi.value);
  // Şehir hızlıca değiştirilirse eski isteğin cevabı yok sayılır.
  sonIstekNo += 1;
  const istekNo = sonIstekNo;
  havaTekrarDugmesi.classList.add('gizli');
  havaSonucu.textContent = `${sehir.ad} için hava durumu yükleniyor…`;

  try {
    const adres = 'https://api.open-meteo.com/v1/forecast'
      + `?latitude=${sehir.enlem}&longitude=${sehir.boylam}`
      + '&current=temperature_2m,weather_code&timezone=auto';
    const { current } = await jsonGetir(adres);
    if (istekNo !== sonIstekNo) return;

    const sicaklik = Math.round(current.temperature_2m);
    const aciklama = havaAciklamasi(current.weather_code);
    const semsiye = ['yağmurlu', 'fırtınalı'].includes(aciklama) ? ' Şemsiyeni unutma.' : '';
    havaSonucu.textContent = `${sehir.ad} şu an ${sicaklik}°C ve ${aciklama}.${semsiye}`;
    havaOnerileri.replaceChildren(...sicakligaUygunStiller(stiller, sicaklik).map(havaOnerisiOlustur));
  } catch (hata) {
    if (istekNo !== sonIstekNo) return;
    havaSonucu.textContent = 'Hava durumu alınamadı. Bağlantını kontrol edip tekrar dene.';
    havaOnerileri.replaceChildren();
    havaTekrarDugmesi.classList.remove('gizli');
  }
}

function havaBolumunuHazirla(stiller) {
  SEHIRLER.forEach((sehir) => sehirSecimi.append(ogeOlustur('option', '', sehir.ad)));
  const kayitliSehir = depodanOku(SEHIR_ANAHTARI, 'İstanbul');
  const gecerliMi = SEHIRLER.some((sehir) => sehir.ad === kayitliSehir);
  sehirSecimi.value = gecerliMi ? kayitliSehir : 'İstanbul';

  sehirSecimi.addEventListener('change', () => {
    depoyaYaz(SEHIR_ANAHTARI, sehirSecimi.value);
    havayaGoreOner(stiller);
  });
  havaTekrarDugmesi.addEventListener('click', () => havayaGoreOner(stiller));
  havayaGoreOner(stiller);
}

/* ---------- Sezon kartları ---------- */

function sezonBolumunuHazirla(veri) {
  const sezonlar = veri.gruplar.filter((grup) => grup.tur === 'sezon');
  const dugmeler = document.querySelector('#sezon-dugmeleri');
  const kartlar = document.querySelector('#sezon-kartlari');
  const buAy = new Date().getMonth() + 1;

  function sezonuGoster(sezonId) {
    const sezon = sezonlar.find((aday) => aday.id === sezonId);
    document.querySelector('#sezon-baslik').textContent = `${sezon.ad} stilleri`;
    document.querySelector('#sezon-notu').textContent = sezon.not;
    seciliFiltreyiIsaretle(dugmeler, sezonId);
    kartlar.replaceChildren(
      ...veri.stiller
        .filter((stil) => stil.grup === sezonId)
        .map((stil) => stilKartiOlustur(stil, sezon.ad))
    );
  }

  sezonlar.forEach((sezon) => {
    dugmeler.append(filtreDugmesiOlustur(sezon.id, sezon.ad, sezonuGoster));
  });
  // Sayfa, içinde bulunulan ayın sezonuyla açılır.
  sezonuGoster(sezonlar.find((sezon) => sezon.aylar.includes(buAy)).id);
}

async function anaSayfayiBaslat() {
  const veri = await modaVerisiniGetir(document.querySelector('#ray-durumu'));
  if (!veri) return;
  donemRayiniCiz(veri);
  havaBolumunuHazirla(veri.stiller);
  sezonBolumunuHazirla(veri);
}

anaSayfayiBaslat();
