# ARVIKSO Beta 2 kurulum rehberi · 0.3.0.2

[English](INSTALLATION.en.md) · [Tuşlar ve oyun kolu](docs/CONTROLS.md) · [İndirilecek dosyalar](docs/MANUAL-DOWNLOADS.md) · [Sürüm durumu](docs/RELEASE-STATUS.md)

**BETA 0.3.0.1 şu anda indirilebilen sürüm.** Bu rehber 0.3.0.2 içindir. Beta 2 temiz kurulum ve ENB kontrolünde. Bugün önceki sürümü kurmak için [0.3.0.1 paketini](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.1-beta) ve [o sürümün rehberini](https://github.com/furkanxd/ARVIKSO/blob/2199f02c2dda0f87e28d247203571b64dd48fceb/INSTALLATION.md) birlikte kullanın.

## 1. Skyrim’i ve diskleri hazırlayın

1. Windows’ta Steam üzerinden Skyrim Special Edition’ı İngilizce kurun. Steam’den dosyaları doğrulayın. Oyunu bir kez açıp **Creations** içinden sahip olduğunuz Anniversary Upgrade içeriklerini indirin ve oyunu kapatın. Paket Steam kaynak sürümü **1.7.104.0** ile eşleşir. Koleksiyon kendi `Stock Game` klasöründe **1.6.1170.0** çalıştırır.
2. Mevcut kurulumunuzu ve kayıtlarınızı koruyun. Wabbajack uygulaması, açılacak boş kurulum klasörü ve arşiv klasörü için üç ayrı konum seçin. Örneğin `D:\Wabbajack`, `D:\ARVIKSO-Beta2` ve `E:\ARVIKSO-Downloads`. Oyun ve modları SSD’ye kurun. Arşivleri HDD’de tutabilir, önceki Wabbajack indirme klasörünüzü tekrar kullanabilirsiniz. Hedefi Steam, Program Files ve OneDrive dışında seçin.
3. Paket **27,84 GB**, Steam dışından sağlanan mod arşivleri **283,61 GB**. Tek diskte geçici işlemler için de alan bırakın. [Ayrıntılı alan planı](docs/REQUIREMENTS.md)

## 2. Arşivleri hazırlayıp Wabbajack’i çalıştırın

**ENB 0.505 kurulumu.** Resmî sürüm sayfasındaki indirme düğmesinden `enbseries_skyrimse_v0505.zip` dosyasını indir. ZIP dosyasını açmadan, adıyla birlikte Wabbajack’te seçtiğin indirme klasörüne koy. Ardından kurulumu başlat. Kurulum ENB indirmesinde durduysa aynı hedef ve indirme klasörleriyle tekrar çalıştır. [ENBSeries 0.505](https://enbdev.com/mod_tesskyrimse_v0505.htm).

Seçilebilir grafik sistemleri aynı kurulum paketindedir. Community Shaders kullanacak olsanız bile Wabbajack kurulum sırasında ENB arşivini ister. Elle sağlanan diğer dosyaların adları, boyutları ve özgün bağlantıları [indirme listesinde](docs/MANUAL-DOWNLOADS.md) bulunur.

1. [Resmî Wabbajack uygulamasını](https://www.wabbajack.org/) açın ve Nexus hesabınızla oturum açın. Beta 2 için kullanılan derleyici sürümü **4.3.2.2**.
2. Beta 2 yayımlandığında [Releases](https://github.com/furkanxd/ARVIKSO/releases) sayfasındaki **0.3.0.2** indirmesinden `ARVIKSO-0.3.0.2-beta.wabbajack` dosyasını alın. Wabbajack’te **Install from disk** ile açın. GitHub’daki **Code → Download ZIP** proje belgelerini indirir.
3. **Installation Location** alanında boş Beta 2 klasörünü, **Download Location** alanında hazırladığınız arşiv klasörünü seçin. İstenen tarayıcı indirmelerini tamamlayın. Kurulum kesilirse aynı paketle aynı iki konumu seçerek devam edin.
4. Başarı bildiriminin ardından kurulum klasörünün içindeki `ModOrganizer.exe` dosyasını açın.

## 3. İlk açılışta MO2 seçenekleri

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
