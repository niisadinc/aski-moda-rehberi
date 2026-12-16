# Askı: Sezon ve Dönem Moda Rehberi

- **Yayın platformu:** GitHub Pages (ücretsiz; otomatik dağıtım iş akışı `.github/workflows/pages.yml` dosyasında).
- **Canlı site:** https://niisadinc.github.io/aski-moda-rehberi/
- **GitHub deposu:** https://github.com/niisadinc/aski-moda-rehberi

CEN303 Web Mobil Programlama dersi final projesi. Hazırlayan: Nisa Dinç

## Sitenin amacı

Askı, 1920'lerden 2020'lere dönem stillerini ve dört mevsimin giyim önerilerini tek yerde toplar. Her stilde gereken parçalar, giyim önerileri ve ilgili markalar bulunur. Ana sayfa, seçilen şehrin anlık sıcaklığına göre kıyafet önerir.

Site HTML, CSS ve JavaScript ile yazıldı; Bootstrap, Tailwind veya jQuery gibi bir çerçeve/kütüphane kullanılmadı. Başlıklarda ve gövdede Google Fonts'tan Unbounded ve Figtree kullanılır. Hava durumu için ayrıca Open-Meteo'nun ücretsiz, anahtarsız API'sine istek gönderilir.

## Kullanım

- Önerilen kullanım: klasörü VS Code ile açın ve `index.html` dosyasını Live Server ile çalıştırın.
- Alternatif: ZIP içeriği çıkarılıp `index.html` doğrudan açılabilir. `data.json` tarayıcı tarafından engellenirse `js/data-yedek.js` dosyasındaki yerel veri otomatik olarak kullanılır.
- Hava önerileri anahtar istemeyen Open-Meteo API'sinden alınır; API yanıt vermezse sayfa diğer işlevlerle çalışmaya devam eder.

## GitHub Pages yayını

