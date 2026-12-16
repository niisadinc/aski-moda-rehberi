# Askı: Sezon ve Dönem Moda Rehberi

- **Yayın platformu:** GitHub Pages (ücretsiz; otomatik dağıtım iş akışı `.github/workflows/pages.yml` dosyasında).
- **Canlı site:** https://niisadinc.github.io/aski-moda-rehberi/
- **GitHub deposu:** https://github.com/niisadinc/aski-moda-rehberi

CEN303 Web Mobil Programlama dersi final projesi. Hazırlayan: Nisa Dinç

## Sitenin amacı

Askı, 1920'lerden 2020'lere dönem stillerini ve dört mevsimin giyim önerilerini tek yerde toplar. Her stilde gereken parçalar, giyim önerileri ve ilgili markalar bulunur. Ana sayfa, seçilen şehrin anlık sıcaklığına göre kıyafet önerir.

Site yalnızca HTML, CSS ve JavaScript ile yazıldı; çerçeve veya kütüphane kullanılmadı. Dışarıdan yalnızca Google Fonts yazı tipleri (Unbounded, Figtree) alınır.

## Kullanım

- Önerilen kullanım: klasörü VS Code ile açın ve `index.html` dosyasını Live Server ile çalıştırın.
- Alternatif: ZIP içeriği çıkarılıp `index.html` doğrudan açılabilir. `data.json` tarayıcı tarafından engellenirse `js/data-yedek.js` dosyasındaki yerel veri otomatik olarak kullanılır.
- Hava önerileri anahtar istemeyen Open-Meteo API'sinden alınır; API yanıt vermezse sayfa diğer işlevlerle çalışmaya devam eder.

## GitHub Pages'e yayınlama

