# ARVIKSO Beta 2 kurulum rehberi · 0.3.0.2

Beta 2 için [Yay ve Pusula 1.0.0](https://github.com/furkanxd/ARVIKSO/blob/main/docs/BETA2-BOW-COMPASS.md) · Yönlü yay taklası ve kişisel harita işaretinin mesafesi.

[English](INSTALLATION.en.md) · [Tuşlar ve oyun kolu](docs/CONTROLS.md) · [İndirilecek dosyalar](docs/MANUAL-DOWNLOADS.md) · [Sürüm durumu](docs/RELEASE-STATUS.md)

**[ARVIKSO Beta 2 · 0.3.0.2 · İndir / Download](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.2-beta)**. Bir oyuncu Beta 2’yi temiz kurdu ve MO2’deki tüm kullanıcı seçenekleri arasında geçişi doğruladı. [Kurulum ve ENB kontrolü / Installation and ENB checks](docs/RELEASE-STATUS.md).

> [!IMPORTANT]
> [NPC yüz düzeltmesi 1.1’i indir (ZIP)](https://github.com/furkanxd/ARVIKSO/releases/download/v0.3.0.2-beta/ARVIKSO-Beta2-0.3.0.2-NPC-Faces-Hotfix-1.1.zip) — Kurulumdan sonra, oyunu açmadan önce 3. bölümü uygulayın.

## 1. Skyrim’i ve diskleri hazırlayın

1. Windows’ta Steam üzerinden Skyrim Special Edition’ı İngilizce kurun. Steam’den dosyaları doğrulayın. Oyunu bir kez açıp **Creations** içinden sahip olduğunuz Anniversary Upgrade içeriklerini indirin ve oyunu kapatın. Paket Steam kaynak sürümü **1.7.104.0** ile eşleşir. Koleksiyon kendi `Stock Game` klasöründe **1.6.1170.0** çalıştırır.
2. Mevcut kurulumunuzu ve kayıtlarınızı koruyun. Wabbajack uygulaması, açılacak boş kurulum klasörü ve arşiv klasörü için üç ayrı konum seçin. Örneğin `D:\Wabbajack`, `D:\ARVIKSO-Beta2` ve `E:\ARVIKSO-Downloads`. Oyun ve modları SSD’ye kurun. Arşivleri HDD’de tutabilir, önceki Wabbajack indirme klasörünüzü tekrar kullanabilirsiniz. Hedefi Steam, Program Files ve OneDrive dışında seçin.
3. Paket **27,84 GB**, Steam dışından sağlanan mod arşivleri **283,61 GB**. Tek diskte geçici işlemler için de alan bırakın. [Ayrıntılı alan planı](docs/REQUIREMENTS.md)

## 2. Arşivleri hazırlayıp Wabbajack’i çalıştırın

**ENB 0.505 · Son arşiv beklemede kalırsa**

1. **Preflight → Automated downloads** ekranında kalan dosya `enbseries_skyrimse_v0505.zip` ise **Download by hand** düğmesine basın. Açılan **Manual download** ekranında **Open page** seçeneğini kullanın. Tarayıcı indirmeyi doğrudan başlatabilir.
2. Tarayıcı yalnızca güvenli olmayan bağlantı veya az indirilen dosya uyarısıyla indirmeyi duraklatırsa, kaynağın **enbdev.com** ve dosya adının yukarıdakiyle aynı olduğunu kontrol edin. Bu dosya için **Yine de indir / Sakla** seçeneğini kullanabilirsiniz. Zararlı yazılım algılanırsa durun.
3. ZIP’i açmadan Wabbajack’in ekranda izlediğini belirttiği **İndirilenler** klasöründe bırakın. Wabbajack dosyayı algılar, içeriğini doğrular ve kuruluma devam eder. Başka klasöre indirdiyseniz **I downloaded it elsewhere** ile ZIP’i gösterin. Dosya eşleşmezse [resmî 0.505 sayfasından](https://enbdev.com/mod_tesskyrimse_v0505.htm) yeniden alın. Beklenen boyut **3.363.815 bayt**, SHA-256 değeri [elle indirilen dosyalar](docs/MANUAL-DOWNLOADS.md) tablosundadır.

Seçilebilir grafik sistemleri aynı kurulum paketindedir. Community Shaders kullanacak olsanız bile Wabbajack kurulum sırasında ENB arşivini ister. Elle sağlanan diğer dosyaların adları, boyutları ve özgün bağlantıları [indirme listesinde](docs/MANUAL-DOWNLOADS.md) bulunur.

1. [Resmî Wabbajack uygulamasını](https://www.wabbajack.org/) açın ve Nexus hesabınızla oturum açın. Beta 2 için kullanılan derleyici sürümü **4.3.2.2**.
2. **Browse lists** ekranında **Non-featured** ve **NSFW** filtrelerini açıp **ARVIKSO** arayın. **0.3.0.2 → Download & Install** seçeneğine basın. [Sürüm sayfasından indirdiğiniz .wabbajack paketini](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.2-beta) **Install from disk** ile de açabilirsiniz.
3. **Installation Location** alanında boş Beta 2 klasörünü, **Download Location** alanında hazırladığınız arşiv klasörünü seçin. İstenen tarayıcı indirmelerini tamamlayın. Kurulum kesilirse aynı paketle aynı iki konumu seçerek devam edin.
4. Başarı bildiriminin ardından kurulum klasörünün içindeki `ModOrganizer.exe` dosyasını açın.

## 3. İlk açılışta MO2 seçenekleri

### İlk oynayıştan önce NPC yüz yamasını kurun

1. [NPC yüz düzeltmesi 1.1’i indir (ZIP)](https://github.com/furkanxd/ARVIKSO/releases/download/v0.3.0.2-beta/ARVIKSO-Beta2-0.3.0.2-NPC-Faces-Hotfix-1.1.zip). Wabbajack kurulumu tamamlanınca oyunu kapatın. MO2’de **Arşivden mod kur** ile ZIP’i seçin.
2. Sol panelde yamayı, sağdaki **Eklentiler** sekmesinde `ARVIKSO - Beta 2 NPC Faces.esp` dosyasını etkinleştirin. Beta 2’nin varsayılan sırasında eklentiyi `DynDOLOD.esp` dosyasının hemen üstüne yerleştirin.
3. Klasik ve UNBOUND kullanıyorsanız seçimi iki profilde de yapın. Daha önce üç Akçay yüzü için 1.0 yamasını kurduysanız onu kapatıp 1.1’i kullanın. Mevcut kaydınızla devam edebilirsiniz.

Yama 76 NPC kaydındaki baş parçalarını kurulu yüz modelleriyle eşleştirir. İki profilin dosyaları kontrol edildi. Oyun içi görsel teyit bekleniyor. Bothela’nın ırk uyuşmazlığı açık. [Tam NPC listesi](docs/BETA2-NPC-FACES.txt).

| Seçim | Ne yapmalısınız? |
| --- | --- |
| Profil | **KLASİK BAŞLANGIÇ** Helgen girişini veya oyun içinden introyu atlamayı sunar. Legacy of the Dragonborn müzesi bu profildedir. **UNBOUND (önerilen)** alternatif başlangıç seçimlerini sunar. |
| Dil ve ekran | Türkçe ya da English seçin. İki profilin paket ayarı **3440×1440 (21:9)**. 16:9 oynuyorsanız ilk açılıştan önce **1920×1080** veya **2560×1440** seçin. |
| Grafik sistemi ve görünüm | Varsayılan **Community Shaders + ARVIKSO Souls**. CS içinde Vanta Core veya EasySoft da seçilebilir. **ENB** seçerseniz Cabbage, NAT III, Pi-CHO veya Silent Horizons 2’den birini seçin. **Bottled Shaders V2** test aşamasındadır. Grafik sistemini kullanıcı seçenekleri bölümünden değiştirin. |
| Kalite ve DLSS | Başlangıç ayarı **Orta**. Düşük veya Yüksek seçildiğinde profil uygun destek dosyalarını yönetir. Theos Standard **0.7.7** seçili gelir; **0.7.5** alternatiftir. Desteklenen donanım için başlangıç değerleri kare üretiminde **×2**, Neural Rendering’de **1 geçiş**. |
| Kontrol, kamera ve müzik | Klavye/fare veya oyun kolu seçin. SmoothCam ve LORKHAN varsayılandır. **Back ile Wheeler** oyun kolu için isteğe bağlıdır. |
| Oyuncu sesi | Kadın ve erkek için ayrı ayrı en fazla bir DBVO sesi seçin. Bella (EN) varsayılan kadın sesidir. Ses paketinin kapsadığı diyaloglar seslendirilir. |
| Hazır başlangıç | Altı isteğe bağlı test paketi başlangıçta kapalıdır. Normal bir oyun için böyle bırakın. Paket kullanacaksanız tek paket seçin; MO2 satırında karakterin seviyesi, ırkı, cinsiyeti, geçmişi, özelliği ve sınıfı yazar. |

Otomatik profil desteği, üretilmiş LOD ve sabit düzeltme ayraçlarını MO2 yönetir. Steam açıkken sağ üstte **ARVIKSO - Full PBR (SKSE)** seçip **Çalıştır**’a basın. Oyun içinde **F11** tuş rehberini açar.

## 4. Kayıtlar, güncelleme ve sorun giderme

- MO2 araçlarından **ARVIKSO · Seçenekler / Options → Kayıtları yedekle / Back up saves** yoluyla kuruluma ait olmayan bir klasöre yedek alın. Yeni kurulumda **Kayıt yedeğini geri yükle / Restore saves** ile aktarın. Mevcut karakteri açarken aynı profil ve hazır başlangıç seçimini kullanın. Yedeği saklayın; eski kaydın uyumluluğu etkin eklentilere ve kaydın durumuna bağlıdır.
- Bir hazır pakette kayıt varsa **Devam Et / Yükle**, ilk kez kullanılan pakette **Yeni Oyun** beklenir. Eski karakteriniz görünmüyorsa önce profil ve paket seçimini kontrol edin.
- **Ekran taşması:** MO2 ekran seçimini monitörünüzle eşleştirin. **Eksik arşiv:** Wabbajack’in istediği adı ve sürümü indirme listesiyle karşılaştırın. **Eksik ana eklenti:** seçtiğiniz profil ve otomatik destek seçeneklerini kontrol edin. Destek isterken profil, grafik sistemi, paket sürümü ve hata metnini paylaşın. [Discord](https://discord.gg/FXe6UX48ss)
- **Bilinen görsel sorun:** Arcadia kadın önayarında kaş görünümü hatalı olabilir.
