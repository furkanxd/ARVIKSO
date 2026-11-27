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

## 3. Doğru klasör ve kurulum

```text
E:\ARVIKSO-Downloads\
├── HDT-SMP Hedge Mage Armor Patch for CBBE 3BA.rar
└── tintmasks .zip
```

1. İndirmelerin tamamlanmasını bekleyin.
2. `.rar` ve `.zip` dosyalarını **açmayın / yeniden sıkıştırmayın**.
3. Dosyaları alt alt klasörlere ayırmadan seçtiğiniz arşiv klasörüne koyun.
4. Wabbajack'te **Download Location** olarak bu klasörü seçin.
5. Yayımlanmış doğru `.wabbajack` paketiyle kurulumu başlatın.

Önceden bulunan dosyalar içerik özetiyle eşleştirilir. Farklı sürümü yeniden adlandırmak, eşleşen dosya oluşturmaz. İki arşivi MO2'ye elle eklemeyin; sıralama ve kurulum tarifini Wabbajack uygular.

## Dosyaları doğrulama

PowerShell'de kendi arşiv yolunuzu kullanarak çalıştırabilirsiniz. Bu komutlar dosyaları değiştirmez:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\HDT-SMP Hedge Mage Armor Patch for CBBE 3BA.rar'
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\tintmasks .zip'
```

Sonuçlar yukarıdaki değerlerle aynı olmalı; harflerin büyük/küçük olması fark etmez. Farklıysa eksik indirme veya farklı sürüm olasılığını kontrol edin.

## Yayın durumu hakkında

Bu iki kaynak için [Wabbajack kaynak listesi talebi #1032](https://github.com/wabbajack-tools/opt-out-lists/issues/1032) açılmıştır. 28 Kasım 2026'da, iki kaynak kimliğini ekleyen **[değişiklik talebi #1033](https://github.com/wabbajack-tools/opt-out-lists/pull/1033)** de incelemeye sunuldu; son kontrol sırasında henüz birleştirilmemişti.

**Kullanıcının dosyaları önceden Downloads'a koyması, derleyicinin kaynak doğrulama/onay zorunluluğunu kaldırmaz.** `manualURL` da kaynak denetimine tabidir. Dosyayı bir rehberden indirmek veya önceden indirmiş olmak, derleme sırasında seçilmiş kaynağı kendiliğinden değiştirmez. Bu rehber, o denetimi atlatma veya paketin başarıyla tamamlandığını ilan etme yöntemi değildir. Son paket yayımlandığında geçerli kurulum tarifi ve kaynak durumu ayrıca doğrulanmalıdır.
