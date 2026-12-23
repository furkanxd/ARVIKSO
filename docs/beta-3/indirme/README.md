# ARVIKSO Final Beta 3 · 0.3.0.3

[Kesintiden devam eden indiriciyi indir / Download the resumable downloader](https://github.com/furkanxd/ARVIKSO/raw/refs/heads/main/docs/beta-3/indirme/ARVIKSO-Resume-0.3.0.3-v2.zip) · [English](#english)

## İndirme 7 GB civarında kesiliyor

Bu araç Windows'ta yalnızca **ARVIKSO-0.3.0.3-beta.wabbajack** dosyasını indirir. Normal indirme bittiyse bu araca gerek yok. Wabbajack'in mod arşivlerini indirdiği aşama için [kurulum rehberine](../../../INSTALLATION.md) bakın.

1. Bu paket için en az **16 GB boş alanı olan** yerel bir NTFS veya exFAT diskte boş bir klasör açın. Örnek olarak `D:\ARVIKSO-Indir` kullanabilirsiniz. Bu klasörü oyun veya liste kurulum klasöründen ayrı tutun.
2. İndirdiğiniz ZIP'e sağ tıklayıp **Tümünü ayıkla** seçeneğini kullanın. Dört dosya aynı klasörde kalsın. ZIP içinden çalıştırmayın.
3. **ARVIKSO-Indir.cmd** dosyasına çift tıklayın. Yönetici izni veya hesap bilgisi gerekmez. Dosya aynı klasöre kaydedilir.
4. Bağlantı kesilirse araç yeniden dener. Pencere kapanırsa **.arvikso.partial dosyasını silmeden** aynı klasörde aynı aracı tekrar açın. Kayıtlı parçaları kontrol ederken sayaç baştan ilerleyebilir. **Disk** önceden doğrulanan, **Import** başka dosyadan alınan, **CDN** internetten indirilen parça sayısıdır.
5. **DOGRULANDI / VERIFIED** yazısını bekleyin. Wabbajack → **Install from disk** ile oluşan `.wabbajack` dosyasını seçin. Kurulum ve mod arşivleri için [ayrıca disk alanı](../../REQUIREMENTS.md) gerekir.

**Önceki indirmeyi kullanmak isterseniz** önce indirmeyi durdurun ve dosyayı kullanan uygulamayı kapatın. Elinizde bu sürümden kalan tek bir yerel dosya varsa onu **ARVIKSO-Indir.cmd** üzerine sürükleyebilirsiniz. Araç bu dosyayı yalnızca okur. Aynı konumdaki tam ve doğrulanmış parçaları kopyalar. Tarayıcının farklı bir biçimde sakladığı veya diske yazmadığı veriler kurtarılamayabilir. İlk dosyayı yeniden adlandırmayın. İçe aktarma için de yeni dosyanın tamamına yetecek boş alan gerekir.

**Bir parçada tekrar durursa** yalnızca parça numarasını ve ilk hata satırını [#1 altında](https://github.com/furkanxd/ARVIKSO/issues/1) paylaşın. Kişisel klasör yollarını gizleyin. Windows çalıştırmayı engellerse koruma ayarlarını değiştirmeyin.

## English

If your **0.3.0.3 .wabbajack** download stops partway through, use this Windows tool. Skip it if you already have the complete file. For problems downloading individual mods, see [installation](../../../INSTALLATION.en.md).

1. Choose an empty folder on a local NTFS or exFAT drive with **16 GB free** for the package. Keep it separate from the game and modlist installation.
2. Right-click the ZIP and choose **Extract All**. Keep the four extracted files together.
3. Double-click **ARVIKSO-Indir.cmd**. It saves the package in that folder. No administrator rights or account details are needed.
4. The tool retries interrupted requests. If it stops, **keep the .arvikso.partial file** and run it again in the same folder. The counter starts at the beginning to recheck existing data. **Disk** counts saved parts, **Import** counts parts recovered from another file and **CDN** counts downloaded parts.
5. Wait for **VERIFIED**. Open Wabbajack → **Install from disk** and select the completed `.wabbajack` file. The mod archives and installation need [additional space](../../REQUIREMENTS.en.md).

**Optional recovery** · Stop the earlier download and close the app using the file. If you kept a local partial file for this version, drag it onto **ARVIKSO-Indir.cmd**. The tool reads it without modifying it and copies only complete blocks matching the expected offsets and checksums. Some browsers keep data in memory or in a different format. Leave the original name intact and allow free space for the full output.

If the same part keeps failing, please report the part number and the first error line in [issue #1](https://github.com/furkanxd/ARVIKSO/issues/1). Remove personal paths. If Windows blocks the tool, leave your security settings enabled.

## Doğrulama / Verification

- Kaynak / Source · [Wabbajack CDN](https://build.wabbajack.org/authored_files/download/ARVIKSO-0.3.0.3-beta.wabbajack_50dbfcdf-542b-4038-90a4-dd19f1f4db3b)
- 7,154 × SHA-256 · 15,001,806,629 bytes · 13.97 GiB
- `ARVIKSO-0.3.0.3-beta.wabbajack` SHA-256
  `08010ad88ac381b6504afdbe56c7e30c8fae93251832c064c237240cfb77f913`

[ArviksoDownload.cs](ArviksoDownload.cs) · [ARVIKSO-Indir.cmd](ARVIKSO-Indir.cmd) · [parts.sha256](parts.sha256)

`parts.sha256` contains one 32-byte SHA-256 digest per official CDN part in index order. Only a complete file with the expected final SHA-256 receives the .wabbajack extension.
