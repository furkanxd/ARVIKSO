# ARVIKSO performans göstergesi

[Türkçe](README.md) · [English](README.en.md)

[ARVIKSO OSD 1.1.0 ZIP dosyasını indir](https://raw.githubusercontent.com/furkanxd/ARVIKSO/main/docs/afterburner/ARVIKSO-OSD-1.1.0.zip)

Bu ekran üstü gösterge (OSD), ARVIKSO oyun kayıtlarındaki **üst orta konumu ve tek satırlık dizilimi** kullanır. MSI Afterburner ölçümleri sağlar, RTSS satırı oyun içinde çizer. Paket, iki ARVIKSO başlangıç profilinde de kullanılabilen taşınabilir **.ovl** dosyaları içerir.

`ARVIKSO 148 FPS | KARE 6.7 ms | GPU 67 °C 98 % 322.2 W 2827 MHz | VRAM 13887 MB | CPU 59 °C 30 % | RAM 20636 MB`

![1080p ve 3440×1440 çözünürlüklerde tek satırlık üst orta düzen](layout-preview.png)

## 1. Düzeni seçin

Oyunun son görüntüyü verdiği çözünürlüğün **yüksekliğini** kullanın. Örneğin 2560×1440, 3440×1440 ve 5120×1440 için 1440p düzenini seçin. DLSS veya FSR açıkken oyun çıkış çözünürlüğüne bakın.

| Oyun çıkış yüksekliği | Örnek çözünürlükler | Dosya ön eki |
| --- | --- | --- |
| 600 piksele kadar | 640×480, 800×600 | `ARVIKSO-480p` |
| 601–800 | 1024×768, 1280×720, 1366×768, 1280×800 | `ARVIKSO-720p` |
| 801–1000 | 1600×900 | `ARVIKSO-900p` |
| 1001–1240 | 1920×1080, 1920×1200, 2560×1080 | `ARVIKSO-1080p` |
| 1241–1680 | 2560×1440, 2560×1600, 3440×1440, 3840×1600, 5120×1440 | `ARVIKSO-1440p` |
| 1681–2000 | 3200×1800 | `ARVIKSO-1800p` |
| 2001–2460 | 3840×2160, 4096×2160, 5120×2160 | `ARVIKSO-2160p` |
| 2461–3600 | 5120×2880, 6016×3384 | `ARVIKSO-2880p` |
| 3601 ve üzeri | 7680×4320 | `ARVIKSO-4320p` |

MSI Afterburner’da **Info** düğmesine basın ve oyunu kullanan kartın **GPU1** veya **GPU2** numarasını kontrol edin. Tek ekran kartlı sistemde genellikle GPU1 seçilir. Dahili grafik bulunan sistemlerde harici kart GPU2 olabilir. Örneğin 3440×1440 ve GPU2 için `ARVIKSO-1440p-GPU2.ovl` dosyasını kullanın. Farklı numaralı bağdaştırıcılar için OverlayEditor’ın **Data sources** menüsünde GPU kaynaklarını eşleştirebilirsiniz. [MSI’ın GPU numarası ve izleme rehberi](https://www.msi.com/index.php/blog/msi-afterburner-on-screen-display)

## 2. Afterburner ve RTSS’yi hazırlayın

1. MSI Afterburner’ı resmî MSI sayfasından indirin. Kurulum bileşenleri arasında **RivaTuner Statistics Server** seçili olsun. Kurulumdan sonra iki uygulamayı da açın. [MSI Afterburner indirme sayfası](https://www.msi.com/Landing/afterburner/graphics-cards)
2. Afterburner’da **Settings → Monitoring** sekmesine girin. **Active hardware monitoring graphs** listesinde Framerate, Frametime, CPU kullanımı, CPU sıcaklığı, RAM kullanımı ve doğru GPU’ya ait kullanım, sıcaklık, bellek kullanımı, çekirdek frekansı ve güç satırlarını etkinleştirin. Kartın sağladığı sensörler bu listede görünür.
3. Göstergeyi OverlayEditor çizecekse aynı sensörlerin **Show in On-Screen Display** kutularını boş bırakın. Böylece önceki Afterburner metin göstergesi aynı yerde ikinci kez görünmez. **Apply → OK** ile çıkın.

## 3. RTSS düzenini yükleyin

1. ZIP’i çıkarın. `layouts` içinden seçtiğiniz tek **.ovl** dosyasını RTSS kurulumundaki `Plugins\Client\Overlays` klasörüne kopyalayın. Tipik konum `C:\Program Files (x86)\RivaTuner Statistics Server\Plugins\Client\Overlays`. Windows bu klasöre kopyalama izni isterse kendi RTSS kurulumunuz için onaylayın.
2. Sistem tepsisindeki **RivaTuner Statistics Server** simgesini açın. **Setup → Plugins** altında **OverlayEditor.dll** yanındaki kutuyu işaretleyin ve eklentinin adına çift tıklayın.
3. OverlayEditor’da **Layouts → Load** menüsünden kopyaladığınız dosyayı açın. 1.0.0 kullanıyorsanız aynı adlı dosyanın üzerine yazıp dosyayı tekrar yükleyin. Düzen **Consolas** yazı tipini ve çözünürlüğe uygun ölçeği kendi içinde uygular. RTSS’de **Raster 3D** seçin ve **On-Screen Display fill** seçeneğini kapalı tutun. Yazı gölgesi için **On-Screen Display shadow** açık olabilir. [RTSS düzen yükleme adımları](https://github.com/SpheralComa441/RTSS-Overlay/blob/main/docs/INSTALLATION.md)
4. RTSS’nin ana penceresinde **Add** ile ARVIKSO kurulumundaki `Stock Game\SkyrimSE.exe` dosyasını seçin. **Application detection level** ayarını **Low** yapın ve **On-Screen Display support** seçeneğini açın. Düzen üst kenarda kendi kendine yatay ortalanır. MO2 arayüzü için profil varsa algılama düzeyi **None** kalabilir.
5. RTSS ve Afterburner’ı arka planda açık tutun. ARVIKSO’yu her zamanki gibi MO2’den SKSE ile başlatın. İlk kontrolü bir kayıt açtıktan veya yeni oyuna girdikten sonra yapın. Böylece FPS, kare süresi ve oyun yükü altında sensörler güncellenir.

## 4. Oyunda açma, konumlandırma ve okuma

- **Aç/kapat.** RTSS **Setup → Plugins → HotkeyHandler.dll** kutusunu işaretleyin ve eklentiyi açın. **Toggle On-Screen Display** için Skyrim’de kullanılmayan bir tuş seçin. Oyun kapalıyken RTSS ana penceresinden OSD desteğini kapatarak da göstergeden çıkabilirsiniz.
- **Boyut ve konum.** Çözünürlük değiştirdiğinizde en yakın düzeni yeniden yükleyin. Dar veya portre oyun pencerelerinde bir küçük düzen seçin. İnce ayar için OverlayEditor’da **Layouts → Edit** bölümündeki **Lock user settings** seçimini kaldırıp RTSS’nin yakınlaştırma ve yazı tipi ayarlarını kullanabilirsiniz. Düzen kendi üst orta konumunu korur.
- **Değerler.** FPS ve **KARE** anlık kare hızını ve kare süresini gösterir. Kare süresinde sıçrama takılmayı yorumlamaya yardımcı olur. **VRAM** ayrılmış ekran belleği kullanımını, **RAM** sistem belleği kullanımını MB olarak gösterir. **GPU** grubu sıcaklığı, kullanım yüzdesini, gücü ve çekirdek frekansını sırasıyla gösterir. Güç değeri kart sensörü sağlıyorsa watt cinsindendir. Ayar karşılaştırmasında aynı sahne, çözünürlük ve kare üretimi ayarını kullanın.

## 5. Sorun giderme ve kaldırma

| Gördüğünüz durum | Kontrol |
| --- | --- |
| Oyun içinde gösterge yok | RTSS’de doğru `SkyrimSE.exe` profilini, OSD desteğini, algılamanın **Low** olduğunu ve OverlayEditor kutusunu kontrol edin. Oyunu yeniden başlatın. |
| FPS var, donanım ölçümleri boş | Afterburner’ın arka planda açık olduğunu ve sensörlerin **Monitoring** listesinde etkin olduğunu doğrulayın. OverlayEditor’da **Data sources** listesini de kontrol edin. |
| GPU sıcaklığı veya kullanım değeri yanlış karta ait | Afterburner **Info** bölümünden kart numarasını kontrol edip seçtiğiniz çözünürlüğün diğer GPU dosyasını yükleyin. |
| Yalnızca bir ölçüm boş | O sensörün Afterburner’da veri ürettiğini kontrol edin. Güç veya sıcaklık sunulmuyorsa ilgili satırı OverlayEditor’dan gizleyebilirsiniz. |
| İki gösterge üst üste | Afterburner **Monitoring** sekmesinden ilgili ölçümlerin **Show in On-Screen Display** kutusunu kaldırın. Sensörleri etkin bırakın. |
| MO2 penceresinde görünüm sorunu | RTSS’de `ModOrganizer.exe` profili için algılamayı **None** seçin. Skyrim profilinde OSD’yi açık tutabilirsiniz. |

Kaldırmak için önceki düzeni yükleyin veya **OverlayEditor.dll** kutusunu kapatın. İsterseniz kopyaladığınız ARVIKSO **.ovl** dosyasını RTSS’nin Overlays klasöründen kaldırın. Paket oyun kaydı veya mod kurulumu gerektirmez.

Ölçüm sırası ve görünüm ARVIKSO’nun 3440×1440 oyun kaydıyla karşılaştırıldı. Dosya biçimi, sensör eşlemesi ve 22 örnek çözünürlükte yazı genişliği denetlendi. Paketle yapılan oyun içi doğrulama bekliyor.
