# Kurulumdan önce indirilecek arşivler

[English](MANUAL-DOWNLOADS.en.md) · [Ana sayfa](../README.md) · [Temiz kurulum](../INSTALLATION.md) · [Tüm dış kaynaklar](EXTERNAL-SOURCES.md)

**Sürüm kapsamı: 0.3.0.1 beta — 28 Kasım 2026.** [Beta yayın notu ve indirme](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.1-beta). Aşağıdaki üç arşiv bu paketin manifestinde seçilmiştir; belirtilen sürüm ve dosya özetleriyle eşleşen özgün dosyaları kullanın. Temiz kurulum ve oyun kabul testi henüz yapılmadı.

## Doğru işlem sırası

1. Kullanacağınız ARVIKSO sürümünün yayın notunu ve bu sayfayı okuyun.
2. Paketin istediği elle indirilecek dosyaları özgün bağlantılarından indirin. `.crdownload` veya `.part` dosyalarının tamamlanmasını bekleyin.
3. Arşivleri **açmadan, değiştirmeden ve yeniden sıkıştırmadan**, Wabbajack'te seçeceğiniz **Download Location** klasörüne koyun. Örnek: `E:\ARVIKSO-Downloads`.
4. Wabbajack'te aynı arşiv klasörünü seçip yayımlanmış doğru `.wabbajack` paketiyle kurulumu başlatın.
5. Wabbajack içerik özeti eşleşen mevcut arşivleri kullanır. Farklı sürümü yeniden adlandırmak doğru dosyayı oluşturmaz. Bir arşivi klasöre koymak, pakette yer almayan bir modu otomatik olarak kurmaz.

Windows'un kullanıcı **İndirilenler** klasörü ile Wabbajack'in **Download Location** seçimini karıştırmayın. Kurulum klasörü ve arşiv klasörü farklı olmalıdır.

## Google Drive kaynakları

Bu üç kaynak kimliği Wabbajack izin listesinde. Kullanılan **4.3.2.1** sürümünde Google Drive kaynakları elle indirme akışına yönlendirilir. **Son 0.3.0.1 manifestinde üç arşiv de seçildi; ana kurulum için doğru içerikleri hazırlayın.**

### [Dint999] BDOR Hairs SSE 0.23.7z

