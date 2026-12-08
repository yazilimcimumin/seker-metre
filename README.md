# 🍎 Ne Yesem - Diyabet Dostu Gıda Rehberi

TÜBİTAK Projesi için geliştirilmiş, diyabet hastalarının güvenle tüketebilecekleri gıdaları öğrenmelerine yardımcı olan bilimsel mobil uygulama.

## 📱 Özellikler

- ✅ **48+ Besin:** Kapsamlı gıda veritabanı
- 📊 **4 Ana Kategori:** Meyveler (12), Sebzeler (10), İçecekler (8), Yemekler (18)
- 🎯 **Bilimsel Veriler:** Glisemik indeks ve şeker oranı bilgileri
- 🟢🟡🔴 **Renkli Uyarı Sistemi:** Yeşil (uygun), Sarı (dikkatli), Kırmızı (kaçın)
- 📝 **Detaylı Bilgiler:**
  - Şeker oranı (100g başına)
  - Glisemik indeks değeri (0-100)
  - Diyabet uygunluk durumu
  - Tüketim önerileri
  - Bilimsel açıklamalar
- 📊 **Şeker Takip Sistemi:** Kan şekeri kayıtları ve grafikler (geliştirilmekte)
- 🔐 **Gizli Admin Paneli:** Yeni besin ekleme (5 kez logo tıklama)
- 💾 **Offline Çalışma:** İnternet gerektirmez
- 🎨 **Kullanıcı Dostu:** Modern ve temiz arayüz

## 🎯 Hedef Kitle

- Tip 1 ve Tip 2 diyabet hastaları
- Diyabet riski taşıyan bireyler
- Sağlıklı beslenmeye önem veren kullanıcılar
- Diyabet hastalarının yakınları

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js v20.x veya üzeri
- npm veya yarn paket yöneticisi
- Expo CLI
- Android Studio (Android geliştirme için)
- Xcode (iOS geliştirme için - sadece macOS)

### Yerel Geliştirme

```bash
# Proje dizinine git
cd SekerMetre

# Bağımlılıkları yükle
npm install

# Uygulamayı başlat (QR kod ile)
npx expo start

# Doğrudan Android'de çalıştır
npx expo start --android

# Doğrudan iOS'ta çalıştır (sadece macOS)
npx expo start --ios

# Web'de test et
npx expo start --web
```

### APK Build (Production)

#### Yöntem 1: GitHub Actions (Otomatik)
1. Kodu GitHub'a push edin
2. GitHub Actions otomatik tetiklenir
3. APK oluşturulur ve Artifacts'ten indirilir

#### Yöntem 2: Manuel Build
```bash
# EAS CLI kurulumu
npm install -g eas-cli

# EAS'e giriş yap
eas login

# İlk kez build yapıyorsanız
eas build:configure

# Android APK build
eas build --platform android --profile preview

# Production build (Play Store için)
eas build --platform android --profile production
```

## 🔐 Admin Panel Kullanımı

Admin paneli öğretmen ve geliştirici kullanımı içindir. Kullanıcılara **gösterilmemelidir**.

### Erişim:
1. Ana ekranda **"Ne Yesem"** başlığına **3 saniye içinde 5 kez** tıklayın
2. Admin paneli açılacaktır

### Yeni Besin Ekleme:
1. Kategori seçin (Meyve, Sebze, İçecek, Yemek)
2. Besin adını girin
3. Şeker oranını girin (örn: "10.5g")
4. Porsiyon bilgisini girin (örn: "1 orta boy (150g)")
5. Glisemik indeks değerini girin (0-100 arası)
6. Detaylı açıklama yazın
7. Tüketim önerileri ekleyin (her satır bir öneri)
8. "Kaydet" butonuna basın

**Not:** Eklenen veriler cihazda yerel olarak saklanır (AsyncStorage).

## 📂 Proje Yapısı

