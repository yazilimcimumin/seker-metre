/**
 * Ne Yesem - Gıda Veritabanı
 * 
 * Bu dosya uygulamanın tüm besin verilerini içerir.
 * Her besin için şeker oranı, glisemik indeks ve diyabet uygunluk bilgileri
 * bilimsel kaynaklara dayanarak girilmiştir.
 * 
 * Veri Kaynakları:
 * - Amerikan Diyabet Derneği (ADA)
 * - Türkiye Diyabet Vakfı
 * - Sydney Üniversitesi Glisemik İndeks Veritabanı
 */

export const foodDatabase = [
  // ===========================
  // MEYVELER
  // ===========================
  {
    id: 'elma',
    kategori: 'meyve',
    isim: 'Elma',
    seker_orani: '10.4g',
    porsiyon: '1 orta boy (150g)',
    glisemik_indeks: 36,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Şeker Hastaları İçin Uygundur',
    aciklama: 'Elma, lif (pektin) açısından zengin olduğu için kan şekerini hızla yükseltmez. Şeker hastaları günde 1 adet orta boy elmayı güvenle tüketebilir. Kabuklu tüketimi daha fazla lif sağlar.',
    oneriler: [
      'Günde 1 orta boy elma tüketilebilir',
      'Yanında 2-3 ceviz ile tüketmek kana karışma hızını yavaşlatır',
      'Kabuğuyla birlikte yenmesi önerilir (daha fazla lif)'
    ],
    renk: '#FF5252'
  },
  {
    id: 'cilek',
    kategori: 'meyve',
    isim: 'Çilek',
    seker_orani: '4.9g',
    porsiyon: '1 porsiyon (100g / 7-8 adet)',
    glisemik_indeks: 41,
    glisemik_seviye: 'Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Derecede Uygundur',
    aciklama: 'Şeker oranı en düşük ve antioksidan oranı en yüksek meyvelerdendir. Diyabet hastaları için mükemmel bir ara öğündür. Bir porsiyonu kan şekerinde ani dalgalanmalara yol açmaz.',
    oneriler: [
      'Günde 1-2 porsiyon güvenle tüketilebilir',
      'Ara öğün olarak idealdir',
      'Yoğurt ile birlikte çok sağlıklı bir tatlı alternatifidir'
    ],
    renk: '#E91E63'
  },
  {
    id: 'muz',
    kategori: 'meyve',
    isim: 'Muz',
    seker_orani: '12.2g',
    porsiyon: '1 orta boy (120g)',
    glisemik_indeks: 51,
    glisemik_seviye: 'Orta',
    durum: 'sinirli',
    durum_text: 'Sınırlı/Kontrollü Tüketilmeli',
    aciklama: 'Muz olgunlaştıkça içindeki nişasta şekere dönüşür ve glisemik indeksi yükselir. Şeker hastalarının tam olgunlaşmamış küçük boy muzları tercih etmesi ve günde yarım veya en fazla 1 adet tüketmesi önerilir.',
    oneriler: [
      'Günde en fazla yarım veya 1 küçük boy muz',
      'Hafif yeşil uçlu, tam olgunlaşmamış olanlar tercih edilmeli',
      'Sabah kahvaltısında, öğle öncesi tüketilmeli'
    ],
    renk: '#FDD835'
  },
  {
    id: 'portakal',
    kategori: 'meyve',
    isim: 'Portakal',
    seker_orani: '9.4g',
    porsiyon: '1 orta boy (150g)',
    glisemik_indeks: 43,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Kontrollü Şekilde Uygundur',
    aciklama: 'Portakal C vitamini açısından zengindir ve lif içeriği sayesinde kan şekerini yavaş yükseltir. Ancak meyvenin kendisi tüketilmelidir, suyu değil.',
    oneriler: [
      'Günde 1 orta boy portakal tüketilebilir',
      'Meyvenin kendisini yiyin, suyunu değil',
      'Öğünler arasında ara öğün olarak idealdir'
    ],
    renk: '#FF9800'
  },
  {
    id: 'armut',
    kategori: 'meyve',
    isim: 'Armut',
    seker_orani: '10.5g',
    porsiyon: '1 orta boy (180g)',
    glisemik_indeks: 38,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Şeker Hastaları İçin Uygundur',
    aciklama: 'Armut yüksek lif içeriği sayesinde sindirim sistemini destekler ve kan şekerini dengeli tutar. Özellikle yeşil armutlar daha düşük glisemik indekse sahiptir.',
    oneriler: [
      'Günde 1 orta boy armut güvenle tüketilebilir',
      'Kabuğuyla tüketmek lif alımını artırır',
      'Öğün aralarında tokluk sağlar'
    ],
    renk: '#8BC34A'
  },
  {
    id: 'kayisi',
    kategori: 'meyve',
    isim: 'Taze Kayısı',
    seker_orani: '9.2g',
    porsiyon: '3-4 adet (100g)',
    glisemik_indeks: 34,
    glisemik_seviye: 'Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Derecede Uygundur',
    aciklama: 'Taze kayısı düşük glisemik indeksli, yüksek antioksidan içerikli bir meyvedir. Beta-karoten açısından zengindir ve göz sağlığını destekler.',
    oneriler: [
      'Günde 3-4 adet güvenle tüketilebilir',
      'Kuru kayısı yerine taze kayısı tercih edilmeli',
      'Sezonu kısıtlıdır, mevsiminde değerlendirilmeli'
    ],
    renk: '#FFB74D'
  },
  {
    id: 'karpuz',
    kategori: 'meyve',
    isim: 'Karpuz',
    seker_orani: '6.2g',
    porsiyon: '1 dilim (150g)',
    glisemik_indeks: 72,
    glisemik_seviye: 'Yüksek',
    durum: 'sinirli',
    durum_text: 'Çok Az Miktarda Tüketilmeli',
    aciklama: 'Karpuz su oranı yüksek olsa da glisemik indeksi yüksektir. Şeker hastaları çok küçük porsiyonlarda (1-2 küçük dilim) ve seyrek olarak tüketebilir.',
    oneriler: [
      'Günde en fazla 1-2 küçük dilim',
      'Öğün arasında değil, öğünle birlikte tüketilmeli',
      'Sık tüketilmemeli, özel günlerde tercih edilebilir'
    ],
    renk: '#EF5350'
  },
  {
    id: 'kavun',
    kategori: 'meyve',
    isim: 'Kavun',
    seker_orani: '7.9g',
    porsiyon: '1 dilim (150g)',
    glisemik_indeks: 65,
    glisemik_seviye: 'Orta',
    durum: 'sinirli',
    durum_text: 'Sınırlı Miktarda Tüketilmeli',
    aciklama: 'Kavun orta düzeyde glisemik indekse sahiptir. Küçük porsiyonlarda ve öğünle birlikte tüketildiğinde daha güvenlidir.',
    oneriler: [
      'Günde en fazla 1-2 küçük dilim',
      'Yemekten sonra tatlı olarak küçük porsiyon tüketilebilir',
      'Aşırı olgun kavunlardan kaçınılmalı'
    ],
    renk: '#FFE082'
  },
  {
    id: 'kiraz',
    kategori: 'meyve',
    isim: 'Kiraz',
    seker_orani: '8.5g',
    porsiyon: '1 kase (100g / 15-20 adet)',
    glisemik_indeks: 22,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Kiraz en düşük glisemik indeksli meyvelerden biridir. Antioksidan ve anti-inflamatuar özelliği yüksektir. Şeker hastaları için ideal bir meyve seçimidir.',
    oneriler: [
      'Günde 1 kase güvenle tüketilebilir',
      'Ara öğün olarak mükemmeldir',
      'Taze kiraz mevsiminde bol miktarda tüketilebilir'
    ],
    renk: '#D32F2F'
  },
  {
    id: 'erik',
    kategori: 'meyve',
    isim: 'Erik',
    seker_orani: '9.9g',
    porsiyon: '2 adet (100g)',
    glisemik_indeks: 39,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Şeker Hastaları İçin Uygundur',
    aciklama: 'Erik lif açısından zengindir ve sindirim sistemini destekler. Kan şekeri kontrolü için uygun bir meyve seçeneğidir.',
    oneriler: [
      'Günde 2-3 adet tüketilebilir',
      'Olgunlaşmış ancak aşırı yumuşamamış olanlar tercih edilmeli',
      'Kabuklu tüketmek daha faydalıdır'
    ],
    renk: '#7B1FA2'
  },
  {
    id: 'seftali',
    kategori: 'meyve',
    isim: 'Şeftali',
    seker_orani: '8.4g',
    porsiyon: '1 orta boy (150g)',
    glisemik_indeks: 42,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Şeker Hastaları İçin Uygundur',
    aciklama: 'Şeftali A ve C vitamini açısından zengindir. Orta düzeyde lif içeriği sayesinde kan şekerini dengeli tutar.',
    oneriler: [
      'Günde 1 orta boy şeftali tüketilebilir',
      'Taze şeftali tercih edilmeli, konserve şeftali uygun değildir',
      'Ara öğün olarak idealdir'
    ],
    renk: '#FFAB91'
  },
  {
    id: 'greyfurt',
    kategori: 'meyve',
    isim: 'Greyfurt',
    seker_orani: '6.9g',
    porsiyon: '1 yarım (120g)',
    glisemik_indeks: 25,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Greyfurt en düşük glisemik indeksli turunçgillerdendir. İnsülin direncini azaltmaya yardımcı olabilir. Ancak bazı ilaçlarla etkileşime girebilir.',
    oneriler: [
      'Günde yarım greyfurt güvenle tüketilebilir',
      'Kahvaltıda tüketilmesi idealdir',
      'İlaç kullanıyorsanız doktorunuza danışın'
    ],
    renk: '#FFB300'
  },

  // ===========================
  // SEBZELER
  // ===========================
  {
    id: 'brokoli',
    kategori: 'sebze',
    isim: 'Brokoli',
    seker_orani: '1.7g',
    porsiyon: '100g (çiğ/haşlanmış)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Neredeyse hiç şeker içermez. İçindeki sulforafan bileşiği sayesinde damar sağlığını korur ve diyabetin yarattığı hasarları azaltmaya yardımcı olur. Sınır olmadan tüketilebilir.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Haşlama veya buharda pişirme önerilir',
      'Her öğünde bulundurulması idealdir'
    ],
    renk: '#66BB6A'
  },
  {
    id: 'havuc',
    kategori: 'sebze',
    isim: 'Havuç',
    seker_orani: '4.7g',
    porsiyon: '100g (çiğ)',
    glisemik_indeks: 39,
    glisemik_seviye: 'Düşük (Çiğ)',
    durum: 'sinirli',
    durum_text: 'Kontrollü Tüketilmeli (Özellikle Pişmişse)',
    aciklama: 'Çiğ havuç lifli yapısıyla şeker hastaları için güvenlidir. Ancak havuç pişirildiğinde hücre duvarları yıkılır ve glisemik indeksi hızla yükselir. Bu yüzden şeker hastaları havucu çiğ tüketmeli.',
    oneriler: [
      'Çiğ olarak salatalarda tüketilebilir',
      'Pişmiş havuç az miktarda yenmeli',
      'Haşlama veya kızartma yerine çiğ tercih edilmeli'
    ],
    renk: '#FF5722'
  },
  {
    id: 'ispanak',
    kategori: 'sebze',
    isim: 'Ispanak',
    seker_orani: '0.4g',
    porsiyon: '100g',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Demir ve magnezyum açısından zengindir. Kan şekerini düzenlemeye yardımcı olur ve insülin direncini azaltabilir.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Yemeklerde ve salatalarda bolca kullanılabilir',
      'Demir emilimini artırmak için C vitamini kaynakları ile tüketin'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'domates',
    kategori: 'sebze',
    isim: 'Domates',
    seker_orani: '2.6g',
    porsiyon: '1 orta boy (120g)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Domates likopen açısından zengin, antioksidan özelliği yüksek bir sebzedir. Kan şekerini etkilemez ve kalp sağlığını destekler.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Çiğ veya pişmiş her formda güvenlidir',
      'Salatalarda ve yemeklerde bolca kullanılabilir'
    ],
    renk: '#EF5350'
  },
  {
    id: 'salatalik',
    kategori: 'sebze',
    isim: 'Salatalık',
    seker_orani: '1.7g',
    porsiyon: '100g',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Salatalık çok düşük kalorili ve yüksek su içerikli bir sebzedir. Kan şekerini hiç yükseltmez ve tokluk hissi verir.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Ara öğünlerde atıştırmalık olarak idealdir',
      'Salatalarda bol miktarda kullanılabilir'
    ],
    renk: '#66BB6A'
  },
  {
    id: 'patlican',
    kategori: 'sebze',
    isim: 'Patlıcan',
    seker_orani: '2.3g',
    porsiyon: '100g',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'uygun',
    durum_text: 'Yağsız Pişirilirse Uygundur',
    aciklama: 'Patlıcan lif açısından zengindir ancak yağ emme özelliği yüksektir. Fırında veya ızgarada az yağla pişirildiğinde şeker hastaları için uygundur.',
    oneriler: [
      'Fırında veya ızgarada pişirilmeli',
      'Kızartma patlıcandan kaçınılmalı',
      'Haftada 2-3 kez güvenle tüketilebilir'
    ],
    renk: '#7E57C2'
  },
  {
    id: 'biber',
    kategori: 'sebze',
    isim: 'Dolmalık Biber',
    seker_orani: '2.4g',
    porsiyon: '100g',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Dolmalık biber C vitamini açısından çok zengindir. Yeşil, kırmızı ve sarı biberlerin hepsi düşük glisemik indekslidir.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Çiğ veya pişmiş her formda güvenlidir',
      'Dolma yapılırken pirinç yerine bulgur tercih edilmeli'
    ],
    renk: '#8BC34A'
  },
  {
    id: 'kabak',
    kategori: 'sebze',
    isim: 'Kabak',
    seker_orani: '2.5g',
    porsiyon: '100g',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Kabak düşük kalorili, yüksek lif içerikli bir sebzedir. Sindirimi kolaydır ve kan şekerini etkilemez.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Fırında veya haşlama olarak pişirilmeli',
      'Mücver yapılırken un yerine yulaf unu kullanılabilir'
    ],
    renk: '#9CCC65'
  },
  {
    id: 'karnibahar',
    kategori: 'sebze',
    isim: 'Karnabahar',
    seker_orani: '1.9g',
    porsiyon: '100g',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Karnabahar lif, C vitamini ve antioksidan açısından zengindir. Kan şekerini hiç yükseltmez.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Haşlama, fırın veya buharda pişirme önerilir',
      'Kızartma yerine fırında pişirme tercih edilmeli'
    ],
    renk: '#EEEEEE'
  },
  {
    id: 'marul',
    kategori: 'sebze',
    isim: 'Marul',
    seker_orani: '1.2g',
    porsiyon: '100g',
    glisemik_indeks: 10,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Marul çok düşük kalorili ve yüksek su içerikli bir sebzedir. Salataların temel bileşenidir.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Her öğünde salata olarak tüketilmeli',
      'Tokluk hissi sağlar'
    ],
    renk: '#8BC34A'
  },

  // ===========================
  // İÇECEKLER
  // ===========================
  {
    id: 'ayran',
    kategori: 'icecek',
    isim: 'Ayran',
    seker_orani: '2.5g',
    porsiyon: '1 su bardağı (200ml)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'İlave şeker içermez (sadece sütün doğal laktoz şekeri). Protein ve yağ içeriği sayesinde kan şekerini dengeler. Yemeklerin yanında en sağlıklı alternatiftir.',
    oneriler: [
      'Yemeklerin yanında güvenle içilebilir',
      'Ev yapımı, tuzsuz ayran tercih edilmeli',
      'Günde 2-3 bardak tüketilebilir'
    ],
    renk: '#FFFFFF'
  },
  {
    id: 'su',
    kategori: 'icecek',
    isim: 'Su',
    seker_orani: '0g',
    porsiyon: 'Sınırsız',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'En İdeal İçecek',
    aciklama: 'Su, şeker hastalarının en güvenli ve en gerekli içeceğidir. Böbreklerin şekeri atmasına yardımcı olur ve vücudu hidrasyonda tutar.',
    oneriler: [
      'Günde en az 2-2.5 litre su içilmeli',
      'Öğünler arasında bol su tüketimi önemlidir',
      'Şekerli içecekler yerine her zaman su tercih edilmeli'
    ],
    renk: '#2196F3'
  },
  {
    id: 'maden_suyu',
    kategori: 'icecek',
    isim: 'Maden Suyu (Sade)',
    seker_orani: '0g',
    porsiyon: 'Sınırsız',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Sade maden suyu şekersiz ve kalori içermez. Şeker hastaları için güvenlidir. Ancak aromalı veya şekerli maden sularından kaçınılmalıdır.',
    oneriler: [
      'Sınırsız miktarda içilebilir',
      'Aromalı ve şekerli versiyonlardan kaçının',
      'Suya alternatif olarak içilebilir'
    ],
    renk: '#B3E5FC'
  },
  {
    id: 'cay',
    kategori: 'icecek',
    isim: 'Çay (Şekersiz)',
    seker_orani: '0g',
    porsiyon: 'Sınırsız',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Şekersiz Olarak Mükemmel',
    aciklama: 'Şekersiz çay antioksidan içerir ve kan şekerini etkilemez. Yeşil çay özellikle insülin duyarlılığını artırabilir.',
    oneriler: [
      'Şekersiz olarak sınırsız içilebilir',
      'Yeşil çay, beyaz çay ve siyah çay uygundur',
      'Şeker veya bal eklemeden içilmelidir'
    ],
    renk: '#8D6E63'
  },
  {
    id: 'kahve',
    kategori: 'icecek',
    isim: 'Kahve (Şekersiz)',
    seker_orani: '0g',
    porsiyon: '1 fincan (100ml)',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'uygun',
    durum_text: 'Şekersiz ve Sütlü Olarak Uygun',
    aciklama: 'Şekersiz kahve kan şekerini etkilemez. Ancak aşırı tüketim kan şekeri kontrolünü zorlaştırabilir. Günde 2-3 fincan uygundur.',
    oneriler: [
      'Günde 2-3 fincan güvenle içilebilir',
      'Şeker eklenmemeli, süt eklenebilir',
      'Aşırı tüketimden kaçınılmalı'
    ],
    renk: '#5D4037'
  },
  {
    id: 'portakal_suyu',
    kategori: 'icecek',
    isim: 'Portakal Suyu (Taze Sıkılmış)',
    seker_orani: '20-24g',
    porsiyon: '1 bardak (200ml)',
    glisemik_indeks: 65,
    glisemik_seviye: 'Yüksek',
    durum: 'uygun_degil',
    durum_text: 'Uygun Değildir',
    aciklama: 'Meyve suyu sıkıldığında tüm lifler gider ve geriye saf meyve şekeri kalır. Kan şekerini anında fırlatır. Meyvenin kendisi tüketilmelidir.',
    oneriler: [
      'Meyve suyundan kaçınılmalı',
      'Meyvenin kendisi tüketilmeli',
      'Sadece hipoglisemi durumunda acil müdahale için içilebilir'
    ],
    renk: '#FF5722'
  },
  {
    id: 'kola',
    kategori: 'icecek',
    isim: 'Kola / Gazlı İçecekler',
    seker_orani: '35-40g',
    porsiyon: '1 kutu (330ml)',
    glisemik_indeks: 90,
    glisemik_seviye: 'Çok Yüksek',
    durum: 'uygun_degil',
    durum_text: 'Kesinlikle Uygun Değildir',
    aciklama: 'Şekerli gazlı içecekler kan şekerini anında çok yüksek seviyelere çıkarır. Diyabet hastaları için en tehlikeli içeceklerdendir.',
    oneriler: [
      'Kesinlikle tüketilmemeli',
      'Şekersiz versiyonları (cola zero vb.) tercih edilebilir',
      'Su, ayran veya şekersiz içecekler tercih edilmeli'
    ],
    renk: '#3E2723'
  },
  {
    id: 'kefir',
    kategori: 'icecek',
    isim: 'Kefir',
    seker_orani: '3-4g',
    porsiyon: '1 bardak (200ml)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Derecede Uygundur',
    aciklama: 'Kefir probiyotik açısından zengin, sindirim dostu bir içecektir. Kan şekerini dengeli tutar ve bağışıklık sistemini destekler.',
    oneriler: [
      'Günde 1-2 bardak güvenle içilebilir',
      'Şekersiz ve sade kefir tercih edilmeli',
      'Öğün aralarında içilebilir'
    ],
    renk: '#FFF9C4'
  },

  // ===========================
  // YEMEKLER
  // ===========================
  {
    id: 'mercimek_yemegi',
    kategori: 'yemek',
    isim: 'Yeşil Mercimek Yemeği',
    seker_orani: '1-2g',
    porsiyon: '1 porsiyon (150g)',
    glisemik_indeks: 25,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Bitkisel protein ve yüksek lif içerir. Karbonhidrat içermesine rağmen kan şekerini hiç yükseltmez, aksine uzun süre tok tutarak şekerin dengede kalmasını sağlar.',
    oneriler: [
      'Haftada 3-4 kez güvenle tüketilebilir',
      'Ana öğünlerde tercih edilmeli',
      'Yanında salata ile birlikte mükemmel bir öğündür'
    ],
    renk: '#8BC34A'
  },
  {
    id: 'bulgur_pilavi',
    kategori: 'yemek',
    isim: 'Bulgur Pilavı',
    seker_orani: '0.8g',
    porsiyon: '1 porsiyon (100g)',
    glisemik_indeks: 48,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Beyaz Pirince Göre Çok Daha Uygundur',
    aciklama: 'Bulgur, tam tahıl olduğu için lif oranı yüksektir ve beyaz pirince göre çok daha yavaş sindirilerek kan şekerini yavaş yükseltir.',
    oneriler: [
      'Beyaz pirinç yerine her zaman bulgur tercih edilmeli',
      'Günde 1 porsiyon güvenle tüketilebilir',
      'Sebzeli bulgur pilavı idealdir'
    ],
    renk: '#BCAAA4'
  },
  {
    id: 'pirinc_pilavi',
    kategori: 'yemek',
    isim: 'Pirinç Pilavı (Beyaz Pirinç)',
    seker_orani: '0.1g',
    porsiyon: '1 porsiyon (100g)',
    glisemik_indeks: 73,
    glisemik_seviye: 'Çok Yüksek',
    durum: 'uygun_degil',
    durum_text: 'Uygun Değildir',
    aciklama: 'Beyaz pirinç glisemik indeksi en yüksek gıdalardan biridir. Vücuda girdiğinde tıpkı toz şeker yemiş gibi kan şekerini hızla yükseltir.',
    oneriler: [
      'Mümkünse hiç tüketilmemeli',
      'Bulgur pilavı ile değiştirilmeli',
      'Eğer yenecekse çok küçük porsiyon ve bol sebze ile'
    ],
    renk: '#F44336'
  },
  {
    id: 'tavuk_gogsu',
    kategori: 'yemek',
    isim: 'Izgara Tavuk Göğsü',
    seker_orani: '0g',
    porsiyon: '150g',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Protein Kaynağı - Mükemmel',
    aciklama: 'Yağsız protein kaynağıdır. Şeker içermez ve tokluk hissi verir. Kan şekerini yükseltmez. Şeker hastaları için ideal bir ana yemek protein kaynağıdır.',
    oneriler: [
      'Haftada 4-5 kez güvenle tüketilebilir',
      'Izgara, fırın veya haşlama şeklinde pişirilmeli',
      'Kızartma ve soslu yemeklerden kaçınılmalı'
    ],
    renk: '#FFF9C4'
  },
  {
    id: 'kirmizi_et',
    kategori: 'yemek',
    isim: 'Kırmızı Et (Dana/Kuzu)',
    seker_orani: '0g',
    porsiyon: '100g',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'uygun',
    durum_text: 'Yağsız Olarak Haftada 2-3 Kez',
    aciklama: 'Kırmızı et protein ve demir kaynağıdır ancak yağlı kısımları kolesterol açısından dikkatli tüketilmelidir. Yağsız kısımları tercih edilmelidir.',
    oneriler: [
      'Haftada 2-3 kez orta porsiyon tüketilebilir',
      'Yağsız kısımlar tercih edilmeli',
      'Izgara veya haşlama olarak pişirilmeli'
    ],
    renk: '#D32F2F'
  },
  {
    id: 'balik',
    kategori: 'yemek',
    isim: 'Balık (Somon, Levrek, Çipura)',
    seker_orani: '0g',
    porsiyon: '150g',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Protein Kaynağı',
    aciklama: 'Balık omega-3 yağ asitleri açısından zengindir. Kalp sağlığını destekler ve kan şekerini etkilemez. Şeker hastaları için en iyi protein kaynaklarından biridir.',
    oneriler: [
      'Haftada 3-4 kez güvenle tüketilebilir',
      'Fırın, ızgara veya haşlama olarak pişirilmeli',
      'Kızartma balıktan kaçınılmalı'
    ],
    renk: '#03A9F4'
  },
  {
    id: 'yumurta',
    kategori: 'yemek',
    isim: 'Yumurta',
    seker_orani: '0.6g',
    porsiyon: '1 adet (50g)',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Yumurta yüksek kaliteli protein ve B vitaminleri içerir. Kan şekerini etkilemez ve tokluk sağlar. Kahvaltıda idealdir.',
    oneriler: [
      'Günde 1-2 adet güvenle tüketilebilir',
      'Haşlama veya omlet olarak tüketilmeli',
      'Kızartma yerine haşlama tercih edilmeli'
    ],
    renk: '#FFEB3B'
  },
  {
    id: 'nohut',
    kategori: 'yemek',
    isim: 'Nohut Yemeği',
    seker_orani: '2.6g',
    porsiyon: '1 porsiyon (150g)',
    glisemik_indeks: 28,
    glisemik_seviye: 'Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Derecede Uygundur',
    aciklama: 'Nohut yüksek lif ve protein içerir. Kan şekerini yavaş yükseltir ve uzun süre tokluk sağlar.',
    oneriler: [
      'Haftada 2-3 kez güvenle tüketilebilir',
      'Yemek veya salata olarak tüketilebilir',
      'Haşlanmış nohut atıştırmalık olarak da uygundur'
    ],
    renk: '#FFD54F'
  },
  {
    id: 'kuru_fasulye',
    kategori: 'yemek',
    isim: 'Kuru Fasulye',
    seker_orani: '2.1g',
    porsiyon: '1 porsiyon (150g)',
    glisemik_indeks: 29,
    glisemik_seviye: 'Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Derecede Uygundur',
    aciklama: 'Kuru fasulye lif ve protein açısından çok zengindir. Kan şekerini yavaş yükseltir ve uzun süre tok tutar.',
    oneriler: [
      'Haftada 2-3 kez güvenle tüketilebilir',
      'Yanında pilav yerine salata tercih edilmeli',
      'Yağlı kuru fasulye yerine az yağlı yapılmalı'
    ],
    renk: '#8D6E63'
  },
  {
    id: 'yogurt',
    kategori: 'yemek',
    isim: 'Yoğurt (Yağsız)',
    seker_orani: '4.7g',
    porsiyon: '1 kase (150g)',
    glisemik_indeks: 14,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Yoğurt probiyotik içerir ve sindirim sistemini destekler. Kan şekerini dengeler ve protein kaynağıdır.',
    oneriler: [
      'Günde 1-2 kase güvenle tüketilebilir',
      'Şekersiz ve sade yoğurt tercih edilmeli',
      'Meyve ile birlikte sağlıklı bir tatlı alternatifidir'
    ],
    renk: '#FFFFFF'
  },
  {
    id: 'peynir',
    kategori: 'yemek',
    isim: 'Beyaz Peynir (Az Tuzlu)',
    seker_orani: '1.5g',
    porsiyon: '50g (2-3 dilim)',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'uygun',
    durum_text: 'Az Tuzlu Olarak Uygundur',
    aciklama: 'Beyaz peynir protein ve kalsiyum kaynağıdır. Kan şekerini etkilemez ancak tuz ve yağ oranına dikkat edilmelidir.',
    oneriler: [
      'Günde 50-60g tüketilebilir',
      'Az tuzlu versiyonlar tercih edilmeli',
      'Kahvaltıda sebze ile birlikte tüketilmeli'
    ],
    renk: '#FAFAFA'
  },
  {
    id: 'ekmek_tam_bugday',
    kategori: 'yemek',
    isim: 'Tam Buğday Ekmeği',
    seker_orani: '2-3g',
    porsiyon: '1 dilim (30g)',
    glisemik_indeks: 51,
    glisemik_seviye: 'Orta',
    durum: 'uygun',
    durum_text: 'Beyaz Ekmeğe Göre Daha Uygun',
    aciklama: 'Tam buğday ekmeği lif içeriği sayesinde beyaz ekmeğe göre daha yavaş sindirilir ve kan şekerini daha yavaş yükseltir.',
    oneriler: [
      'Günde 2-3 dilim tüketilebilir',
      'Beyaz ekmek yerine her zaman tam buğday tercih edilmeli',
      'Kepekli ekmek daha da iyi bir seçenektir'
    ],
    renk: '#8D6E63'
  },
  {
    id: 'ekmek_beyaz',
    kategori: 'yemek',
    isim: 'Beyaz Ekmek',
    seker_orani: '3-4g',
    porsiyon: '1 dilim (30g)',
    glisemik_indeks: 75,
    glisemik_seviye: 'Yüksek',
    durum: 'uygun_degil',
    durum_text: 'Uygun Değildir',
    aciklama: 'Beyaz ekmek işlenmiş undandir ve çok hızlı sindirilerek kan şekerini aniden yükseltir. Şeker hastaları için uygun değildir.',
    oneriler: [
      'Mümkünse hiç tüketilmemeli',
      'Tam buğday veya kepekli ekmek ile değiştirilmeli',
      'Eğer yenecekse çok az miktarda ve protein ile birlikte'
    ],
    renk: '#F5F5F5'
  },
];

