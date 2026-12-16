'use strict';

// data.json dosyası file:// altında okunamadığında doğrudan açma desteği.
const MODA_YEDEK_VERISI = {
  "gruplar": [
    {
      "id": "ilkbahar",
      "ad": "İlkbahar",
      "tur": "sezon",
      "aylar": [
        3,
        4,
        5
      ],
      "not": "Sabah serin, öğlen ılık. Kolay çıkarılan katmanların mevsimi."
    },
    {
      "id": "yaz",
      "ad": "Yaz",
      "tur": "sezon",
      "aylar": [
        6,
        7,
        8
      ],
      "not": "Nefes alan kumaşlar, açık renkler ve az parça."
    },
    {
      "id": "sonbahar",
      "ad": "Sonbahar",
      "tur": "sezon",
      "aylar": [
        9,
        10,
        11
      ],
      "not": "Triko, gömlek ve ceketi üst üste giymenin tam zamanı."
    },
    {
      "id": "kis",
      "ad": "Kış",
      "tur": "sezon",
      "aylar": [
        12,
        1,
        2
      ],
      "not": "Önce sıcak tutan dış giyim, sonra renkli bir atkı."
    },
    {
      "id": "1920ler",
      "ad": "1920’ler",
      "tur": "donem"
    },
    {
      "id": "1950ler",
      "ad": "1950’ler",
      "tur": "donem"
    },
    {
      "id": "1960lar",
      "ad": "1960’lar",
      "tur": "donem"
    },
    {
      "id": "1970ler",
      "ad": "1970’ler",
      "tur": "donem"
    },
    {
      "id": "1980ler",
      "ad": "1980’ler",
      "tur": "donem"
    },
    {
      "id": "1990lar",
      "ad": "1990’lar",
      "tur": "donem"
    },
    {
      "id": "2000ler",
      "ad": "2000’ler",
      "tur": "donem"
    },
    {
      "id": "2010lar",
      "ad": "2010’lar",
      "tur": "donem"
    },
    {
      "id": "2020ler",
      "ad": "2020’ler",
      "tur": "donem"
    }
  ],
  "stiller": [
    {
      "id": "trenckot",
      "ad": "Trençkot klasiği",
      "grup": "ilkbahar",
      "gorsel": "img/trenckot-real.jpg",
      "zemin": "#CFE3D6",
      "alt": "Gerçek fotoğrafta kemerli, kruvaze düğmeli bej trençkot",
      "ozet": "Yağmura da güneşe de hazır, tek parçayla toparlanan bir görünüm.",
      "aciklama": "Trençkot, asker kıyafetinden şehir gardırobuna geçen en kalıcı parçalardan biri. Su itici gabardin kumaşı ilkbaharın kararsız havasına uyar; kemeri de altına ne giyersen giy silüeti toplar.",
      "sicaklik": [
        10,
        18
      ],
      "parcalar": [
        "Diz hizasında bej trençkot",
        "Beyaz tişört veya ince triko",
        "Düz kesim koyu kot",
        "Loafer ya da sade deri spor ayakkabı"
      ],
      "oneriler": [
        "Kemeri tokadan geçirmek yerine düğümle; daha rahat durur.",
        "Omuz dikişi omzunun bittiği yerde olsun, altına triko sığacak kadar pay bırak.",
        "Altını tek renk tut, vurguyu fularla ver."
      ],
      "markalar": [
        "burberry",
        "mango",
        "beymen"
      ]
    },
    {
      "id": "pastel-hirka",
      "ad": "Pastel katmanlar",
      "grup": "ilkbahar",
      "gorsel": "img/pastel-hirka-real.jpg",
      "zemin": "#FBE9B7",
      "alt": "Gerçek fotoğrafta beyaz tişört üzerine giyilmiş lila hırka",
      "ozet": "İnce hırka, beyaz tişört ve yumuşak renkler.",
      "aciklama": "Lila, tereyağı sarısı ve su yeşili gibi yumuşak tonlar ilkbaharda öne çıkar. İnce bir hırka, hava ısındığında omza atılabildiği için günün tamamına uyum sağlar.",
      "sicaklik": [
        15,
        22
      ],
      "parcalar": [
        "İnce örgü pastel hırka",
        "Beyaz basic tişört",
        "Açık renk düz paça pantolon",
        "Bez spor ayakkabı"
      ],
      "oneriler": [
        "En fazla iki pasteli bir araya getir, üçüncü renk beyaz olsun.",
        "Hırkanın yalnızca üst düğmesini iliklemek beli daha yukarıda gösterir.",
        "Pamuklu triko yün kadar terletmez."
      ],
      "markalar": [
        "uniqlo",
        "koton",
        "lcwaikiki"
      ]
    },
    {
      "id": "keten-elbise",
      "ad": "Keten sadeliği",
      "grup": "yaz",
      "gorsel": "img/keten-elbise-real.jpg",
      "zemin": "#A9D5E8",
      "alt": "Gerçek fotoğrafta krem renkli, askılı keten elbise",
      "ozet": "Kırışığı da güzel duran, serin tutan tek parça.",
      "aciklama": "Keten lifi nemi hızla emip bırakır, bu yüzden sıcak havada serin hissettirir. Bol kesimli bir keten elbise gündüz sandaletle, akşam takıyla başka bir görünüme dönüşür.",
      "sicaklik": [
        26,
        40
      ],
      "parcalar": [
        "Askılı keten elbise",
        "Deri sandalet",
        "Hasır çanta",
        "Geniş kenarlı şapka"
      ],
      "oneriler": [
        "Keteni hafif nemliyken ütüle, ya da kırışığını hiç dert etme.",
        "Açık renkte astar olup olmadığını ışığa tutarak kontrol et.",
        "Akşam serinliği için omza ince bir gömlek al."
      ],
      "markalar": [
        "mango",
        "zara",
        "vakko"
      ]
    },
    {
      "id": "cizgili-ust",
      "ad": "Sahil çizgileri",
      "grup": "yaz",
      "gorsel": "img/cizgili-ust-real.jpg",
      "zemin": "#FFD3B0",
      "alt": "Gerçek fotoğrafta lacivert beyaz çizgili tişört",
      "ozet": "Fransız denizcilerinden bugüne gelen lacivert beyaz çizgi.",
      "aciklama": "Çizgili denizci üstü 19. yüzyılda Fransız donanmasının üniformasıydı. Coco Chanel’in sahil giyiminde kullanmasıyla modaya girdi ve o günden beri her yaz yeniden ortaya çıkıyor.",
      "sicaklik": [
        21,
        29
      ],
      "parcalar": [
        "Çizgili pamuklu üst",
        "Beyaz ya da kum rengi şort",
        "Espadril",
        "Kırmızı bandana"
      ],
      "oneriler": [
        "Çizgiyi tek parçada bırak, kalan her şey düz renk olsun.",
        "Üstü bele sokmak bol kesimi toplar.",
        "Küçük bir kırmızı ayrıntı lacivert beyazı canlandırır."
      ],
      "markalar": [
        "chanel",
        "marimekko",
        "lcwaikiki"
      ]
    },
    {
      "id": "kolej-suveter",
      "ad": "Kolej havası",
      "grup": "sonbahar",
      "gorsel": "img/kolej-suveter-real.jpg",
      "zemin": "#F2C9A1",
      "alt": "Gerçek fotoğrafta açık mavi gömlek üzerine yeşil süveter",
      "ozet": "Süveter, gömlek ve loafer: derse gider gibi.",
      "aciklama": "Amerikan üniversite kampüslerinden çıkan “preppy” tarzı, her sonbahar okulların açılmasıyla hatırlanır. Baklava desenli süveter, gömleğin üstünde hem sıcak tutar hem de görünüme karakter katar.",
      "sicaklik": [
        12,
        20
      ],
      "parcalar": [
        "Baklava desenli süveter",
        "Oxford gömlek",
        "Pileli etek ya da chino pantolon",
        "Loafer ve çorap"
      ],
      "oneriler": [
        "Gömleğin etek ucunu birkaç santim dışarıda bırak.",
        "Çorap rengini süveterdeki renklerden birinden seç.",
        "Desenli süveterle desensiz gömlek giy."
      ],
      "markalar": [
        "ralphlauren",
        "koton",
        "uniqlo"
      ]
    },
    {
      "id": "deri-ceket",
      "ad": "Deri katmanlar",
      "grup": "sonbahar",
      "gorsel": "img/deri-ceket-real.jpg",
      "zemin": "#D9CBE8",
      "alt": "Gerçek fotoğrafta çapraz fermuarlı deri ceket",
      "ozet": "Çapraz fermuarlı ceketle sonbahara sert bir dokunuş.",
      "aciklama": "Motosikletçi ceketi 1950’lerde sinemayla asi gençliğin simgesi oldu, 1970’lerde punk onu sahiplendi. Bugün çiçekli elbiseden örgü kazağa kadar yumuşak parçaları dengelemek için giyiliyor.",
      "sicaklik": [
        8,
        16
      ],
      "parcalar": [
        "Çapraz fermuarlı deri ceket",
        "İnce boğazlı kazak",
        "Düz kesim kot",
        "Bağcıklı bot"
      ],
      "oneriler": [
        "Deri zamanla açılır; ilk giyişte tam oturan bedeni al.",
        "İkinci el dükkânları deri ceket için iyi bir başlangıçtır.",
        "Yumuşak bir kumaşla eşleştir: örgü, saten ya da şifon."
      ],
      "markalar": [
        "mavi",
        "diesel",
        "drmartens"
      ]
    },
    {
      "id": "uzun-kaban",
      "ad": "Uzun kaban ve atkı",
      "grup": "kis",
      "gorsel": "img/uzun-kaban-real.jpg",
      "zemin": "#C9D3E6",
      "alt": "Gerçek fotoğrafta uzun kaban ve atkı",
      "ozet": "Altında ne olursa olsun derli toplu gösteren kış kurtarıcısı.",
      "aciklama": "Diz altına inen yün kaban, kışın en çok görünen parçan olduğu için gardırobun asıl kahramanıdır. Siyah yerine bordo ya da deve tüyü seçmek gri günlerde belirgin bir fark yaratır.",
      "sicaklik": [
        0,
        10
      ],
      "parcalar": [
        "Uzun yün kaban",
        "Kalın örgü atkı",
        "Yünlü triko",
        "Su geçirmez deri bot"
      ],
      "oneriler": [
        "Etikette yün oranına bak; oran yükseldikçe daha sıcak tutar.",
        "Kabanın boyu botun bittiği yere yaklaşırsa boy daha uzun görünür.",
        "Atkıyı kabandan açık renkte seç, yüzünü aydınlatır."
      ],
      "markalar": [
        "vakko",
        "beymen",
        "zara"
      ]
    },
    {
      "id": "sisme-mont",
      "ad": "Şişme mont günleri",
      "grup": "kis",
      "gorsel": "img/bomber-ceket-real.jpg",
      "zemin": "#BFE0E2",
      "alt": "Gerçek fotoğrafta sıcak tutan şişme mont",
      "ozet": "Dağdan şehre inen, hafif ama çok sıcak tutan mont.",
      "aciklama": "Kapitone dikişler dolguyu eşit dağıtır, araya hapsolan hava da ısıyı tutar. Dağcılık ekipmanı olarak başlayan şişme mont bugün kısa kesim ve canlı renklerle şehirde giyiliyor.",
      "sicaklik": [
        -25,
        5
      ],
      "parcalar": [
        "Kısa kesim şişme mont",
        "Termal içlik",
        "Kargo ya da kalın kot pantolon",
        "Yün bere"
      ],
      "oneriler": [
        "Üst hacimliyken alt parçayı daha dar tut.",
        "Islak havada su itici yüzeyli modelleri seç.",
        "Kuruturken dolguyu elinle kabart, topaklanmasın."
      ],
      "markalar": [
        "moncler",
        "thenorthface",
        "mavi"
      ]
    },
    {
      "id": "charleston-elbise",
      "ad": "Charleston gecesi",
      "grup": "1920ler",
      "gorsel": "img/charleston-elbise-real.jpg",
      "zemin": "#EBD9A8",
      "alt": "Gerçek fotoğrafta püsküllü, art deco esintili lacivert gece elbisesi",
      "ozet": "Düşük bel, püskül ve caz: kadınların korseyi bıraktığı yıllar.",
      "aciklama": "Birinci Dünya Savaşı’ndan sonra etek boyu kısaldı, bel hattı kalçaya indi ve korse gözden düştü. Dans ederken savrulan püsküller ile art deco işlemeler gece elbiselerinin imzası oldu. Vogue, Chanel’in sade siyah elbisesini 1926’da yayımladı.",
      "parcalar": [
        "Düşük belli püsküllü elbise",
        "Uzun inci kolye",
        "Bantlı topuklu ayakkabı",
        "Cloche şapka ya da saç bandı"
      ],
      "oneriler": [
        "Bugün tek bir dönem parçası yeter: püsküllü etek ve düz bir tişört dene.",
        "Uzun kolyeyi düz yakalı sade üstle kullan.",
        "Art deco deseni küpe ya da çantada ara."
      ],
      "markalar": [
        "chanel",
        "lanvin"
      ]
    },
    {
      "id": "puantiyeli-elbise",
      "ad": "New Look zarafeti",
      "grup": "1950ler",
      "gorsel": "img/puantiyeli-elbise-real.jpg",
      "zemin": "#BFE3DC",
      "alt": "Gerçek fotoğrafta puantiyeli kloş elbise",
      "ozet": "İnce bel, kabarık etek ve bolca puantiye.",
      "aciklama": "Christian Dior’un 1947’de sunduğu koleksiyon “New Look” adıyla anıldı ve 1950’lerin silüetini belirledi. Savaş yıllarının kumaş kısıtlamasından sonra metrelerce kumaşlı etekler bolluğun işareti gibiydi.",
      "parcalar": [
        "Kloş etekli elbise",
        "İnce kemer",
        "Kısa hırka",
        "Alçak topuklu ayakkabı"
      ],
      "oneriler": [
        "Kloş eteği kısa ve oturan bir üstle dengele.",
        "Puantiye büyüdükçe görünüm daha oyunbaz olur.",
        "Spor ayakkabıyla giyersen kostüm gibi durmaz."
      ],
      "markalar": [
        "dior",
        "vakko"
      ]
    },
    {
      "id": "mod-elbise",
      "ad": "Mod ve mini",
      "grup": "1960lar",
      "gorsel": "img/mod-elbise-real.jpg",
      "zemin": "#F7B7C8",
      "alt": "Gerçek fotoğrafta geometrik desenli mini elbise",
      "ozet": "Londra sokakları, geometrik bloklar ve kısacık etekler.",
      "aciklama": "Modayı ilk kez gençler yönetiyordu. Mary Quant’ın Londra’daki butiği mini eteği yaydı, Yves Saint Laurent ise 1965’te Mondrian tablolarından esinlenen renk bloklu elbiselerini tanıttı.",
      "parcalar": [
        "A kesim mini elbise",
        "Opak renkli çorap",
        "Diz altı düz çizme",
        "Büyük plastik küpe"
      ],
      "oneriler": [
        "Renk bloklu elbiseye tek renk ayakkabı ve çanta yeter.",
        "Kışın altına ince boğazlı kazak giy.",
        "Saç ve makyajı sade tut, desen konuşsun."
      ],
      "markalar": [
        "saintlaurent",
        "maryquant",
        "marimekko"
      ]
    },
    {
      "id": "ispanyol-paca",
      "ad": "Disko ve bohem",
      "grup": "1970ler",
      "gorsel": "img/ispanyol-paca-real.jpg",
      "zemin": "#F6CF8E",
      "alt": "Gerçek fotoğrafta yüksek bel bol paça kot pantolon",
      "ozet": "İspanyol paça, süet yelek ve cuma gecesi diskosu.",
      "aciklama": "Gündüz hippi etkisiyle çiçek, süet ve el işi; gece ise parlak kumaşlarla disko. İspanyol paça ikisinin ortak noktasıydı. Diane von Furstenberg’in 1974’te çıkardığı anvelop elbise de dönemin simgelerinden biri oldu.",
      "parcalar": [
        "Yüksek bel İspanyol paça kot",
        "Desenli dar gömlek",
        "Süet yelek",
        "Platform topuklu ayakkabı"
      ],
      "oneriler": [
        "Paça yere bir parmak kalana kadar uzun olsun.",
        "Alt genişken üstü dar seç.",
        "Eski bir kota yama dikerek kendi çiçeğini ekle."
      ],
      "markalar": [
        "levis",
        "dvf"
      ]
    },
    {
      "id": "vatkali-ceket",
      "ad": "Güçlü omuzlar",
      "grup": "1980ler",
      "gorsel": "img/vatkali-ceket-real.jpg",
      "zemin": "#F9D94F",
      "alt": "Gerçek fotoğrafta güçlü omuzlu mavi blazer ceket",
      "ozet": "Vatka, parlak renk ve ofiste iddia.",
      "aciklama": "İş hayatında yükselen kadınların “power dressing” anlayışı geniş omuzlu ceketlerle görünür oldu. Giorgio Armani ise yumuşak dökümlü takımlarıyla erkek giyimini rahatlattı; 1980 yapımı American Gigolo filmi bu çizgiyi dünyaya tanıttı.",
      "parcalar": [
        "Vatkalı kruvaze blazer",
        "Saten gömlek",
        "Yüksek bel pileli pantolon",
        "İri altın rengi küpe"
      ],
      "oneriler": [
        "Ceket iddialıysa altına düz kot ve beyaz tişört giy.",
        "Kolları sıvamak geniş kesimi hafifletir.",
        "Vatkalar genelde sökülebilir; ikinci el ceketten vazgeçme."
      ],
      "markalar": [
        "armani",
        "versace"
      ]
    },
    {
      "id": "oduncu-gomlek",
      "ad": "Grunge rahatlığı",
      "grup": "1990lar",
      "gorsel": "img/oduncu-gomlek-real.jpg",
      "zemin": "#B9CDB2",
      "alt": "Gerçek fotoğrafta kırmızı siyah kareli gömlek",
      "ozet": "Seattle müziği, kareli gömlek ve bakımlı görünmeme hâli.",
      "aciklama": "Grunge müzikle birlikte ikinci el gömlekler ve yırtık kotlar sahneden sokağa yayıldı. Marc Jacobs’ın Perry Ellis için hazırladığı 1993 ilkbahar koleksiyonu bu görünümü podyuma taşıdı. Aynı yıllarda Calvin Klein sade, minimal çizgisiyle tam tersini anlatıyordu.",
      "parcalar": [
        "Bol kareli gömlek",
        "Baskılı grup tişörtü",
        "Yıpranmış düz kot",
        "Bağcıklı kalın taban bot"
      ],
      "oneriler": [
        "Gömleği ceket gibi açık giy ya da beline bağla.",
        "Bir beden büyüğü yeterli; iki beden omuzları düşürür.",
        "İnce askılı elbisenin üstünde de çok iyi durur."
      ],
      "markalar": [
        "drmartens",
        "levis",
        "calvinklein"
      ]
    },
    {
      "id": "kadife-esofman",
      "ad": "Y2K ışıltısı",
      "grup": "2000ler",
      "gorsel": "img/kadife-esofman-real.jpg",
      "zemin": "#C6E2F7",
      "alt": "Gerçek fotoğrafta pembe kadife eşofman",
      "ozet": "Kadife eşofman, düşük bel ve bol parıltı.",
      "aciklama": "Pop yıldızları ve magazin kültürü modaya yön verdi. Juicy Couture’ün kadife eşofman takımı rahatlığı gösterişle birleştirdi. Stil, 2020’lerde Z kuşağının “Y2K” merakıyla geri döndü.",
      "parcalar": [
        "Kadife fermuarlı eşofman üstü",
        "Kısa tişört",
        "Düşük bel ya da bol kot",
        "Küçük omuz çantası"
      ],
      "oneriler": [
        "Takımı bölüp yalnızca üstünü kotla giy.",
        "Parlak taşlı tek bir parça seç.",
        "Kadifeyi ters çevirip soğuk suda yıka."
      ],
      "markalar": [
        "juicycouture",
        "diesel"
      ]
    },
    {
      "id": "bomber-ceket",
      "ad": "Sokak ve spor",
      "grup": "2010lar",
      "gorsel": "img/bomber-ceket-real.jpg",
      "zemin": "#F3BFA6",
      "alt": "Gerçek fotoğrafta fermuarlı bomber ceket",
      "ozet": "Spor salonundan kahveye: athleisure ve sokak modası.",
      "aciklama": "Spor giyim günlük hayata karıştı; tayt, spor ayakkabı ve bomber ceket ofise bile girdi. Sosyal medya sayesinde trendler podyumdan çok sokak fotoğraflarından yayıldı.",
      "parcalar": [
        "Bomber ceket",
        "Kapüşonlu sweatshirt",
        "Dar eşofman altı ya da tayt",
        "Beyaz spor ayakkabı"
      ],
      "oneriler": [
        "Spor parçayı bir klasikle karıştır: bomber ve kumaş pantolon gibi.",
        "Beyaz ayakkabıyı temiz tutmak görünümün yarısıdır.",
        "Logo tek parçada kalsın."
      ],
      "markalar": [
        "adidas",
        "nike",
        "lululemon"
      ]
    },
    {
      "id": "bol-pantolon",
      "ad": "Bol kesim, sessiz lüks",
      "grup": "2020ler",
      "gorsel": "img/bol-pantolon-real.jpg",
      "zemin": "#C7CBEF",
      "alt": "Gerçek fotoğrafta pileli, bol paça kumaş pantolon",
      "ozet": "Logosuz, kaliteli kumaş ve rahat kesim.",
      "aciklama": "Evde geçen 2020 rahat kesimi kalıcı hâle getirdi. Ardından gelen “sessiz lüks” akımı logoyu bırakıp kumaşa ve dikişe bakıyor. Az ama uzun ömürlü parça almak ve ikinci el alışveriş bu dönemin öne çıkan başlıkları.",
      "parcalar": [
        "Yüksek bel pileli bol pantolon",
        "Düz beyaz gömlek",
        "İnce kaşmir ya da merino triko",
        "Sade deri ayakkabı"
      ],
      "oneriler": [
        "Aynı rengin iki tonunu giymek en kolay kombindir.",
        "Bol pantolonun paçasını ayakkabına göre kısalttır.",
        "Fiyatı kaç kez giyeceğine bölerek düşün."
      ],
      "markalar": [
        "zara",
        "uniqlo",
        "beymen"
      ]
    }
  ],
  "markalar": [
    {
      "id": "adidas",
      "ad": "Adidas",
      "ulke": "Almanya",
      "kurulus": 1949,
      "segment": "Spor",
      "aciklama": "Adi Dassler’in kurduğu üç çizgili spor markası; Superstar ve Samba modelleri sokakta da klasikleşti.",
      "site": "https://www.adidas.com"
    },
    {
      "id": "armani",
      "ad": "Giorgio Armani",
      "ulke": "İtalya",
      "kurulus": 1975,
      "segment": "Lüks",
      "aciklama": "Yumuşak omuzlu, dökümlü takım elbiseleriyle erkek ve kadın terziliğini değiştirdi.",
      "site": "https://www.armani.com"
    },
    {
      "id": "beymen",
      "ad": "Beymen",
      "ulke": "Türkiye",
      "kurulus": 1971,
      "segment": "Lüks",
      "aciklama": "Kendi koleksiyonunu uluslararası tasarımcılarla aynı mağazada buluşturan Türk markası.",
      "site": "https://www.beymen.com"
    },
    {
      "id": "burberry",
      "ad": "Burberry",
      "ulke": "İngiltere",
      "kurulus": 1856,
      "segment": "Lüks",
      "aciklama": "Gabardin kumaşı geliştiren Thomas Burberry’nin markası; trençkot denince ilk akla gelen isim.",
      "site": "https://www.burberry.com"
    },
    {
      "id": "calvinklein",
      "ad": "Calvin Klein",
      "ulke": "ABD",
      "kurulus": 1968,
      "segment": "Orta",
      "aciklama": "1990’ların minimal çizgisini, kotunu ve iç giyimini simgeleyen New York markası.",
      "site": "https://www.calvinklein.com"
    },
    {
      "id": "chanel",
      "ad": "Chanel",
      "ulke": "Fransa",
      "kurulus": 1910,
      "segment": "Lüks",
      "aciklama": "Gabrielle Chanel jarse kumaşı, küçük siyah elbiseyi ve tüvit takımı modaya kazandırdı.",
      "site": "https://www.chanel.com"
    },
    {
      "id": "diesel",
      "ad": "Diesel",
      "ulke": "İtalya",
      "kurulus": 1978,
      "segment": "Orta",
      "aciklama": "Yıkamalı ve yıpratılmış kotlarıyla 1990’lar ile 2000’lerin denim kültürüne yön verdi.",
      "site": "https://www.diesel.com"
    },
    {
      "id": "dior",
      "ad": "Dior",
      "ulke": "Fransa",
      "kurulus": 1946,
      "segment": "Lüks",
      "aciklama": "1947’deki ilk koleksiyonu “New Look” adıyla moda tarihine geçti.",
      "site": "https://www.dior.com"
    },
    {
      "id": "drmartens",
      "ad": "Dr. Martens",
      "ulke": "İngiltere",
      "kurulus": 1960,
      "segment": "Orta",
      "aciklama": "Sekiz delikli 1460 botu işçilerden punk ve grunge sahnesine uzandı.",
      "site": "https://www.drmartens.com"
    },
    {
      "id": "dvf",
      "ad": "Diane von Furstenberg",
      "ulke": "ABD",
      "kurulus": 1972,
      "segment": "Lüks",
      "aciklama": "Anvelop elbisesiyle çalışan kadınlara kolay giyilen bir şıklık sundu.",
      "site": "https://www.dvf.com"
    },
    {
      "id": "juicycouture",
      "ad": "Juicy Couture",
      "ulke": "ABD",
      "kurulus": 1997,
      "segment": "Orta",
      "aciklama": "Kadife eşofman takımını 2000’lerin ünlü üniformasına dönüştürdü.",
      "site": "https://juicycouture.com"
    },
    {
      "id": "koton",
      "ad": "Koton",
      "ulke": "Türkiye",
      "kurulus": 1988,
      "segment": "Uygun",
      "aciklama": "İstanbul Kuzguncuk’ta küçük bir mağazayla başlayan, trendleri uygun fiyatla sunan marka.",
      "site": "https://www.koton.com"
    },
    {
      "id": "lanvin",
      "ad": "Lanvin",
      "ulke": "Fransa",
      "kurulus": 1889,
      "segment": "Lüks",
      "aciklama": "Jeanne Lanvin’in kurduğu, hâlâ çalışan en eski Fransız moda evlerinden biri.",
      "site": "https://www.lanvin.com"
    },
    {
      "id": "lcwaikiki",
      "ad": "LC Waikiki",
      "ulke": "Türkiye",
      "kurulus": 1988,
      "segment": "Uygun",
      "aciklama": "Fransa’da doğdu, 1997’den beri Türk markası. Ailenin tamamına uygun fiyatlı giyim sunuyor.",
      "site": "https://www.lcw.com"
    },
    {
      "id": "levis",
      "ad": "Levi’s",
      "ulke": "ABD",
      "kurulus": 1853,
      "segment": "Orta",
      "aciklama": "Perçinli kot pantolonun patentini 1873’te aldı; 501 modeli hâlâ üretiliyor.",
      "site": "https://www.levi.com"
    },
    {
      "id": "lululemon",
      "ad": "Lululemon",
      "ulke": "Kanada",
      "kurulus": 1998,
      "segment": "Spor",
      "aciklama": "Yoga taytını günlük giyime taşıyan athleisure akımının öncülerinden.",
      "site": "https://www.lululemon.com"
    },
    {
      "id": "mango",
      "ad": "Mango",
      "ulke": "İspanya",
      "kurulus": 1984,
      "segment": "Orta",
      "aciklama": "Barselona çıkışlı; Akdeniz havalı, sade şehir giyimiyle tanınıyor.",
      "site": "https://shop.mango.com"
    },
    {
      "id": "marimekko",
      "ad": "Marimekko",
      "ulke": "Finlandiya",
      "kurulus": 1951,
      "segment": "Orta",
      "aciklama": "1964 tarihli Unikko gelincik deseniyle bilinen, cesur baskıların markası.",
      "site": "https://www.marimekko.com"
    },
    {
      "id": "maryquant",
      "ad": "Mary Quant",
      "ulke": "İngiltere",
      "kurulus": 1955,
      "segment": "Orta",
      "aciklama": "Londra King’s Road’daki Bazaar butiğiyle mini eteğin yayılmasında büyük pay sahibi.",
      "site": ""
    },
    {
      "id": "mavi",
      "ad": "Mavi",
      "ulke": "Türkiye",
      "kurulus": 1991,
      "segment": "Orta",
      "aciklama": "İstanbul’da kurulan, denimde uzmanlaşmış ve yurt dışına açılmış Türk markası.",
      "site": "https://www.mavi.com"
    },
    {
      "id": "moncler",
      "ad": "Moncler",
      "ulke": "İtalya",
      "kurulus": 1952,
      "segment": "Lüks",
      "aciklama": "Fransız Alpleri’nde dağcı ekipmanıyla başladı, bugün Milano merkezli lüks mont markası.",
      "site": "https://www.moncler.com"
    },
    {
      "id": "nike",
      "ad": "Nike",
      "ulke": "ABD",
      "kurulus": 1964,
      "segment": "Spor",
      "aciklama": "Blue Ribbon Sports adıyla kuruldu; spor ayakkabıyı sokak kültürünün merkezine taşıdı.",
      "site": "https://www.nike.com"
    },
    {
      "id": "ralphlauren",
      "ad": "Ralph Lauren",
      "ulke": "ABD",
      "kurulus": 1967,
      "segment": "Lüks",
      "aciklama": "Kravatla başlayıp polo tişört ve kolej tarzıyla Amerikan klasiğine dönüştü.",
      "site": "https://www.ralphlauren.com"
    },
    {
      "id": "saintlaurent",
      "ad": "Saint Laurent",
      "ulke": "Fransa",
      "kurulus": 1961,
      "segment": "Lüks",
      "aciklama": "Mondrian elbisesi ve kadın smokini “Le Smoking” ile 1960’lara damga vurdu.",
      "site": "https://www.ysl.com"
    },
    {
      "id": "thenorthface",
      "ad": "The North Face",
      "ulke": "ABD",
      "kurulus": 1966,
      "segment": "Spor",
      "aciklama": "Dağcılık ekipmanından gelen Nuptse montu şehirde de kışın simgesi oldu.",
      "site": "https://www.thenorthface.com"
    },
    {
      "id": "uniqlo",
      "ad": "Uniqlo",
      "ulke": "Japonya",
      "kurulus": 1984,
      "segment": "Uygun",
      "aciklama": "Sade temel parçalar ve Heattech gibi işlevsel kumaşlarla öne çıkıyor.",
      "site": "https://www.uniqlo.com"
    },
    {
      "id": "vakko",
      "ad": "Vakko",
      "ulke": "Türkiye",
      "kurulus": 1934,
      "segment": "Lüks",
      "aciklama": "“Şen Şapka” adıyla başladı; ipek eşarplarıyla Türkiye’nin köklü moda evi oldu.",
      "site": "https://www.vakko.com"
    },
    {
      "id": "versace",
      "ad": "Versace",
      "ulke": "İtalya",
      "kurulus": 1978,
      "segment": "Lüks",
      "aciklama": "Canlı baskılar, Medusa logosu ve gösterişli gece giyimiyle tanınıyor.",
      "site": "https://www.versace.com"
    },
    {
      "id": "zara",
      "ad": "Zara",
      "ulke": "İspanya",
      "kurulus": 1975,
      "segment": "Uygun",
      "aciklama": "La Coruña’da açılan ilk mağazadan, trendleri hızla vitrine taşıyan dünya zincirine.",
      "site": "https://www.zara.com"
    }
  ]
};
