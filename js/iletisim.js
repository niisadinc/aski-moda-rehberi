'use strict';

// Öneri formu: doğrulama, taslak saklama ve gönderilen önerileri listeleme.

const TASLAK_ANAHTARI = 'aski-form-taslagi';
const ONERI_ANAHTARI = 'aski-oneriler';
const TASLAK_ALANLARI = ['ad', 'eposta', 'konu', 'mesaj'];

const form = document.querySelector('#oneri-formu');
const formSonucu = document.querySelector('#form-sonucu');
const mesajSayaci = document.querySelector('#mesaj-sayac');
const oneriListesi = document.querySelector('#oneri-listesi');
const alanlar = [...TASLAK_ALANLARI, 'onay'].map((id) => document.querySelector(`#${id}`));

/* ---------- Doğrulama ---------- */

// Alan geçerliyse boş metin, değilse kullanıcıya gösterilecek mesaj döner.
function hataMetni(alan) {
  const deger = alan.value.trim();
  switch (alan.id) {
    case 'ad':
      return deger.length < 2 ? 'Adını en az 2 harfle yaz.' : '';
    case 'eposta':
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(deger)
        ? ''
        : 'Geçerli bir e-posta yaz, örneğin ad@ornek.com.';
    case 'konu':
      return deger ? '' : 'Listeden bir sezon veya dönem seç.';
    case 'mesaj':
      return deger.length < 20 ? `En az 20 karakter yaz (şu an ${deger.length}).` : '';
    case 'onay':
      return alan.checked ? '' : 'Göndermek için bu kutuyu işaretle.';
    default:
      return '';
  }
}

function alaniDogrula(alan) {
  const metin = hataMetni(alan);
  document.querySelector(`#${alan.id}-hata`).textContent = metin;
  alan.classList.toggle('gecersiz', metin !== '');
  alan.setAttribute('aria-invalid', String(metin !== ''));
  return metin === '';
}

/* ---------- Taslak ---------- */

function sayaciGuncelle() {
  const { mesaj } = form.elements;
  mesajSayaci.textContent = `${mesaj.value.length} / ${mesaj.maxLength}`;
}

function taslagiKaydet() {
  const taslak = {};
  TASLAK_ALANLARI.forEach((alanAdi) => { taslak[alanAdi] = form.elements[alanAdi].value; });
  depoyaYaz(TASLAK_ANAHTARI, taslak);
}

function taslagiYukle() {
  const taslak = depodanOku(TASLAK_ANAHTARI, {});
  TASLAK_ALANLARI.forEach((alanAdi) => {
    if (taslak[alanAdi]) form.elements[alanAdi].value = taslak[alanAdi];
  });
  sayaciGuncelle();
}

/* ---------- Öneri listesi ---------- */

function onerileriOku() {
  const kayit = depodanOku(ONERI_ANAHTARI, []);
  return Array.isArray(kayit) ? kayit : [];
}

function oneriyiSil(zaman) {
  depoyaYaz(ONERI_ANAHTARI, onerileriOku().filter((kayit) => kayit.zaman !== zaman));
  onerileriCiz();
}

// Kullanıcının yazdığı metin ogeOlustur içinde textContent ile basılır.
function oneriOlustur(oneri) {
  const silDugmesi = ogeOlustur('button', 'dugme', 'Sil');
  silDugmesi.type = 'button';
  silDugmesi.addEventListener('click', () => oneriyiSil(oneri.zaman));

  const kutu = ogeOlustur('article', 'oneri');
  kutu.append(
    ogeOlustur('h3', '', `${oneri.ad}, ${oneri.konu}`),
    ogeOlustur('p', '', oneri.mesaj),
    silDugmesi
  );
  return kutu;
}

function onerileriCiz() {
  const oneriler = onerileriOku();
  if (oneriler.length === 0) {
    oneriListesi.replaceChildren(ogeOlustur('p', '', 'Askı şimdilik boş. İlk öneriyi sen as.'));
    return;
  }
  oneriListesi.replaceChildren(...oneriler.map(oneriOlustur));
}

/* ---------- Olaylar ---------- */

form.addEventListener('submit', (olay) => {
  olay.preventDefault();
  formSonucu.textContent = '';

  const gecersizAlanlar = alanlar.filter((alan) => !alaniDogrula(alan));
  if (gecersizAlanlar.length > 0) {
    gecersizAlanlar[0].focus();
    return;
  }

  const { ad, konu, mesaj } = form.elements;
  const yeniOneri = {
    zaman: Date.now(),
    ad: ad.value.trim(),
    konu: konu.value,
    mesaj: mesaj.value.trim()
  };
  if (!depoyaYaz(ONERI_ANAHTARI, [yeniOneri, ...onerileriOku()])) {
    document.querySelector('#onay-hata').textContent =
      'Tarayıcı kaydetmeye izin vermedi. Gizli sekmedeysen normal sekmede dene.';
    return;
  }

  form.reset();
  depoyaYaz(TASLAK_ANAHTARI, {});
  sayaciGuncelle();
  onerileriCiz();
  formSonucu.textContent = `Teşekkürler ${yeniOneri.ad}, önerin askıya asıldı.`;
});

form.addEventListener('input', (olay) => {
  formSonucu.textContent = '';
  taslagiKaydet();
  sayaciGuncelle();
  // Hatalı alan düzeltilirken mesaj anında güncellenir.
  if (olay.target.classList.contains('gecersiz')) alaniDogrula(olay.target);
});

// Alandan çıkınca, içine bir şey yazılmışsa hemen kontrol edilir.
alanlar.forEach((alan) => {
  alan.addEventListener('blur', () => {
    if (alan.type !== 'checkbox' && alan.value) alaniDogrula(alan);
  });
});

// Tarayıcının kendi balonları yerine alan yanındaki mesajlar kullanılır.
form.noValidate = true;
taslagiYukle();
onerileriCiz();