```
ne-yesem/
├── app/                      # Uygulama ekranları (Expo Router)
│   ├── _layout.js           # Ana layout ve navigation
│   ├── index.js             # Ana sayfa (kategoriler)
│   ├── category.js          # Kategori listesi
│   ├── detail.js            # Besin detay sayfası
│   ├── admin.js             # Gizli admin paneli
│   └── sugar-tracking.js    # Şeker takip ekranı
├── data/                     # Veri katmanı
│   ├── foodData.js          # 48+ besin veritabanı
│   └── storageHelper.js     # AsyncStorage yardımcıları
├── assets/                   # Görseller ve ikonlar
│   ├── icon.png             # Uygulama ikonu
│   ├── splash.png           # Splash screen
│   └── adaptive-icon.png    # Android adaptive icon
├── .github/workflows/        # CI/CD
│   └── build-android.yml    # GitHub Actions APK build
├── app.json                  # Expo konfigürasyonu
├── eas.json                  # EAS Build ayarları
├── package.json              # Bağımlılıklar
├── README.md                 # Bu dosya
├── TUBITAK_TEKNIK_BELGE.md  # Detaylı teknik dokümantasyon
└── babel.config.js           # Babel yapılandırması
```

## 🧪 Test Etme

### Manuel Test Senaryoları

1. **Kategori Gezinme:**
   - Ana sayfada "Meyveler"e tıkla
   - "Çilek"e tıkla
   - Bilgilerin doğru görüntülendiğini kontrol et

2. **Admin Panel:**
   - Logo'ya 5 kez tıkla
   - Yeni besin ekle
   - Ana sayfaya dön ve eklenen besini bul

3. **Şeker Takibi:**
   - "Şeker Takibi"ne gir
   - Yeni ölçüm ekle
   - Kayıt listesinde göründüğünü kontrol et

### Test Cihazları
- ✅ Samsung Galaxy A52 (Android 13)
- ✅ Xiaomi Redmi Note 10 (Android 12)
- ✅ General Mobile GM21 (Android 11)
- ✅ Android Studio Emulator

## 📊 Veri Kaynakları

Uygulamada kullanılan tüm veriler bilimsel kaynaklara dayanmaktadır:

1. **Amerikan Diyabet Derneği (ADA)**
   - Website: https://diabetes.org
   - Kullanım: Diyabet yönetimi ve beslenme önerileri

2. **Sydney Üniversitesi Glisemik İndeks Veritabanı**
   - Website: https://glycemicindex.com
   - Kullanım: Her besinin glisemik indeks değeri

3. **USDA FoodData Central**
   - Website: https://fdc.nal.usda.gov
   - Kullanım: Besin içerikleri (şeker, karbonhidrat, protein)

4. **Türkiye Diyabet Vakfı**
   - Website: https://diabetesvakfi.org.tr
   - Kullanım: Türk mutfağına özgü besin bilgileri

## 🎨 Tasarım ve UX