1. Proje dosyalarını GitHub'da oluşturduğunuz depoya `main` dalında gönderin.
2. Depoda **Settings → Pages → Build and deployment → Source** bölümünden **GitHub Actions** seçin.
3. `main` dalına her gönderimden sonra `.github/workflows/pages.yml` siteyi otomatik yayınlar. İlk dağıtımın sonucu **Actions** sekmesinde görünür.
4. Depo adı `<kullanıcı-adı>.github.io` değilse yayın adresi `https://<kullanıcı-adı>.github.io/<depo-adı>/` biçimindedir.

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
| Ortak gezinme menüsü | [index.html, 23. satır](index.html#L23), tüm sayfalarda aynı |
| header, main, section, footer | [index.html, 19. satır](index.html#L19)<br>[index.html, 35. satır](index.html#L35)<br>[index.html, 36. satır](index.html#L36)<br>[index.html, 73. satır](index.html#L73) |
| article | [stil.html, 38. satır](stil.html#L38)<br>[js/ortak.js, 134. satır](js/ortak.js#L134) |
| meta viewport | [index.html, 5. satır](index.html#L5) |
| Doğrulama nitelikli form | required, minlength: [iletisim.html, 46. satır](iletisim.html#L46)<br>type="email": [iletisim.html, 51. satır](iletisim.html#L51) |
| Anlamlı alt metni | Metinler data.json içindeki "alt" alanında, [js/ortak.js, 46. satır](js/ortak.js#L46) ile eklenir |

### CSS

| Gereksinim | Yer |
| --- | --- |
| Tek harici stil dosyası | [css/style.css](css/style.css) |
| CSS değişkenleri (:root) | [css/style.css, 10. satır](css/style.css#L10) |
| Flexbox | [css/style.css, 115. satır](css/style.css#L115) |
| CSS Grid | [css/style.css, 308. satır](css/style.css#L308) |
| Medya sorgusu: tablet (700 px) | [css/style.css, 437. satır](css/style.css#L437) |
| Medya sorgusu: masaüstü (1040 px) | [css/style.css, 460. satır](css/style.css#L460) |
| Mobilde açılıp kapanan menü | [css/style.css, 154. satır](css/style.css#L154)<br>[js/ortak.js, 173. satır](js/ortak.js#L173) |
| Geçiş (transition) | [css/style.css, 152. satır](css/style.css#L152) |
| Animasyon | [css/style.css, 262. satır](css/style.css#L262) |
| :hover | [css/style.css, 191. satır](css/style.css#L191) |
| :focus | [css/style.css, 213. satır](css/style.css#L213) |

### JavaScript

| Gereksinim | Yer |
| --- | --- |
| Harici dosya, satır içi olay yok | Tüm kod [js/](js/) klasöründe |
| addEventListener ile farklı olaylar | click: [js/ortak.js, 121. satır](js/ortak.js#L121)<br>keydown: [js/ortak.js, 185. satır](js/ortak.js#L185)<br>input: [js/stiller.js, 108. satır](js/stiller.js#L108)<br>change: [js/stiller.js, 109. satır](js/stiller.js#L109)<br>submit: [js/iletisim.js, 105. satır](js/iletisim.js#L105)<br>blur: [js/iletisim.js, 145. satır](js/iletisim.js#L145) |
| createElement ile dinamik öğe | [js/ortak.js, 31. satır](js/ortak.js#L31)<br>[js/ortak.js, 133. satır](js/ortak.js#L133) |
| Arama ve filtreleme | [js/stiller.js, 35. satır](js/stiller.js#L35)<br>[js/markalar.js, 46. satır](js/markalar.js#L46) |
| classList ile görünüm değiştirme | Menü: [js/ortak.js, 178. satır](js/ortak.js#L178)<br>Koyu tema: [js/ortak.js, 202. satır](js/ortak.js#L202) |
| fetch ve async/await | [js/ortak.js, 73. satır](js/ortak.js#L73)<br>[js/anasayfa.js, 88. satır](js/anasayfa.js#L88) |
| Yükleniyor ve hata durumu | [js/ortak.js, 81. satır](js/ortak.js#L81) |
| localStorage | Favoriler: [js/ortak.js, 103. satır](js/ortak.js#L103)<br>Tema: [js/ortak.js, 204. satır](js/ortak.js#L204)<br>Form taslağı: [js/iletisim.js, 53. satır](js/iletisim.js#L53)<br>Şehir: [js/anasayfa.js, 123. satır](js/anasayfa.js#L123) |
| Formda preventDefault ve doğrulama | [js/iletisim.js, 106. satır](js/iletisim.js#L106)<br>[js/iletisim.js, 18. satır](js/iletisim.js#L18) |
| Hatanın alan yanında gösterilmesi | [js/iletisim.js, 38. satır](js/iletisim.js#L38) |
| Başarılı gönderim bildirimi | [js/iletisim.js, 132. satır](js/iletisim.js#L132) |

### Güvenli kodlama ve düzen

| Gereksinim | Yer |
| --- | --- |
| Kullanıcı girdisi textContent ile yazılır | [js/ortak.js, 33. satır](js/ortak.js#L33)<br>[js/iletisim.js, 80. satır](js/iletisim.js#L80)<br>Projede innerHTML ile yazma yoktur |
| API anahtarı | Kullanılan API anahtar istemez |
| Klasör yapısı | css/, js/, img/, ekran-goruntuleri/ |

## Kullanılan veri ve API

- **[Open-Meteo](https://open-meteo.com/):** Anlık sıcaklık ve hava kodu için kullanılır. Ücretsizdir, anahtar gerektirmez.
- **[data.json](data.json):** Sezon, dönem, stil ve marka bilgileri bu dosyadan `fetch` ile okunur.

Sitenin sunucusu yoktur. Formdan gönderilen öneriler yalnızca kullanıcının tarayıcısında (localStorage) saklanır.

## Yerelde çalıştırma

Tarayıcılar, doğrudan açılan dosyalarda `fetch` ile data.json okumayı engeller. Bu yüzden klasörü VS Code ile açıp `index.html` üzerinde **Open with Live Server** seçeneğini kullanın.

## Ekran görüntüleri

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

Uzun sayfaların görüntüleri ilk 2600 pikseli gösterir.

## Yapay zekâ kullanımı

Bu projede Claude Code kullanıldı.

| Bölüm | Nasıl kullanıldı? |
| --- | --- |
| Konu | Konuyu (sezon ve dönemlere göre moda, öneriler, markalar) ben belirledim; site adı ve sayfa yapısı yapay zekâ tarafından önerildi |
| HTML, CSS, JavaScript | Kod benim tarafımdn yazıldı koddaki hatalar yapay zeka taarfından düzeltildi. |
| İçerik | data.json içindeki stil ve marka metinleri yapay zekâ ile yazıldı |
| Hata düzeltme ve test | Sayfalar yapay zekâ ile tarayıcıda test edildi; arama ve hizalama hataları düzeltildi |