Site [GitHub Pages'te yayındadır](https://niisadinc.github.io/aski-moda-rehberi/). Depo, `main` dalındaki kaynakları `.github/workflows/pages.yml` iş akışıyla otomatik dağıtır. Yeni bir sürüm yayımlamak için değişiklikleri `main` dalına gönderin; dağıtım sonucu deponun **Actions** sekmesinde görülür. Pages kaynağı **GitHub Actions** olarak ayarlanmıştır.

## Sayfalar

| Sayfa | İçerik |
| --- | --- |
| [index.html](index.html) | Dönem kıyafetlerinin asılı olduğu ray, hava durumuna göre öneri, içinde bulunulan sezonun stilleri |
| [stiller.html](stiller.html) | 17 stil; arama, sezon ve dönem filtresi, sıralama, favoriler |
| [stil.html](stil.html) | Seçilen stilin ayrıntısı (`stil.html?id=mod-elbise` gibi açılır) |
| [markalar.html](markalar.html) | 29 marka; arama, ülke ve segment filtresi |
| [iletisim.html](iletisim.html) | Öneri formu ve gönderilen önerilerin listesi |

## Gereksinimler nerede karşılandı?

### HTML

| Gereksinim | Yer |
| --- | --- |
| En az 3 sayfa | 5 sayfa: index, stiller, stil, markalar, iletisim |
| Ortak gezinme menüsü | [index.html, 24. satır](index.html#L24), tüm sayfalarda aynı |
| header, main, section, footer | [index.html, 20. satır](index.html#L20)<br>[index.html, 36. satır](index.html#L36)<br>[index.html, 37. satır](index.html#L37)<br>[index.html, 73. satır](index.html#L73) |
| article | [stil.html, 39. satır](stil.html#L39)<br>[js/ortak.js, 140. satır](js/ortak.js#L140) |
| meta viewport | [index.html, 5. satır](index.html#L5) |
| Doğrulama nitelikli form | required, minlength: [iletisim.html, 47. satır](iletisim.html#L47)<br>type="email": [iletisim.html, 52. satır](iletisim.html#L52) |
| Anlamlı alt metni | Metinler data.json içindeki "alt" alanında, [js/ortak.js, 46. satır](js/ortak.js#L46) ile eklenir |

### CSS

| Gereksinim | Yer |
| --- | --- |
| Tek harici stil dosyası | [css/style.css](css/style.css) |
| CSS değişkenleri (:root) | [css/style.css, 10. satır](css/style.css#L10) |
| Flexbox | [css/style.css, 118. satır](css/style.css#L118) |
| CSS Grid | [css/style.css, 326. satır](css/style.css#L326) |
| Medya sorgusu: tablet (700 px) | [css/style.css, 454. satır](css/style.css#L454) |
| Medya sorgusu: masaüstü (1040 px) | [css/style.css, 477. satır](css/style.css#L477) |
| Mobilde açılıp kapanan menü | [css/style.css, 150. satır](css/style.css#L150)<br>[js/ortak.js, 189. satır](js/ortak.js#L189) |
| Geçiş (transition) | [css/style.css, 59. satır](css/style.css#L59) |
| Animasyon | [css/style.css, 273. satır](css/style.css#L273) |
| :hover | [css/style.css, 194. satır](css/style.css#L194) |
| :focus | [css/style.css, 81. satır](css/style.css#L81) |

### JavaScript

| Gereksinim | Yer |
| --- | --- |
| Harici dosya, satır içi olay yok | Tüm kod [js/](js/) klasöründe |
| addEventListener ile farklı olaylar | click: [js/ortak.js, 127. satır](js/ortak.js#L127)<br>keydown: [js/ortak.js, 191. satır](js/ortak.js#L191)<br>input: [js/stiller.js, 107. satır](js/stiller.js#L107)<br>change: [js/stiller.js, 108. satır](js/stiller.js#L108)<br>submit: [js/iletisim.js, 105. satır](js/iletisim.js#L105)<br>blur: [js/iletisim.js, 145. satır](js/iletisim.js#L145) |
| createElement ile dinamik öğe | [js/ortak.js, 31. satır](js/ortak.js#L31)<br>[js/ortak.js, 140. satır](js/ortak.js#L140) |
| Arama ve filtreleme | [js/stiller.js, 34. satır](js/stiller.js#L34)<br>[js/markalar.js, 46. satır](js/markalar.js#L46) |
| classList ile görünüm değiştirme | Menü: [js/ortak.js, 184. satır](js/ortak.js#L184)<br>Koyu tema: [js/ortak.js, 208. satır](js/ortak.js#L208) |
| fetch ve async/await | [js/ortak.js, 75. satır](js/ortak.js#L75)<br>[js/anasayfa.js, 88. satır](js/anasayfa.js#L88) |
| Yükleniyor ve hata durumu | [js/ortak.js, 83. satır](js/ortak.js#L83) |
| localStorage | Favoriler ve tema: [js/ortak.js](js/ortak.js)<br>Form taslağı: [js/iletisim.js](js/iletisim.js)<br>Şehir: [js/anasayfa.js](js/anasayfa.js) |
| Formda preventDefault ve doğrulama | [js/iletisim.js, 105. satır](js/iletisim.js#L105)<br>[js/iletisim.js, 38. satır](js/iletisim.js#L38) |
| Hatanın alan yanında gösterilmesi | [js/iletisim.js, 40. satır](js/iletisim.js#L40) |
| Başarılı gönderim bildirimi | [js/iletisim.js, 132. satır](js/iletisim.js#L132) |

### Güvenli kodlama ve düzen

| Gereksinim | Yer |
| --- | --- |
| Kullanıcı girdisi textContent ile yazılır | [js/ortak.js, 33. satır](js/ortak.js#L33)<br>[js/iletisim.js, 88. satır](js/iletisim.js#L88)<br>Projede innerHTML ile yazma yoktur |
| API anahtarı | Kullanılan API anahtar istemez |
| Klasör yapısı | css/, js/, img/, ekran-goruntuleri/ |

## Kullanılan veri ve API

- **[Open-Meteo](https://open-meteo.com/):** Anlık sıcaklık ve hava kodu için kullanılır. Ücretsizdir, anahtar gerektirmez.
- **[data.json](data.json):** Sezon, dönem, stil ve marka bilgileri bu dosyadan `fetch` ile okunur. `file://` altında bu istek başarısız olursa [js/data-yedek.js](js/data-yedek.js) içindeki veri kullanılır.

Sitenin sunucusu yoktur. Formdan gönderilen öneriler yalnızca kullanıcının tarayıcısında (localStorage) saklanır.

## Yerelde çalıştırma

Tarayıcılar, doğrudan açılan dosyalarda `fetch` ile data.json okumayı engeller. Bu yüzden klasörü VS Code ile açıp `index.html` üzerinde **Open with Live Server** seçeneğini kullanın.

## Ekran görüntüleri

Görüntüler yayındaki pembe tema ve güncel kıyafet fotoğraflarıyla yenilenmiştir. Uzun sayfaların ekran görüntüleri ilk 2600 pikseli gösterir.

| Sayfa | Masaüstü (1366 px) | Telefon (390 px) |
| --- | --- | --- |
| Ana sayfa | ![Ana sayfa, masaüstü](ekran-goruntuleri/masaustu-ana-sayfa.png) | ![Ana sayfa, telefon](ekran-goruntuleri/mobil-ana-sayfa.png) |
| Stiller | ![Stiller, masaüstü](ekran-goruntuleri/masaustu-stiller.png) | ![Stiller, telefon](ekran-goruntuleri/mobil-stiller.png) |
| Stil ayrıntısı | ![Stil ayrıntısı, masaüstü](ekran-goruntuleri/masaustu-stil-ayrinti.png) | ![Stil ayrıntısı, telefon](ekran-goruntuleri/mobil-stil-ayrinti.png) |
| Markalar | ![Markalar, masaüstü](ekran-goruntuleri/masaustu-markalar.png) | ![Markalar, telefon](ekran-goruntuleri/mobil-markalar.png) |
| Öneri gönder | ![Öneri gönder, masaüstü](ekran-goruntuleri/masaustu-oneri-gonder.png) | ![Öneri gönder, telefon](ekran-goruntuleri/mobil-oneri-gonder.png) |

| Mobil menü | Tablet (768 px) | Koyu tema | Hata durumu |
| --- | --- | --- | --- |
| ![Açık mobil menü](ekran-goruntuleri/mobil-menu.png) | ![Tablet görünümü](ekran-goruntuleri/tablet-ana-sayfa.png) | ![Koyu tema](ekran-goruntuleri/masaustu-koyu-tema.png) | ![Veri yüklenemedi mesajı](ekran-goruntuleri/hata-durumu.png) |

## Yapay zekâ kullanımı

Bu projede Claude Code kullanıldı. Son düzenlemeler ve GitHub Pages yayına alma adımlarında GitHub Copilot (Copilot SDK in VS Code) desteği de kullanıldı.

| Bölüm | Nasıl kullanıldı? |
| --- | --- |
| Konu | Konuyu (sezon ve dönemlere göre moda, öneriler, markalar) ben belirledim; site adı ve sayfa yapısı yapay zekâ tarafından önerildi |
| HTML, CSS, JavaScript | İlk sürümün kodu proje sahibi tarafından yazıldı; sonraki tema, görsel, yedek veri ve yayına alma düzenlemelerinde Copilot desteği kullanıldı |
| İçerik | data.json içindeki stil ve marka metinleri Claude Code ile hazırlandı |
| Hata düzeltme ve test | Arayüz ve yayımlama hataları yapay zekâ desteğiyle giderildi; GitHub Pages dağıtımı ve dosya yanıtları doğrulandı |