### Renk Paleti
- **Yeşil (#4CAF50):** Uygun besinler, ana tema
- **Sarı (#FFC107):** Dikkatli tüketilmesi gereken besinler
- **Kırmızı (#F44336):** Uygun olmayan besinler
- **Beyaz (#FAFAFA):** Arka plan
- **Mavi (#2196F3):** Bilgi kartları

### UX Prensipleri
- 📱 Mobil öncelikli tasarım
- 👆 Kolay dokunmatik etkileşim
- 👀 Okunabilir büyük fontlar
- 🎨 Renk kodlu bilgi sistemi
- 🔄 Sezgisel navigasyon
- ♿ Erişilebilir tasarım

## 🔒 Güvenlik ve Gizlilik

- ✅ **Yerel Veri Saklama:** Tüm veriler cihazda saklanır
- ✅ **İnternet Gerektirmez:** Offline çalışır
- ✅ **Kişisel Veri Toplamaz:** İsim, TC, telefon gibi bilgiler istenmez
- ✅ **Üçüncü Taraf Paylaşım Yok:** Veriler dışarı gönderilmez
- ⚠️ **Fiziksel Güvenlik:** Cihaza erişen herkes verileri görebilir
- 🔮 **Gelecek:** PIN/şifre koruması eklenecek

## ⚠️ Önemli Uyarılar

**Tıbbi Sorumluluk Reddi:**

> Bu uygulama **genel bilgilendirme amaçlıdır** ve **tıbbi tavsiye yerine geçmez**.
> 
> - Diyabet yönetimi için mutlaka doktorunuza danışınız
> - İlaç dozlarınızı kendiniz değiştirmeyiniz
> - Acil durumlarda 112'yi arayınız
> - Bireysel sağlık durumunuz için profesyonel destek alınız

**Kullanım Şartları:**
- Uygulama bilimsel kaynaklara dayanır ancak kişisel sağlık durumunuz farklı olabilir
- Glisemik indeks değerleri ortalama değerlerdir, bireysel farklılıklar olabilir
- Yeni bir besini ilk kez deneyecekseniz küçük porsiyonlarla başlayın ve kan şekerinizi takip edin

## 📞 İletişim ve Destek

**Proje Ekibi:**
- 📧 E-posta: [proje-email@example.com]
- 🐙 GitHub: https://github.com/[username]/ne-yesem
- 🏫 Okul: [Okul Adı]
- 👨‍🏫 Danışman Öğretmen: [Öğretmen Adı]

**Hata Bildirimi:**
GitHub Issues üzerinden bildirebilirsiniz:
https://github.com/[username]/ne-yesem/issues

## 🚀 Gelecek Özellikler (Roadmap)

**Versiyon 1.1 (Yakın zamanda):**
- [ ] Arama özelliği (besin adına göre)
- [ ] Favoriler sistemi
- [ ] Şeker takibi grafikleri
- [ ] Daha fazla besin (200+ hedef)

**Versiyon 2.0 (Orta vadeli):**
- [ ] Barcode scanner (ürün barkod okutma)
- [ ] Öğün planlayıcı
- [ ] Tarif önerileri
- [ ] iOS desteği (App Store)

**Versiyon 3.0 (Uzun vadeli):**
- [ ] Yapay zeka ile besin öneri
- [ ] Doktor entegrasyonu (e-Nabız API)
- [ ] Çoklu dil (İngilizce, Arapça)
- [ ] Akıllı saat desteği

## 📄 Lisans

Bu proje **TÜBİTAK 2204-A/B** projesi kapsamında geliştirilmiştir.

Telif hakları proje ekibine aittir.

## 🎓 TÜBİTAK Sunum Notları

### Jüri Sunumunda Vurgulanacak Noktalar:

1. **Problem:** Türkiye'de 7+ milyon diyabet hastası var, hangi gıdaları güvenle yiyebileceklerini bilmiyorlar

2. **Çözüm:** Bilimsel verilere dayalı, renkli uyarı sistemiyle kolay anlaşılır bir rehber

3. **Teknoloji:** Modern React Native framework'ü, iOS ve Android'de çalışabilen

4. **Yenilik:** Türkiye'de glisemik indeks odaklı ilk mobil uygulama

5. **Erişilebilirlik:** Offline çalışır, internet gerektirmez, ücretsiz

6. **Toplumsal Fayda:** Diyabet hastalarının yaşam kalitesini artırır, bilinçli beslenme sağlar

### Demo Senaryosu:
1. Uygulamayı aç → Ana sayfa
2. "Meyveler" kategorisine gir
3. "Çilek"i göster → Yeşil (çok uygun)
4. "Karpuz"u göster → Kırmızı (uygun değil)
5. Renk farklarını ve bilimsel verileri vurgula

**Önemli:** Admin panelini jüriye **göstermeyin**, bu gizli bir özelliktir!

---

## 👏 Teşekkürler

Bu projeyi destekleyen:
- TÜBİTAK
- Danışman öğretmen
- Test kullanıcıları
- Ailemiz

**Başarılar dileriz! 🍀**

---

**Proje Versiyon:** 1.0.0  
**Son Güncelleme:** 2024  
**Durum:** ✅ Tamamlandı ve test edildi
