# Kurulum sonrası isteğe bağlı eklentiler

> **Beta 2 (0.3.0.2):** Aşağıdaki iki isteğe bağlı arşiv Beta 2 kurulum tarifinde de yer almıyor. [Beta 2 ana kurulumu](../INSTALLATION.md) · [Gerekli elle indirmeler](MANUAL-DOWNLOADS.md)

[English](POST-INSTALL-ADDONS.en.md) · [Ana sayfa](../README.md) · [Temiz kurulum](../INSTALLATION.md) · [Kurulum öncesi indirmeler](MANUAL-DOWNLOADS.md)

**0.3.0.1 derleme adayı**, aşağıdaki iki eklenti olmadan hazırlandı. Ana kurulum bunları istemez. Dosyaları önceden indirebilirsiniz; ancak Downloads'a koymak bu iki modu otomatik kurmaz. Önce Wabbajack'in ana kurulumu başarıyla bitmelidir.

Bu sayfa kaynak ve hazırlık bilgisidir. Son paket ile bu ek kurulumların oyun içi doğrulaması henüz yayımlanmadı; temel kurulumu önce eklentisiz kontrol edin. Mod arşivleri bu GitHub deposuna yeniden yüklenmez.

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

XOXXOO3 dosyasının özgün yapımcı yayın sayfası bu rehber için bağımsız olarak doğrulanamadı. Verilen bağlantı daha önce incelenmiş açık kaynaktır; ARVIKSO adına yazarlık veya yeniden dağıtım izni iddiası taşımaz.

## Hedge Mage ek kurulum sırası

**Küçük 3BA arşivi tek başına tam SMP zırh kurulumu değildir.** İncelenen arşiv BodySlide proje/şekil dosyalarını içerir. Yapımcının ana HDT-SMP paketi ve onun gereksinimleri de gerekir; yalnız bu yamayı kurup çalışan fizik beklemeyin.

1. Ana Wabbajack kurulumunu ve eklentisiz ilk kontrolü tamamlayın. İsterseniz MO2 profilini kopyalayıp eklentiyi ayrı profilde deneyin.
2. Yapımcının aynı sürüme ait ana SMP paketini ve 3BA yamasını koleksiyon MO2'sinde **ayrı modlar** olarak yükleyin. Mevcut koleksiyon klasörlerine dosya kopyalamayın.
3. ARVIKSO temelinde `Hedge Mage Armor - No Camp.esp` bulunur. Aynı **No Camp** varyantını koruyun; buna bağlı entegrasyon eklentisini silmeyin veya başka adlı ESP ile değiştirmeyin.
4. Ana SMP paketi temel Hedge Mage dosyalarından sonra, 3BA yaması ana SMP paketinden sonra öncelik almalıdır. Eksik master uyarısı varsa oyunu başlatmadan uyumu kontrol edin.
5. BodySlide'ı koleksiyon MO2'sinden açın. Yalnız ilgili **Hedge Mage kıyafet projelerini**, kullandığınız gövde presetiyle oluşturun. Çıktıyı ayrı modda tutup ilgili zırh dosyalarından sonra öncelik verin. Bütün koleksiyona veya varsayılan gövdeye toplu Build uygulamayın.
6. Zırhın giyilmiş görünüşünü ve hareket sırasında fiziğini oyunda sınayın. Wabbajack güncellemelerinden önce özel eklenti/çıktı klasörlerinizi ayrıca yedekleyin; otomatik korunacaklarını varsaymayın.

0.3.0.1 adayı, çıkarılan SMP paketinin XML dosyasını arayan eski Hedge Mage BodySlide çıktılarını da içermez; temel Hedge Mage kaynağı korunur.

## XOXXOO3 ek kurulum sırası

1. Ana kurulumdan sonra arşivi koleksiyon MO2'sinden ayrı mod olarak yükleyin.
2. Modu ve sağ paneldeki `XOXXOO3.esp` eklentisini etkinleştirin. Kurulum kökünde ESP ve `Textures` klasörünün bulunduğunu, eksik master uyarısı olmadığını kontrol edin.
3. Bu makyaj seçeneklerini kullanacaksanız karakter oluştururken veya yüz presetini yüklerken eklentinin etkin olduğundan emin olun. Paketin temel profilinde bu eklenti yoktur.

## Kaynak başvurusu

İki kaynak için [talep #1032](https://github.com/wabbajack-tools/opt-out-lists/issues/1032) ve [PR #1033](https://github.com/wabbajack-tools/opt-out-lists/pull/1033) bulunur. İleride kabul edilmeleri **0.3.0.1 paketinin içine bu modları geriye dönük eklemez**. Bir sonraki yayının notlarını esas alın.
