# Sistem gereksinimleri, indirme ve disk alanı

[Ana sayfa](../README.md) · [Kurulum](../INSTALLATION.md) · [English](REQUIREMENTS.en.md)

## Tahmini donanım hedefleri

**Bu tablo ölçülmüş minimum gereksinim veya FPS garantisi değildir.** ARVIKSO için farklı donanımları kapsayan performans testi ve ayrı temiz kurulum testi henüz tamamlanmadı. VRAM kapasitesi tek başına ekran kartının hızını belirlemez.

| Bileşen | Düşük / 1920×1080 | Orta / 2560×1440 | Yüksek / 3440×1440 |
| --- | --- | --- | --- |
| İşlemci hedefi | Güçlü tek çekirdek performanslı güncel masaüstü işlemci; en az 6 çekirdek / 12 izlek | Tercihen 8 çekirdek / 16 izlek ve güçlü tek çekirdek performansı | Tercihen 8 çekirdek / 16 izlek; yalnız çekirdek sayısını artırmak oyun motorunun sınırlarını kaldırmaz |
| RAM hedefi | 32 GB | Tercihen 48 GB | Tercihen 48–64 GB |
| GPU için planlama | RTX 40/50 serisi sınıfı; tercihen **16 GB VRAM** | RTX 40/50 serisi sınıfı, **16 GB VRAM** | Üst sınıf RTX 40/50; **16 GB başlangıç hedefi**, 20–24 GB daha geniş kapasite payı |
| Depolama | Kurulum SSD üzerinde | SSD; NVMe tercih edilir | SSD; NVMe tercih edilir |
| İşletim sistemi | Windows 11 x64 | Windows 11 x64 | Windows 11 x64 |

Aynı serideki her ekran kartı eşit hızlı değildir. 8/12 GB kartlarda doğrulanmış ARVIKSO performans profili yoktur. Düşük ayarın 7–8 GB VRAM içinde kalacağı kanıtlanmadı. 4K, dizüstü GPU'lar, Windows 10, Linux, GOG, Game Pass ve VR için doğrulanmış profil bulunmuyor.

Windows sanal belleğini kapatmayın; boş alanı olan SSD üzerinde sistem tarafından yönetilen ayar kullanın. Sanal bellek VRAM'in yerine geçmez. Eksikse [Microsoft Visual C++ x64 çalışma zamanını](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist) kurun. Kare üretimi için Windows **Ayarlar → Sistem → Ekran → Grafikler → Varsayılan grafik ayarları → Donanım hızlandırmalı GPU zamanlaması** seçeneğini, mevcutsa kontrol edin; değişiklikten sonra yeniden başlatın. Koleksiyonun pencereli/kenarlıksız ayarını kullanın.

### Grafik özelliklerinin uyumu

Paketin seçeneği **Theos Standard 0.6.5**. DLSS/DLAA destekleyen NVIDIA donanımı gerekir. Kare üretimi ve NR ayrı özelliklerdir; bir seçeneğin açık görünmesi her GPU'da çalıştığı anlamına gelmez. Yapımcı deneysel AMD/Intel yolları belgeliyor; ancak **ARVIKSO'nun AMD/Intel uyumu bu pakette doğrulanmadı**. [Theos Standard yapımcı belgesi](https://github.com/theosw/theosrenderpipeline/blob/main/package/STANDARD-README.md).

İlk testte hazır yapılandırmayı koruyun. Üstüne başka kare üretimi katmanı eklemeyin; Community Shaders tarafında ikinci kare üretimi/Reflex yolunu veya GPU yazılımında zorlayıcı geçersiz kılmaları açmayın. ARVIKSO'da menü tuşu **Insert**; yapımcının varsayılan tuşundan farklı olabilir. Desteklenmeyen özellikte başka bir mod eklemek yerine GPU, sürücü ve özellik durumunu destek bildirimine yazın.

## Ölçülen boyutlar

28 Kasım 2026 tarihli **0.3.0.1 adayı** ve son manifest esas alınmıştır:

| Kalem | GB | GiB | Açıklama |
| --- | ---: | ---: | --- |
| `.wabbajack` paketi | 18,52 | 17,25 | Kesin boyut: 18.524.057.061 bayt |
| İnternetten alınan mod arşivleri | 274,46 | 255,61 | 3.816 seçilmiş arşiv; mevcut Steam kaynakları hariç |
| Paket + mod arşivleri | **292,98** | **272,86** | Boş mod arşivi önbelleğinde beklenen veri; Steam indirmesi, yeniden denemeler ve sonraki değişiklikler hariç |
| Mevcut Steam kaynak dosyaları | 20,76 | 19,34 | Yerelden okunan 178 kaynak; ek Wabbajack mod indirmesi değil |
| Kurulu koleksiyon | **yaklaşık 450,31** | **yaklaşık 419,38** | Manifest hedefleri + yeniden oluşturulan 17 BSA'nın hedef boyutları; temiz kurulumda ölçülene kadar tahmin |
| Wabbajack metadata “installed” toplamı | 460,62 | 428,99 | Geçici BSA üyelerini de sayan işlem toplamı; son klasörün ölçülmüş boyutu değil |

GB ondalık, GiB ikili birimdir; Windows ikili kapasiteyi GB etiketiyle gösterebilir. `.wabbajack` dosyası bütün modların kopyası değildir: kurulum tarifleri, fark yamaları ve gereken ek dosyaları taşır. Bu yüzden kurulu koleksiyondan küçüktür. Derleyicinin özel yama önbelleği kullanıcının indireceği ayrı bir paket değildir.

Kurulu boyut tahmini ayrı Steam kaynak oyununu, indirilen arşivleri, `.wabbajack` dosyasını, Windows/sanal bellek büyümesini, kayıtları ve güncellemeleri içermez. Yeniden oluşturulan BSA boyutları eşleşen aday hedeflerden alınmıştır; dosya sistemi ayırması ve kurulum davranışı sonucu değiştirebilir. Kurulum sırasındaki en yüksek alan kullanımı henüz ölçülmedi.

| Disk düzeni | Boş alan planı |
| --- | --- |
| Tek SSD | Koleksiyon işlemleri için **900 GiB boş**; Windows ve sonraki büyüme için ayrıca alan bırakın |
| SSD + arşiv diski | Kurulum SSD'sinde **550 GiB**, arşiv diskinde **350 GiB boş**; paketi arşivlerin yanında tutun |

Bunlar çalışma payı içeren planlama değerleridir, kesin minimum değildir. 1 TB etiketli bir disk biçimlendirme payı öncesinde yaklaşık 931 GiB sunar; Windows ve diğer uygulamalar da varsa sıkışabilir. Arşivler HDD'de tutulabilir; doğrulama/açma yavaşlar ama `mods` ve `Stock Game` SSD'deyse oyun dosyaları SSD'den çalışır.

## Doğrulama durumu

Paket üretimi, arşiv bütünlüğü, son kopyanın SHA-256 kontrolü ve manifest analizi tamamlandı. Ayrı temiz kurulum, ilk oyun kabul testi, tüm dil/kalite kombinasyonları ve farklı GPU testleri **bekliyor**. [Yayın durumu ve dosya özeti](RELEASE-STATUS.md).
