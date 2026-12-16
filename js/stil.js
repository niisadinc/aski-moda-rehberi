'use strict';

// Tek bir stilin ayrıntı sayfası. Hangi stil olduğu adresteki ?id= ile belirlenir.

const stilDurumu = document.querySelector('#stil-durumu');

function bolumOlustur(baslik, icerik) {
  const bolum = ogeOlustur('section');
  bolum.append(ogeOlustur('h2', '', baslik), icerik);
  return bolum;
}

function maddeListesiOlustur(maddeler) {
  const liste = ogeOlustur('ul', 'maddeler');
  liste.append(...maddeler.map((madde) => ogeOlustur('li', '', madde)));
  return liste;
}

function renkDugmesiOlustur(renk) {
  const dugme = ogeOlustur('button', 'renk');
  dugme.type = 'button';
  dugme.title = `${renk.kod} kodunu kopyala`;
  dugme.style.setProperty('--renk', renk.kod);
  const metin = ogeOlustur('span', '', renk.ad);
  dugme.append(metin);

  dugme.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(renk.kod);
      metin.textContent = 'Kopyalandı';
    } catch (hata) {
      metin.textContent = renk.kod; // Pano kapalıysa kod ekranda gösterilir
    }
    setTimeout(() => { metin.textContent = renk.ad; }, 1800);
  });
  return dugme;
}

function paletOlustur(renkler) {
  const palet = ogeOlustur('div', 'palet');
  palet.append(...renkler.map(renkDugmesiOlustur));
  return palet;
}

function markaBaglantilariOlustur(markaIdleri, markalar) {
  const liste = ogeOlustur('div', 'marka-stiller');
  markaIdleri.forEach((id) => {
    const marka = markalar.find((aday) => aday.id === id);
    liste.append(baglantiOlustur(`markalar.html#${marka.id}`, marka.ad));
  });
  return liste;
}

function ayrintiyiCiz(stil, veri) {
  const grup = veri.gruplar.find((aday) => aday.id === stil.grup);
  document.title = `${stil.ad} | Askı`;

  const gorselAlani = ogeOlustur('div', 'ayrinti-gorsel');
  gorselAlani.style.setProperty('--kart-rengi', stil.zemin);
  gorselAlani.append(gorselOlustur(stil));

  const giris = ogeOlustur('div');
  giris.append(
    baglantiOlustur(`stiller.html?grup=${grup.id}`, grup.ad, 'geri'),
    ogeOlustur('h1', '', stil.ad),
    ogeOlustur('p', '', stil.aciklama)
  );

  const oneriBasligi = grup.tur === 'donem' ? 'Bugün nasıl giyilir?' : 'Öneriler';
  const metin = ogeOlustur('div', 'ayrinti-metin');
  metin.append(
    giris,
    favoriDugmesiOlustur(stil),
    bolumOlustur('Renkler', paletOlustur(stil.renkler)),
    bolumOlustur('Gereken parçalar', maddeListesiOlustur(stil.parcalar)),
    bolumOlustur(oneriBasligi, maddeListesiOlustur(stil.oneriler)),
    bolumOlustur('Markalar', markaBaglantilariOlustur(stil.markalar, veri.markalar))
  );

  document.querySelector('#stil-ayrintisi').append(gorselAlani, metin);
}

// Listenin sonuna gelince başa döner.
function komsulariCiz(sira, stiller) {
  const onceki = stiller[(sira - 1 + stiller.length) % stiller.length];
  const sonraki = stiller[(sira + 1) % stiller.length];
  document.querySelector('#komsu-stiller').append(
    baglantiOlustur(stilAdresi(onceki), `← ${onceki.ad}`),
    baglantiOlustur(stilAdresi(sonraki), `${sonraki.ad} →`)
  );
}

async function stilSayfasiniBaslat() {
  const veri = await modaVerisiniGetir(stilDurumu);
  if (!veri) return;

  const stilId = new URLSearchParams(location.search).get('id');
  const sira = veri.stiller.findIndex((stil) => stil.id === stilId);
  if (sira === -1) {
    durumGoster(stilDurumu, 'Bu stil bulunamadı. Tüm stiller sayfasından başka bir stil seçebilirsin.', true);
    return;
  }
  ayrintiyiCiz(veri.stiller[sira], veri);
  komsulariCiz(sira, veri.stiller);
}

stilSayfasiniBaslat();