/**
 * Kategoriye göre besinleri filtreler
 * @param {string} kategori - Kategori ID'si (meyve, sebze, icecek, yemek)
 * @returns {Array} - Filtrelenmiş besin listesi
 */
export const getByCategory = (kategori) => {
  return foodDatabase.filter(item => item.kategori === kategori);
};

/**
 * ID'ye göre tekil besin verisi getirir
 * @param {string} id - Besin ID'si
 * @returns {Object|undefined} - Bulunan besin verisi
 */
export const getById = (id) => {
  return foodDatabase.find(item => item.id === id);
};

/**
 * Kategori listesi ve navigasyon ayarları
 * Her kategorinin icon, renk ve route bilgisi bulunur
 */
export const categories = [
  { 
    id: 'meyve', 
    name: 'Meyveler', 
    icon: '🍎', 
    color: '#FFE0E0' 
  },
  { 
    id: 'sebze', 
    name: 'Sebzeler', 
    icon: '🥦', 
    color: '#E0F7E0' 
  },
  { 
    id: 'icecek', 
    name: 'İçecekler', 
    icon: '☕', 
    color: '#E0F0FF' 
  },
  { 
    id: 'yemek', 
    name: 'Yemekler', 
    icon: '🍲', 
    color: '#FFF5E0' 
  },
  { 
    id: 'tracking', 
    name: 'Şeker Takibi', 
    icon: '📊', 
    color: '#FFE0F0', 
    route: 'sugar-tracking' 
  }
];
