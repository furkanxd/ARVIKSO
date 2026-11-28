# ARVIKSO — temiz kurulum rehberi

[English](INSTALLATION.en.md) · [Discord](https://discord.gg/FXe6UX48ss) · [Ana sayfa](README.md) · [Manuel indirmeler](docs/MANUAL-DOWNLOADS.md) · [F11 / fare ayarı](docs/CONTROLS.md)

**BETA 0.3.0.1 — 28 Kasım 2026.** [Beta paketini indir](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.1-beta). Mevcut paket arşiv ve dosya özeti doğrulamasından sonra değiştirilmeden yayımlandı. **Bağımsız temiz kurulum ve oyun kabul testi YAPILMADI.** Bu sürüm erken test içindir; doğrulanmış kararlı sürüm değildir. Ayrı boş klasöre kurun, mevcut koleksiyonunuzu ve kayıtlarınızı koruyun. [Yayın durumu](docs/RELEASE-STATUS.md).

## İçindekiler

1. [Gereksinimler ve sürüm](#1-gereksinimler-ve-sürüm)
2. [Disk ve klasör planı](#2-disk-ve-klasör-planı)
3. [Skyrim'i temiz hazırlama](#3-skyrimi-temiz-hazırlama)
4. [Wabbajack ve hesaplar](#4-wabbajack-ve-hesaplar)
5. [Kurulumdan önce indirmeler](#5-kurulumdan-önce-indirmeler)
6. [Wabbajack ile kurulum](#6-wabbajack-ile-kurulum)
7. [MO2 profili ve kişisel seçimler](#7-mo2-profili-ve-kişisel-seçimler)
8. [İlk oyun ve başlangıç ekranları](#8-ilk-oyun-ve-başlangıç-ekranları)
9. [F11, fare makrosu ve grafik tuşları](#9-f11-fare-makrosu-ve-grafik-tuşları)
10. [İlk kurulum kontrol listesi](#10-ilk-kurulum-kontrol-listesi)
11. [Sorun çözme](#11-sorun-çözme)
12. [Güncelleme, kayıt ve kaldırma](#12-güncelleme-kayıt-ve-kaldırma)

## 1. Gereksinimler ve sürüm

| Bileşen | Bu aday için durum |
| --- | --- |
| İşletim sistemi | Windows; mevcut yerel doğrulama Windows 11 üzerinde yapıldı. |
| Oyun | Steam Skyrim Special Edition. Son manifest Steam **kaynak sürümünü 1.7.104.0**, koleksiyonun ayrı `Stock Game` çalışma sürümünü **1.6.1170.0** gösteriyor. Kaynak ve hedef farklıdır; Steam oyununu elle düşürmeyin veya koleksiyonun EXE dosyasını değiştirmeyin. GOG / Game Pass / VR bu adayda doğrulanmadı. |
| Ek içerik | Koleksiyon geniş Creation Club içeriği kullanır. **Anniversary Upgrade içeriğine sahip olun ve ilgili içerikleri oyun içinden indirin.** Yalnız ücretsiz dört Creation içeriğini yeterli saymayın. Son paketin eksik içerik denetimi esas alınır. |
| Mod hesabı | Nexus Mods hesabı. Diğer kaynakların erişim koşulları ilgili yayıncıya aittir. |
| Depolama | Oyunun ve MO2 modlarının bulunduğu kurulum için SSD. Arşivler ayrı HDD üzerinde tutulabilir. |
| Grafik donanımı | Kesin minimum GPU/VRAM sınırı henüz ölçülmedi. [Tahmini donanım hedeflerini ve uyum sınırlarını okuyun](docs/REQUIREMENTS.md); bunlar FPS garantisi değildir. |
| Görsel içerik | Koleksiyonda yetişkinlere yönelik isteğe bağlı içerik ve gövde seçenekleri bulunur. |

Sürüm numarası aynı mağazadaki kaynak dosyalarının her zaman aynı olduğunu garanti etmez. Wabbajack bir oyun dosyası için farklı içerik beklerse, dosyanın adını değiştirerek geçmeye çalışmayın; yayın notundaki sürüm ve eksik dosya mesajını kontrol edin.

Microsoft Visual C++ çalışma zamanı eksikse [Microsoft'un x64 paketini](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist) kullanın. Ekran kartı sürücünüzü üreticisinin resmî aracından güncel tutun. Windows sanal belleğini kapatmayın; başlangıç için sistem tarafından yönetilen ayarı koruyun.

**Performans notu:** Düşük kalite, belirli bir VRAM veya FPS sonucunu garanti etmez. Çözünürlük, sahne, kaplama belleği ve etkin grafik özellikleri sonucu etkiler. Theos/NR/kare üretimi için desteklenen seçenekler GPU'ya göre değişebilir.

## 2. Disk ve klasör planı

Üç ayrı konum kullanın: **Wabbajack uygulaması**, **ARVIKSO kurulumu**, **indirilen arşivler**. Buradaki harfler örnektir; kendi disklerinizi seçin.

### Tek SSD

```text
D:\Wabbajack\          → Wabbajack uygulaması
D:\ARVIKSO\            → koleksiyonun kurulacağı boş klasör
D:\ARVIKSO-Downloads\  → indirilecek mod arşivleri
```

### SSD + ikinci disk

```text
D:\Wabbajack\          → SSD
D:\ARVIKSO\            → SSD: MO2, mods, Stock Game
E:\ARVIKSO-Downloads\  → ikinci disk: .7z, .zip, .rar arşivleri
```

İkinci diskin mekanik HDD olması indirme doğrulama ve arşiv açma süresini uzatabilir. Oyun sırasında kullanılan `mods` ve `Stock Game` klasörlerinin SSD üzerinde kalması hedeflenir. Yalnız arşivleri ikinci diskte tutmak, oyunu oradan çalıştırmak anlamına gelmez.

**Son paket:** 18,52 GB. İnternetten alınacak mod arşivleri: 274,46 GB; paketle toplam 292,98 GB. Kurulu koleksiyon hesabı yaklaşık 450,31 GB; temiz kurulumda henüz ölçülmedi. Steam kaynak oyunu ve geçici alan ayrıca gerekir. Tek diskte 900 GiB boş veya kurulum SSD'sinde 550 GiB + arşiv diskinde 350 GiB boş planlayın. Bunlar kesin minimum değildir. [Boyutların kapsamı ve tahmini sistem gereksinimleri](docs/REQUIREMENTS.md).

Kurulum klasörü Steam oyun klasörü, Wabbajack uygulama klasörü veya başka bir modlistin klasörü ile aynı olmamalı. Masaüstü, Belgeler, Windows'un kullanıcı İndirilenler klasörü, OneDrive ve Program Files altını kullanmayın. Kısa, sade yollar tercih edin. [Wabbajack klasör kuralları](https://wiki.wabbajack.org/user_documentation/Installing%20a%20Modlist.html)

> Bu rehberde **Downloads**, Wabbajack'te seçtiğiniz arşiv klasörüdür. Tarayıcının varsayılan `İndirilenler` klasörü değildir.

## 3. Skyrim'i temiz hazırlama

1. Eski karakter kayıtlarınızı ve kullanmak istediğiniz kişisel ayarlarınızı ayrı bir yere yedekleyin. Bunları yeni ARVIKSO kurulumuna otomatik taşımayın.
2. Steam kütüphanesinde Skyrim Special Edition'ın dilini **English** yapın. Koleksiyonun Türkçe/İngilizce seçimi daha sonra MO2 içinden yapılır.
3. Mevcut Steam oyun klasörünü başka modlarla kullanıyorsanız önce eski mod yöneticisinde o kurulumun dağıtımını kaldırın. ARVIKSO'yu eski modlistin üstüne kurmayın.
4. Temiz Steam oyununda dosya bütünlüğünü doğrulayın. Steam doğrulaması, sonradan elle eklenen ENB/ReShade/SKSE dosyalarını mutlaka kaldırmaz. Böyle bir kurulum varsa eski oyun klasörünü yedekleyip ayrı, temiz Steam kurulumu hazırlayın; kişisel kayıtları veya diğer koleksiyonları topluca silmeyin.
5. Skyrim'i bir kez Steam üzerinden başlatın. Başlatıcının ayar dosyalarını oluşturmasına izin verin; ana menüye ulaşın.
6. **Creations** içinden sahip olduğunuz Anniversary/Creation Club içeriklerini indirin. İndirme bitmeden çıkmayın. Bu aşama ayrıca yeni ücretli Creations satın almak anlamına gelmez; paket hangi dosyayı istiyorsa onu kontrol edin.
7. Oyunu ve başlatıcıyı kapatın. Bundan sonra koleksiyonla oynarken kendi MO2'sindeki SKSE başlatıcısını kullanacaksınız.

Eksik Creation Club dosyalarının nasıl indirileceği [Wabbajack'in resmî sorun çözme sayfasında](https://wiki.wabbajack.org/user_documentation/Troubleshooting%20FAQ.html#anniversary-dlccreation-club-content) açıklanır.

## 4. Wabbajack ve hesaplar

1. Wabbajack'i [resmî sitesinden](https://www.wabbajack.org/) edinin. Uygulamayı örneğin `D:\Wabbajack` içinde çalıştırın.
2. ARVIKSO yayın notunda belirli bir Wabbajack sürümü belirtilmişse onu kullanın. Bu aday **4.3.2.1** ile derlendi; ilerideki sürümlerin uyumu henüz doğrulanmadı.
3. Uygulamanın hesap/ayar bölümünden Nexus Mods hesabınıza giriş yapın. Parolanızı veya erişim anahtarınızı rehbere, GitHub issue'suna ya da sohbete yazmayın.
4. Nexus Premium otomatik indirmeyi kolaylaştırır; ücretsiz hesapla etkileşimli indirme adımları gerekebilir. Kaynak sitelerin indirme koşullarına uyun.
5. [Paketin istediği elle indirilecek arşivleri](docs/MANUAL-DOWNLOADS.md) önceden hazırlayın. İndirdiğiniz dosyanın adı ve SHA-256 değeri beta yayın notuyla eşleşmelidir.

## 5. Kurulumdan önce indirmeler

[Manuel indirme sayfasında](docs/MANUAL-DOWNLOADS.md) doğru sürüm, bağlantı, boyut ve bilinen SHA-256 değerleri bulunur. **Önce arşivi indirin → açmadan Download Location klasörüne koyun → Wabbajack'te aynı klasörü seçin → kurulumu başlatın.**

BDOR Hairs **0.23**, FacePartMod **0.6b** ve Nord Steelheart **3BA** kaynaklarının üçü de son manifestte seçildi. Doğru sürüm ve içerik özetleri manuel indirme sayfasındadır. Diğer kaynaklar için [75 Nexus dışı bağlantı listesini](docs/EXTERNAL-SOURCES.md) kullanın; listenin tamamını indirmek zorunlu değildir.

Arşivleri açmayın, yeniden sıkıştırmayın ve farklı sürümü aynı adla kullanmayın. Örnek arşiv klasörü `E:\ARVIKSO-Downloads` olabilir; Windows'un kullanıcı İndirilenler klasörüyle karıştırmayın. İndirme tamamlanmalı, `.crdownload`/`.part` dosyası kalmamalıdır.

**Hedge Mage 3BA SMP ve XOXXOO3 tintmasks bu adaydan çıkarıldı.** Ana Wabbajack kurulumundan önce zorunlu değiller ve Downloads'a koymak onları otomatik kurmaz. Önce ana kurulumu tamamlayın; isterseniz daha sonra [ayrı eklenti adımlarını](docs/POST-INSTALL-ADDONS.md) izleyin.

## 6. Wabbajack ile kurulum

[Beta yayınındaki indirme düğmesini](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.1-beta) kullanın. Bu düğme Wabbajack'in resmî tarayıcı indiricisini açar: Chrome veya Edge kullanın, paketin kaydedileceği yeri seçin ve indirme bitene kadar sekmeyi açık tutun. **Install from disk** için galeri onayını beklemeniz gerekmez.

1. **Code → Download ZIP yalnız bu rehberi indirir, koleksiyon değildir.** Yayımlandığında `.wabbajack` paketini [ARVIKSO Releases](https://github.com/furkanxd/ARVIKSO/releases) sayfasından alın; aynı sürümün notlarını okuyun.
2. Wabbajack'te **Install from disk** seçeneğini açıp `Target Modlist` alanında bu dosyayı seçin. Galeriye eklenmiş bir yayın varsa aynı sürümü galeriden seçmek de mümkündür.
3. `Installation Location` olarak yeni, boş ARVIKSO klasörünü seçin.
4. `Download Location` olarak **önceden indirdiğiniz arşivleri koyduğunuz klasörü** seçin. Bu iki yol aynı olmamalı.
5. Kurulumu başlatın. Gerekli indirme onaylarını tamamlayın; bilgisayarın uykuya geçmesine izin vermeyin.
6. İndirme, doğrulama, açma, yama uygulama ve kurulum aşamalarının bitmesini bekleyin. Yüzde göstergesi tek başına kalan süreyi güvenilir biçimde göstermez.
7. Başarılı bitiş mesajını görmeden MO2 ile oyunu açmayın. Başarısız olursa günlükteki ilk somut hatayı inceleyin.

**Kesilirse:** Aynı paket, aynı kurulum ve aynı arşiv klasörü ile tekrar deneyin. Doğrulanmış arşivleri koruyun; her hatada bütün Downloads klasörünü silmeyin. Aktif işlem sırasında klasörleri başka diske taşımayın.

## 7. MO2 profili ve kişisel seçimler

Kurulum içinde **`ModOrganizer.exe`** bulunan koleksiyon MO2'sini açın. Başka bir global MO2 veya eski koleksiyonun kısayolunu kullanmayın.

### 7.1 Başlangıç profili

| Profil | Kullanım |
| --- | --- |
| **UNBOUND (önerilen)** | Alternatif başlangıç. Yeni karakteri bu profil üzerinde oluşturun. |
| **KLASİK BAŞLANGIÇ** | Helgen at arabası ve klasik açılış. Bu profil için ayrı yeni oyun başlatın. |

Profiller kendi kayıtlarını ve INI ayarlarını kullanır. Bir profildeki başlangıç kaydını diğerine taşımayın; başlangıç modlarını devam eden kayıtta değiştirerek profil dönüştürmeyin.

### 7.2 Ekran çözünürlüğü

MO2 sol panelindeki **Ekran — Birini seç** grubunda monitörünüze uygun **tek** seçenek etkin olsun:

- `16x9 1920x1080`
- `16x9 2560x1440`
- `21x9 3440x1440`

Kaynak profiller 3440×1440 ile hazırlanmıştır; kendi ekranınız farklıysa bunu ilk açılıştan önce değiştirin. Başka oran/çözünürlükler bu adayda ayrı ön ayar olarak doğrulanmadı. Yalnız render çözünürlüğünü düşürmek, arayüz oranını düzeltmenin yerine geçmez.

### 7.3 Grafik kalitesi

Oyun kapalıyken **Araçlar / Tools → ARVIKSO · Grafik kalitesi / Quality** menüsünden **Düşük, Orta veya Yüksek** seçin. Tam olarak bir kalite etkin olmalı; değişiklik sonraki çalıştırmada uygulanır.

| Seçim | Yerel ön ayar sürümü | Not |
| --- | --- | --- |
| Düşük | 1.12.0 | Doğal arayüz, Balanced yeniden yapılandırma, oynanış DoF'u kapalı, Low LOD ve çim/çiçek düzeltmeleri. Theos/NR/kare üretimi kaynak ayarlarda korunur. |
| Orta | 1.4.0 | Ayrı üretilmiş Medium LOD ve orta kalite seçenekleri. |
| Yüksek | 1.4.0 | Ayrı üretilmiş High LOD ve yüksek kalite seçenekleri. |

Kaliteyi **yeni oyundan önce** seçmek en kolay yoldur. LOD değişimini eski bir dış mekân kaydının üstünde sıradan bir grafik ayarı gibi denemeyin. Mevcut kayıtla geçiş gerekiyorsa [DynDOLOD'un güncelleme talimatlarını](https://dyndolod.info/Help/Updating) ve sürümün yayın notunu izleyin; emin değilseniz ayrı yeni oyunla test edin.

### 7.4 Dil

**Araçlar → ARVIKSO · Dil / Language** üzerinden **Türkçe** veya **English** seçin. Araç ilgili ayarları ve dil modlarını birlikte eşler. İki dil katmanını aynı anda açmayın ve seçimi oyun çalışırken değiştirmeyin. Steam kaynak oyununun English olması, koleksiyonun Türkçe oynanmasına engel değildir.

### 7.5 Görünüm, kamera, müzik ve kontroller

| Grup | Seçenekler / işlem |
| --- | --- |
| Görünüm | **Araçlar → ARVIKSO · Seçenekler / Options → Görünüm / Visual look**. Vanta Core, EasySoft veya Arvikso Souls arasından birini seçin. |
| Souls | Mod klasör adında `v01` yazabilir; mevcut `meta.ini` sürümü **6.1.0**. Bu görünüm seçimi, Düşük/Orta/Yüksek kalite seçiminden ayrıdır. |
| Kamera | Aynı Seçenekler aracında **Kamera / Camera**. CINEMACAM veya SmoothCam; yardımcı kamera seçeneklerinin eşlenmesini araca bırakın. |
| Müzik | Sol panelde Skyrim klasikleri, The Sound of Skyrim veya LORKHAN seçeneklerinden biri. |
| Kontrol | **Klavye ve Fare** ya da **Oyun Kolu**. `Back ile Wheeler` eklentisi oyun kolu seçeneğine aittir. |
| Kişisel tercihler | Erişilebilirlik, Serana gözleri ve gövde görünümü gibi sunulan seçenekleri yeni oyundan önce gözden geçirin. |

**Sabit düzeltmeler** ve **üretilen çıktılar** gruplarının sırasını koruyun. Normal kurulumda LOOT ile yeniden sıralama, toplu BodySlide Build, Pandora, PGPatcher, TexGen veya DynDOLOD üretimi yapmanız gerekmez. Bunlar koleksiyonun hazırlanan çıktılarıyla birlikte gelir.

## 8. İlk oyun ve başlangıç ekranları

1. Steam açıkken MO2 sağ üst çalıştırma listesinden **ARVIKSO - Full PBR (SKSE)** seçin ve **Çalıştır** düğmesini kullanın.
2. İlk açılışta shader derleme veya mod başlatma işlemleri normalden uzun sürebilir. İşlem devam ederken art arda yeniden başlatmayın.
3. **Yeni oyun** açın. Eski vanilla ya da başka modlistten kayıt yükleyerek ilk testi yapmayın.
4. **UNBOUND:** Başlangıç modunun sunduğu seçimleri tamamlayın. Bir yapılandırma ekranını bitirip kapanmasını bekledikten sonra sonraki seçime geçin.
5. **KLASİK BAŞLANGIÇ:** Helgen sahnesinin kontrolü devretmesini bekleyin. Açılışta HUD'ın gizlenmesi amaçlanan davranıştır; genel konuşma ve diyalog altyazıları kaynak profilde açıktır. Konsoldan `tm` kullanarak bütün arayüzü zorla kapatmayın.
6. Sınıf/özellik ekranlarında bir seçimi bir kez onaylayın; üst üste tuşa basmayın. Ekranlar kapanmadan MCM, envanter veya yeni bir menü açmayın. Bu ekranların uçtan uca temiz kurulum testi henüz tamamlanmadığı için kesin bekleme süresi verilmez.
7. Kontrol geldikten ve ilk kurulum bildirimleri bittikten sonra güvenli bir yerde **yeni, normal kayıt** oluşturun. İlk referans kaydınızı yalnız F5'e bağlamayın.

## 9. F11, fare makrosu ve grafik tuşları

![F11 verileriyle hazırlanmış güncel tuş rehberi](assets/arvikso-f11-hotkeys-tr.png)

Bu çizim güncel Türkçe F11 eşlemelerini özetler; oyun ekran görüntüsü değildir. Tüm eşlemeler ve klavye düzeni notları [Kontroller](docs/CONTROLS.md) sayfasındadır.

- **F11:** kısayol rehberi.
- **Sağ Alt / AltGr:** en yakın hedefe kilitlenme.
- **Sol Alt:** sıyrılma. Sağ Alt ile aynı işlev değildir.
- **Insert:** Theos DLSS/kare üretimi menüsü.
- **Page Up / Page Down:** NR aç / kapat.
- **Home** ve **Shift+Enter:** Community Shaders menü eşlemeleri.

Fare yazılımında boş bir yan düğmeye **tek Sağ Alt tuşu** atayın. Sol Alt veya `Ctrl+Alt` kısayolu seçmeyin. Basma ve bırakma olayları eşleşsin; tekrar/turbo kullanmayın. **Mouse4 güçlü saldırı** olarak kullanıldığı için o düğmeyi değiştirmek güçlü saldırıyla çakışabilir. [Adım adım makro kurulumu →](docs/CONTROLS.md#fare-yan-tuşunu-sağ-altaltgr-yapma)

## 10. İlk kurulum kontrol listesi

- [ ] Wabbajack kurulum başarıyla tamamlandı.
- [ ] Koleksiyonun kendi MO2'si açılıyor; eksik mod/plugin uyarısı yok.
- [ ] Doğru başlangıç profili seçili.
- [ ] Ekran oranı doğru; yazılar taşmıyor.
- [ ] Tek kalite, tek dil ve tek kontrol seçeneği açık.
- [ ] Oyun MO2 içinden ARVIKSO SKSE ile açılıyor.
- [ ] Yeni oyunda başlangıç ekranları tamamlanabiliyor.
- [ ] F11 rehberi açılıyor; altyazılar görülebiliyor.
- [ ] Klavyeden Sağ Alt hedef kilidi çalışıyor; sonra fare yan düğmesi deneniyor.
- [ ] İç/dış mekân geçişi, kısa yürüyüş ve normal kayıt/yükleme deneniyor.

## 11. Sorun çözme

| Belirti | İlk kontrol / işlem |
| --- | --- |
| Elle indirilen arşiv tekrar isteniyor | `Download Location` gerçekten arşivlerin bulunduğu klasör mü? Arşiv tamamlandı mı? [SHA-256](docs/MANUAL-DOWNLOADS.md#dosyaları-doğrulama) aynı mı? Dosyayı açıp yeniden paketlemeyin. |
| Google Drive kota veya erişim hatası | Özgün bağlantıyı tarayıcıda deneyin. Kota varsa tekrar erişilebilir olmasını bekleyin veya yapımcının yayın sayfasını kontrol edin. Bilinmeyen yeniden paketleri aynı dosya gibi kullanmayın. |
| Eksik Creation Club / oyun dosyası | Sahip olunan içerikleri oyun içinden indirin; doğru Steam kurulumu ve sürümü seçildiğini kontrol edin. Günlükteki tam dosya adına bakın. |
| `Kalite çıktısı eksik / Incomplete generated quality` | Seçilen kalite ve paket sürümünü kontrol edin. Aynı yayımlanmış paketle Wabbajack kurulumunu doğrulayın/yeniden çalıştırın; eksik çıktıyı susturmak için korumayı kapatmayın. |
| MO2 eklenti hatası, ör. `No module named DDS` | Hata metnini kaydedin. Paketin eksik dosyalarını aynı sürümle onarın; MO2'ye rastgele sistem Python paketleri yüklemeyin. |
| Oyun Steam'den açılıyor ama modlar yok | Steam yerine koleksiyon MO2'sindeki **ARVIKSO - Full PBR (SKSE)** girişini kullanın. |
| Yazılar büyük/küçük, HUD kaymış | Doğru ekran seçeneğini ve çözünürlüğü doğrulayın. DLSS giriş çözünürlüğünü doğal arayüz çözünürlüğüyle karıştırmayın. |
| Fare hedef kilidi çalışmıyor | Önce fiziksel Sağ Alt'ı deneyin. TDM MCM hedef kilidi tuşunu, fare uygulama profilini ve yanlış Sol Alt/Ctrl+Alt atamasını kontrol edin. |
| Başlangıç ekranları üst üste biniyor | Art arda onaylamayın. Profil, yeni oyun ve çözünürlük bilgisini not edin; tekrar ediyorsa kısa video ve ilgili hata günlüğüyle bildirin. |
| Pembe/siyah yüzey veya soluk tabela | Kurulum tamamlanmış mı, tek dil/kalite seçili mi, sabit düzeltmeler etkin mi kontrol edin. Başka PBR/ENB veya doku paketi eklediyseniz önce koleksiyonun değiştirilmemiş yapılandırmasıyla karşılaştırın. |
| Çim/çiçek kaybolması veya uzak görünüm sorunu | Seçilen kaliteyi, yeni oyunla test edilip edilmediğini ve konumu bildirin. Çim/LOD düzeltmelerini kapatarak ya da rastgele INI değerleri ekleyerek sorunu maskelemeyin. |
| Düşük performans | Aynı sahnede çözünürlük ve kaliteyi karşılaştırın. Kare üretimi gösterilen FPS'i etkiler; gerçek akıcılığı, VRAM'i ve gecikmeyi ayrıca değerlendirin. Kesin 7–8 GB VRAM hedefi vaat edilmez. |

Destek talebinde paket sürümü, profil, kalite, çözünürlük, GPU/VRAM, hatanın metni ve tekrar adımlarını belirtin. Günlüğü paylaşmadan önce hesap bilgileri, anahtarlar ve kişisel dosya yollarını ayıklayın. [GitHub Issues](https://github.com/furkanxd/ARVIKSO/issues)

## 12. Güncelleme, kayıt ve kaldırma

**Güncelleme:** Önce yeni sürüm notunu okuyun. Kayıt uyumluluğu açıkça belirtilmediyse eski kaydın çalışacağını varsaymayın. MO2'yi ve oyunu kapatın; kendi kayıtlarınızı yedekleyin. Aynı arşiv havuzu yeniden kullanılabilir, fakat yeni paket farklı dosya sürümleri isteyebilir.

**Kayıtlar:** Her profilin yerel kayıt ayarı açıktır. MO2 kayıtlar bölümünden doğru profile ait kayıtları bulun. Kendi tuş/MCM değişiklikleriniz sonraki kayıtlarda taşınabileceğinden F11 haritasıyla sonradan fark oluşabilir.

**Yer açma:** Downloads arşivleri oyunun canlı `mods` klasörü değildir. Arşivleri kaldırmak onarım/yeniden kurulumda tekrar indirmeye yol açar; önce yedek planınızı düşünün. `mods`, `Stock Game`, `profiles` veya üretilen çıktıları oynayan kurulumdan rastgele silmeyin.

**Kaldırma:** Kendi kayıtlarınızı ve ekran görüntülerinizi alın; yalnız size ait ARVIKSO kurulum klasörünü kaldırın. Birden fazla koleksiyonun kullandığı ortak indirme havuzunu veya Steam temel oyununu birlikte silmeyin.

---

Genel kurulum için [Wabbajack belgeleri](https://wiki.wabbajack.org/user_documentation/Installing%20a%20Modlist.html), hata durumunda [resmî FAQ](https://wiki.wabbajack.org/user_documentation/Troubleshooting%20FAQ.html) kullanılmıştır. ARVIKSO'ya özgü menüler ve tuşlar, bu adayın yerel dosyalarından kontrol edilmiştir.

Türkçe ve İngilizce yardım: [ARVIKSO Discord](https://discord.gg/FXe6UX48ss). Paket sürümü, profil, kalite, çözünürlük, GPU/VRAM, RAM ve hata adımını belirtin. Günlük paylaşmadan önce kişisel yolları, kullanıcı adlarını ve erişim anahtarlarını temizleyin.
