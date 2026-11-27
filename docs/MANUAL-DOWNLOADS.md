# Kurulumdan önce indirilecek arşivler

[Ana sayfa](../README.md) · [Temiz kurulum](../INSTALLATION.md)

Bu iki dosyayı Wabbajack kurulumundan **önce** indirin ve Wabbajack'te seçeceğiniz **Download Location** klasörüne arşiv olarak koyun. Örnek: `E:\ARVIKSO-Downloads`. Windows'un varsayılan kullanıcı İndirilenler klasörüyle karıştırmayın.

## 1. Hedge Mage — CBBE 3BA SMP yaması

- Dosya: **`HDT-SMP Hedge Mage Armor Patch for CBBE 3BA.rar`**
- [Yapımcı tatururutia'nın yayın sayfası](https://www.patreon.com/tatururutia/posts/hdt-smp-hedge-158487969)
- **[Dosyayı Google Drive'dan indir](https://drive.google.com/file/d/1kEG7BU-qM5UuOg_rO5eoR0EuQK6jmky6/view)**
- Boyut: **14.209.868 bayt** (yaklaşık 13,55 MiB).
- SHA-256: `730cb56e7fd26a847ea1958bc093c7ad9bbb8a8f0e2156098f9b53fe7f0fbf73`

Bu arşiv ARVIKSO tarafından yazılmış bir mod olarak sunulmaz. Kaynak modun hakları ve izinleri yapımcısına aittir.

## 2. XOXXOO3 tintmasks

- Dosya: **`tintmasks .zip`** — `tintmasks` ile `.zip` arasında bir boşluk vardır.
- **[Dosyayı Google Drive'dan indir](https://drive.google.com/file/d/1ASUh_Yfn8fFVKlZQacT5rCxyClPKy517/view)**
- Boyut: **6.554.074 bayt** (yaklaşık 6,25 MiB).
- SHA-256: `f8d9eb16158ae70aa11efb1ceb5c893afd4c6b7925cc7727ff2606771039547a`

XOXXOO3 dosyasının özgün yapımcı yayın sayfası bu rehber için bağımsız olarak doğrulanamadı. Verilen bağlantı derleme adayında kullanılan açık kaynaktır; ARVIKSO adına yazarlık veya yeniden dağıtım izni iddiası taşımaz.

## 3. Diğer Google Drive kaynakları — önceden hazırlamak isteyenler için

Aşağıdaki üç kaynak kimliği **zaten Wabbajack izin listesinde**. Ek kaynak başvurusu gerekmiyor. Otomatik indirmede kota/erişim sorunu yaşarsanız veya dosyaları önceden hazırlamak isterseniz kullanabilirsiniz. Son paket arşiv seçimi tamamlanmadığından üçünün de zorunlu olduğunu ilan etmiyoruz.

### [Dint999] BDOR Hairs SSE 0.23.7z

- **[Google Drive'dan indir](https://drive.google.com/file/d/1B1p7p13mZWTrHCE6dsel4jRGtOsHuu7k/view)**
- Boyut: **402,207,950 bayt** (383.58 MiB).
- SHA-256: `0882de9f2f5d40a7f0857929437cf7b7122e5164f7ab1a36553bd5e687c04237`

**Doğru indirilecek sürüm 0.23.** Derleme adayındaki eski yerel arşiv etiketi 0.22 görünse de indirme kaynağı ve doğrulanan içerik 0.23'tür. Wabbajack hedef kurulum içeriğini kendi yamalarıyla oluşturur. Eski 0.22 dosyasını yeniden adlandırarak kullanmayın; yukarıdaki içerik özetiyle eşleşmesi gerekir.

### [Dint999] FacePartMod (SSE)  v0.6b.7z

- **[Google Drive'dan indir](https://drive.google.com/file/d/1RQl8ki73fgLnzBZn6EWjneuW4Dk8TUO_/view)**
- Boyut: **27,011,750 bayt** (25.76 MiB).
- SHA-256: `9b5b45e0e4298eb0514ffc8e8ad8a935e5f51ea0b461e80437d46edd82126b5a`

### HDT-SMP Nord Steelheart Armor Patch for CBBE 3BA.rar

- **[Google Drive'dan indir](https://drive.google.com/file/d/1ADieQvqDlyL8wi4zq-Su_mV-dSBrLc7Y/view)**
- Boyut: **15,568,018 bayt** (14.85 MiB).
- SHA-256: `ae2f870e96653ca339e2c58b1d8160347bb0179785ebd5364dd79c07d3f5b0ab`

Bu 3BA varyantının son paket tarafından seçilip seçilmeyeceği henüz kesinleşmedi. Wabbajack farklı bir Nord Steelheart dosyası isterse bu arşivi onun yerine kullanmayın.

## 4. Diğer indirme bağlantıları

**[77 Nexus dışı kaynağın bağlantı listesi](EXTERNAL-SOURCES.md)**: 48 Patreon, 21 GitHub, 5 Google Drive ve 3 Wabbajack CDN kaynağı. Listede bulunmak, her dosyanın elle indirilmesinin zorunlu olduğu anlamına gelmez. Son paketin istediği dosyaları esas alın; otomatik indirme sorunu olursa ilgili özgün bağlantıyı kullanın.

## 5. Doğru klasör ve kurulum

```text
E:\ARVIKSO-Downloads\
├── HDT-SMP Hedge Mage Armor Patch for CBBE 3BA.rar
└── tintmasks .zip
```

1. İndirmelerin tamamlanmasını bekleyin.
2. `.rar`, `.zip` ve `.7z` dosyalarını **açmayın / yeniden sıkıştırmayın**.
3. Dosyaları alt alt klasörlere ayırmadan seçtiğiniz arşiv klasörüne koyun.
4. Wabbajack'te **Download Location** olarak bu klasörü seçin.
5. Yayımlanmış doğru `.wabbajack` paketiyle kurulumu başlatın.

Önceden bulunan dosyalar içerik özetiyle eşleştirilir. Farklı sürümü yeniden adlandırmak, eşleşen dosya oluşturmaz. Bu arşivleri MO2'ye elle eklemeyin; sıralama ve kurulum tarifini Wabbajack uygular.

## Dosyaları doğrulama

PowerShell'de kendi arşiv yolunuzu kullanarak çalıştırabilirsiniz. Bu komutlar dosyaları değiştirmez:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\HDT-SMP Hedge Mage Armor Patch for CBBE 3BA.rar'
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\tintmasks .zip'
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\[Dint999] BDOR Hairs SSE 0.23.7z'
```

Sonuçlar yukarıdaki değerlerle aynı olmalı; harflerin büyük/küçük olması fark etmez. Farklıysa eksik indirme veya farklı sürüm olasılığını kontrol edin.

## Yayın durumu hakkında

Bu iki kaynak için [Wabbajack kaynak listesi talebi #1032](https://github.com/wabbajack-tools/opt-out-lists/issues/1032) açılmıştır. 28 Kasım 2026'da, iki kaynak kimliğini ekleyen **[değişiklik talebi #1033](https://github.com/wabbajack-tools/opt-out-lists/pull/1033)** de incelemeye sunuldu; son kontrol sırasında henüz birleştirilmemişti.

**Kullanıcının dosyaları önceden Downloads'a koyması, derleyicinin kaynak doğrulama/onay zorunluluğunu kaldırmaz.** `manualURL` da kaynak denetimine tabidir. Dosyayı bir rehberden indirmek veya önceden indirmiş olmak, derleme sırasında seçilmiş kaynağı kendiliğinden değiştirmez. Bu rehber, o denetimi atlatma veya paketin başarıyla tamamlandığını ilan etme yöntemi değildir. Son paket yayımlandığında geçerli kurulum tarifi ve kaynak durumu ayrıca doğrulanmalıdır.