- **[Google Drive'dan indir](https://drive.google.com/file/d/1B1p7p13mZWTrHCE6dsel4jRGtOsHuu7k/view)**
- Boyut: **402,207,950 bayt** (383.58 MiB).
- SHA-256: `0882de9f2f5d40a7f0857929437cf7b7122e5164f7ab1a36553bd5e687c04237`

**Doğru indirilecek sürüm 0.23.** Derleme adayındaki eski yerel arşiv etiketi 0.22 görünse de indirme kaynağı ve doğrulanan içerik 0.23'tür. Wabbajack hedef kurulum içeriğini kendi yamalarıyla oluşturur. Eski 0.22 dosyasını yeniden adlandırarak kullanmayın; yukarıdaki içerik özetiyle eşleşmesi gerekir.

**28 Kasım erişim notu:** Google Drive bu dosya için kota aşımı bildirdi. Doğru arşivi daha önce indirdiyseniz aynı SHA-256 ile kullanabilirsiniz. Henüz indirmediyseniz erişimin yeniden açılmasını bekleyin veya yapımcının aynı dosyaya ait resmî alternatifini kontrol edin. GitHub'daki bağlantı kotayı kaldırmaz; burada doğrulanmış başka bir indirme kaynağı ilan edilmiyor.

### [Dint999] FacePartMod (SSE)  v0.6b.7z

- **[Google Drive'dan indir](https://drive.google.com/file/d/1RQl8ki73fgLnzBZn6EWjneuW4Dk8TUO_/view)**
- Boyut: **27,011,750 bayt** (25.76 MiB).
- SHA-256: `9b5b45e0e4298eb0514ffc8e8ad8a935e5f51ea0b461e80437d46edd82126b5a`

### HDT-SMP Nord Steelheart Armor Patch for CBBE 3BA.rar

- **[Google Drive'dan indir](https://drive.google.com/file/d/1ADieQvqDlyL8wi4zq-Su_mV-dSBrLc7Y/view)**
- Boyut: **15,568,018 bayt** (14.85 MiB).
- SHA-256: `ae2f870e96653ca339e2c58b1d8160347bb0179785ebd5364dd79c07d3f5b0ab`

**Bu 3BA varyantı son manifestte seçildi.** Wabbajack farklı bir Nord Steelheart dosyası isterse bu arşivi onun yerine kullanmayın.

## Diğer kaynaklar ve indirme hataları

**[75 Nexus dışı kaynak ve özgün bağlantıları](EXTERNAL-SOURCES.md)**: 48 Patreon, 21 GitHub, 3 Google Drive ve 3 Wabbajack CDN kaynağı. Gereken tarayıcı indirmelerini önceden yapabilirsiniz. Listenin tamamını indirmek zorunlu değildir.

Bir dosya tekrar istenirse hata mesajındaki **dosya adı ve sürümü** bu listeyle karşılaştırın; doğru dosyayı aynı Download Location klasörüne koyup aynı paket ve kurulum yollarıyla yeniden deneyin. Tamamlanmış arşivleri veya kurulum klasörünü silmeyin. Arşiv bozuksa yalnız o dosyayı yeniden indirin. Bağlantı silinmişse veya yanlış içerik sunuyorsa başka sürümü aynı adla kullanmayın; kaynak bağlantısının düzeltilmesi gerekir.

Yeni bir kaynak için rehbere eklenecek kayıt, tam dosya adını, sürümü, özgün bağlantıyı, bilinen boyut/özeti ve hangi ARVIKSO sürümünde gerektiğini belirtir. Son seçim için [69 Nexus dışı arşiv tablosunu](SELECTED-SOURCES.md) kullanın; 75 kayıtlı eski envanter bir zorunlu indirme listesi değildir.

## Bu adaydan çıkarılan iki eklenti

**Hedge Mage 3BA SMP yaması** ve **XOXXOO3 tintmasks**, 0.3.0.1 adayının Wabbajack kurulum tarifinde yok. Bunları önceden Downloads'a koymak bu adayda otomatik kurulumlarını sağlamaz. Özgün bağlantılar ve ayrı MO2 kurulumu [kurulum sonrası eklentiler sayfasında](POST-INSTALL-ADDONS.md) bulunur. Ana kurulum için zorunlu değiller.

## Dosyaları doğrulama

PowerShell'de kendi arşiv yolunuzu kullanın. Bu komut dosyayı değiştirmez:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\[Dint999] BDOR Hairs SSE 0.23.7z'
```

Diğer arşivler için dosya adını değiştirin. Sonuç yukarıdaki ilgili SHA-256 ile aynı olmalı; harflerin büyük/küçük olması fark etmez. Farklıysa eksik indirme veya farklı sürümü kontrol edin.

## Derleme ile kurulum arasındaki ayrım

Önceden indirme, **kullanıcının kurulumunda** doğru arşivin hazır bulunmasını sağlar. Wabbajack'in **paket hazırlanırken** yaptığı kaynak izin ve bütünlük doğrulamasını kaldırmaz. Bir bağlantıyı GitHub rehberine eklemek, dosyayı çalışan derlemenin kaynağına veya kurulum tarifine kendiliğinden eklemez.

[Wabbajack kurulum rehberi](https://wiki.wabbajack.org/user_documentation/Installing%20a%20Modlist.html) · [4.3.2.1 manuel kaynak davranışı](https://github.com/wabbajack-tools/wabbajack/blob/4.3.2.1/Wabbajack.Downloaders.ManualSources/AManualSourceDownloader.cs)
