# Nexus dışı indirme kaynakları

> **0.3.0.1** · [Beta 2 için 73 kaynak / The 73 sources selected for Beta 2](SELECTED-SOURCES.md)

[Ana sayfa](../README.md) · [Temiz kurulum](../INSTALLATION.md) · [Önceden indirme adımları](MANUAL-DOWNLOADS.md)

**Son kontrol: 28 Kasım 2026.** Bu liste 0.3.0.1 derleme adayının arşiv havuzundaki **75 Nexus dışı kaynağı** gösterir. Son paketin arşiv seçimi henüz tamamlanmadığı için listedeki her dosyanın kuruluma gerekeceği söylenemez. Hepsini elle indirmeniz zorunlu değildir; yayımlanan paketin istediği sürüm ve içerik esas alınır.

| Kaynak grubu | Adet | Kaynak onayı / erişim kontrolü |
| --- | ---: | --- |
| Google Drive | 3 | Üç kimlik de izin listesinde. İki arşiv erişilebilir; BDOR Hair son kontrolde kota uyarısı verdi. |
| Patreon | 48 | Bağlantılar izin listesiyle uyumlu; arşiv yanıtı alındı. |
| GitHub | 21 | Bağlantılar izin listesiyle uyumlu; arşiv yanıtı alındı. |
| Wabbajack CDN | 3 | Kaynak türü destekleniyor; dosya tanımı, toplam boyut ve ilk/son parça kontrol edildi. |

**Sonuç:** Kaynak izni eksik Hedge Mage 3BA ve XOXXOO3, bu ayrı adayın havuzunda yok. Kalan 75 dış kaynağın izin kaydı var. İki çıkarılan modun bağlantıları [kurulum sonrası eklentiler sayfasında](POST-INSTALL-ADDONS.md).

28 Kasım kontrolünde **71 doğrudan arşiv yanıtı**, **3 CDN dosya tanımı ve ilk/son parça yanıtı** doğrulandı; kalan **1 Google Drive kaynağı (BDOR Hair) kota aşımı** bildirdi. Kaynakların izin kayıtları ile geçici indirme erişimi ayrı konulardır. Bütün uzak dosyalar baştan sona yeniden indirilip hash karşılaştırması yapılmadı; CDN'nin bütün parçaları indirilmedi.

**4.027 Nexus arşiv kaydı, 4.022 tekil mod/dosya kimliğine karşılık geliyor.** Tamamı için 27 Kasım tarihli başarılı doğrulama önbellek kaydı bulundu; bu, bugün tüm dosyaların yeniden ağ üzerinden doğrulandığı anlamına gelmez. Son derleme doğrulaması ve temiz kurulum testi ayrıca gereklidir. Erişim ve kotalar zamanla değişebilir.

## Önceden indirmek isteyenler

1. [Manuel indirme sayfasındaki](MANUAL-DOWNLOADS.md) paket ve sürüm açıklamasını okuyun; gerekli elle indirilecek arşivleri hazırlayın.
2. Diğer kaynakları, otomatik indirmede sorun yaşarsanız veya önceden hazırlamak isterseniz aşağıdaki bağlantılardan edinebilirsiniz. Dosya sürümünü değiştirmeyin.
3. Arşivleri **açmadan ve yeniden sıkıştırmadan**, Wabbajack'te kullanacağınız `Download Location` klasörünün içine koyun; örneğin `E:\ARVIKSO-Downloads`.
4. Aynı klasörü seçerek kurulumu başlatın. Wabbajack doğru içerikteki mevcut arşivleri kullanır; ek dosyaların bulunması onları kendiliğinden kuruluma eklemez.

Google Drive'ın kota uyarısı çıkarsa daha sonra yeniden deneyin. Başka sürümü yeniden adlandırmak, eksik dosyayı tamamlamaz. CDN bağlantılarından görünen HTML sayfasını `.zip` adıyla kaydetmeyin; Wabbajack bu kaynakları parçalı protokolüyle indirir.

## Google Drive

Bu adayda kalan üç kaynağın kimliği izin listesinde. Çıkarılan iki eklenti ana Wabbajack kurulumuna dahil değildir. Ayrıntılı boyut ve SHA-256 değerleri [manuel indirme sayfasındadır](MANUAL-DOWNLOADS.md).

| Arşiv / kaynak sürümü | Boyut (MiB) | Bağlantı | Kaynak durumu |
| --- | ---: | --- | --- |
| `[Dint999] BDOR Hairs SSE 0.23.7z` | 383.58 | [İndir](https://drive.google.com/file/d/1B1p7p13mZWTrHCE6dsel4jRGtOsHuu7k/view) | İzinli; 28 Kasım kontrolünde indirme kotası |
| `[Dint999] FacePartMod (SSE)  v0.6b.7z` | 25.76 | [İndir](https://drive.google.com/file/d/1RQl8ki73fgLnzBZn6EWjneuW4Dk8TUO_/view) | İzin listesiyle uyumlu |
| `HDT-SMP Nord Steelheart Armor Patch for CBBE 3BA.rar` | 14.85 | [İndir](https://drive.google.com/file/d/1ADieQvqDlyL8wi4zq-Su_mV-dSBrLc7Y/view) | İzin listesiyle uyumlu |

**BDOR Hair sürüm ayrımı:** Doğru kaynak **0.23** arşividir. Derleme havuzundaki eski etiket `0.22` görünse de dosyanın içeriği ve indirme kaynağı 0.23'tür. Kurulum tarifindeki yamalar hedef içeriği oluşturur. Eski 0.22 arşivini indirip adını değiştirmeyin; [SHA-256 değerini](MANUAL-DOWNLOADS.md) karşılaştırın.

**Nord Steelheart 3BA:** Kaynak havuzunda bulunuyor; son paketin bu varyantı isteyeceği henüz kesinleşmedi. Wabbajack farklı bir Nord Steelheart arşivi isterse buradaki 3BA yamasını onun yerine kullanmayın.

## Patreon

Bu 48 dosyanın bağlantıları kontrol anında arşiv yanıtı verdi ve kaynak izin listesiyle uyumluydu. Otomatik indirme başarısız olursa dosyanın kendi bağlantısını kullanın. Sitenin hesap ve indirme koşulları geçerlidir.

| Arşiv / kaynak sürümü | Boyut (MiB) | Bağlantı | Kaynak durumu |
| --- | ---: | --- | --- |
| `_Fuse00_ArmorAemond_V1.1.rar` | 24.66 | [İndir](https://www.patreon.com/file?h=78472619&m=189513975) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorAkasha_CBBE.rar` | 33.85 | [İndir](https://www.patreon.com/file?h=122295901&m=422046302) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorArianna_CBBE.rar` | 32.76 | [İndir](https://www.patreon.com/file?h=137667994&m=524210439) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorArtificer_Vanilla male 1.1.rar` | 45.37 | [İndir](https://www.patreon.com/file?h=150796683&m=615060336) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorCamarilla_CBBE.rar` | 41.99 | [İndir](https://www.patreon.com/file?h=144649737&m=572422884) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorCamarilla_Vanilla male.rar` | 41.55 | [İndir](https://www.patreon.com/file?h=144649737&m=572422940) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorDaemon.rar` | 54.86 | [İndir](https://www.patreon.com/file?h=109829703&m=339148708) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorFreija_CBBE_1.1.rar` | 23.30 | [İndir](https://www.patreon.com/file?h=93095428&m=248004338) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorFreija_VanillaMale_1.1.rar` | 23.14 | [İndir](https://www.patreon.com/file?h=93095428&m=248004425) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorHelga_CBBE.rar` | 25.60 | [İndir](https://www.patreon.com/file?h=102750536&m=299316269) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorHighlander_VanillaMale.rar` | 69.34 | [İndir](https://www.patreon.com/file?h=79874952&m=192617437) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorKatari_CBBE_1.1.rar` | 37.57 | [İndir](https://www.patreon.com/file?h=132364303&m=490035123) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorKitsuneHunter_CBBE.rar` | 37.91 | [İndir](https://www.patreon.com/file?h=90572432&m=234992512) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorKitsuneHunter_VanillaMale.rar` | 37.02 | [İndir](https://www.patreon.com/file?h=90572432&m=234992594) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorLegionary_CBBE.rar` | 61.86 | [İndir](https://www.patreon.com/file?h=162898121&m=692878001) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorLegionary_VanillaMale.rar` | 61.12 | [İndir](https://www.patreon.com/file?h=162898121&m=692878207) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorLeon.rar` | 55.02 | [İndir](https://www.patreon.com/file?h=82636472&m=201999490) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorMelonyCBBE.rar` | 39.19 | [İndir](https://www.patreon.com/file?h=67711235&m=156675442) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorOrdinator.rar` | 43.64 | [İndir](https://www.patreon.com/file?h=135571482&m=509715964) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorPerseus.rar` | 44.76 | [İndir](https://www.patreon.com/file?h=87719149&m=222741574) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorPhantom_CBBE_V1.1.rar` | 51.44 | [İndir](https://www.patreon.com/file?h=72580026&m=183930213) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorPhantom_VanillaMale.rar` | 51.38 | [İndir](https://www.patreon.com/file?h=72580026&m=170011412) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorRedWarrior_VanillaMale.rar` | 27.41 | [İndir](https://www.patreon.com/file?h=85266060&m=212357278) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorSasrir.rar` | 50.53 | [İndir](https://www.patreon.com/file?h=119777385&m=404636074) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorShadow 1.1.rar` | 34.89 | [İndir](https://www.patreon.com/file?h=96406751&m=265878755) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorSonaAltXML.rar` | 0.00 | [İndir](https://www.patreon.com/file?h=68902488&m=160093279) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorSonaCBBE_V1.1.rar` | 43.16 | [İndir](https://www.patreon.com/file?h=68902488&m=183929931) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorSonaVanillaMale_V1.2.rar` | 42.05 | [İndir](https://www.patreon.com/file?h=68902488&m=189514266) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorSpriggan_CBBE.rar` | 56.59 | [İndir](https://www.patreon.com/file?h=115658146&m=376483627) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorSpriggan_Vanilla Male.rar` | 55.72 | [İndir](https://www.patreon.com/file?h=115658146&m=376483634) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorVendalianFemaleCBBE.rar` | 34.06 | [İndir](https://www.patreon.com/file?h=66415343&m=152919729) | İzin listesiyle uyumlu |
| `_Fuse00_ArmorVendalianMaleVanilla.rar` | 33.09 | [İndir](https://www.patreon.com/file?h=66415343&m=152919756) | İzin listesiyle uyumlu |
| `_Fuse00_GeraltHair.rar` | 4.23 | [İndir](https://www.patreon.com/file?h=62382047&m=140991927) | İzin listesiyle uyumlu |
| `_Fuse00_HairHilda.rar` | 13.85 | [İndir](https://www.patreon.com/file?h=86395571&m=217122685) | İzin listesiyle uyumlu |
| `_Fuse00_HairKing_noshell.rar` | 16.94 | [İndir](https://www.patreon.com/file?h=89043767&m=228461120) | İzin listesiyle uyumlu |
| `_Fuse00_HairLeon.rar` | 5.46 | [İndir](https://www.patreon.com/file?h=82636472&m=201999424) | İzin listesiyle uyumlu |
| `_Fuse00AemondHair_V1.1.rar` | 9.78 | [İndir](https://www.patreon.com/file?h=78472619&m=189513970) | İzin listesiyle uyumlu |
| `_Fuse00AldoHair.rar` | 6.17 | [İndir](https://www.patreon.com/file?h=68250938&m=158177770) | İzin listesiyle uyumlu |
| `_Fuse00AlucardHair.rar` | 6.93 | [İndir](https://www.patreon.com/file?h=98291872&m=276376664) | İzin listesiyle uyumlu |
| `_Fuse00AmberHair.rar` | 8.70 | [İndir](https://www.patreon.com/file?h=76570894&m=182241020) | İzin listesiyle uyumlu |
| `_Fuse00DreadlocksHair.rar` | 11.43 | [İndir](https://www.patreon.com/file?h=62876423&m=142438381) | İzin listesiyle uyumlu |
| `_Fuse00HairPackBraided03.rar` | 32.51 | [İndir](https://www.patreon.com/file?h=64262256&m=146463360) | İzin listesiyle uyumlu |
| `_Fuse00MarcoHair.rar` | 7.96 | [İndir](https://www.patreon.com/file?h=65302074&m=149614998) | İzin listesiyle uyumlu |
| `_Fuse00PHair.rar` | 7.30 | [İndir](https://www.patreon.com/file?h=73058791&m=171390616) | İzin listesiyle uyumlu |
| `_Fuse00RogueHair.rar` | 7.74 | [İndir](https://www.patreon.com/file?h=67007517&m=154676020) | İzin listesiyle uyumlu |
| `_Fuse00SirenHair.rar` | 9.59 | [İndir](https://www.patreon.com/file?h=75589695&m=179197561) | İzin listesiyle uyumlu |
| `_Fuse00TaurielHair.rar` | 15.77 | [İndir](https://www.patreon.com/file?h=62190804&m=158215584) | İzin listesiyle uyumlu |
| `_Fuse00YenHair_1.2.rar` | 5.02 | [İndir](https://www.patreon.com/file?h=71131410&m=167902550) | İzin listesiyle uyumlu |

## GitHub

Bu 21 bağlantı belirli sürümlerin dosyalarına gider. Yeni sürüm aynı dosyanın yerine kullanılamaz.

| Arşiv / kaynak sürümü | Boyut (MiB) | Bağlantı | Kaynak durumu |
| --- | ---: | --- | --- |
| `Effects11-2026-09-24T12-32Z.zip` | 0.01 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Effects11-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Exponential.Height.Fog-2026-09-24T12-32Z.zip` | 0.01 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Exponential.Height.Fog-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Grass.Optimizations-2026-09-24T12-32Z.zip` | 0.01 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Grass.Optimizations-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Hair.Specular-2026-09-24T12-32Z.zip` | 0.16 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Hair.Specular-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `HDR.Display-2026-09-24T12-32Z.zip` | 0.00 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/HDR.Display-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Linear.Lighting-2026-09-24T12-32Z.zip` | 0.00 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Linear.Lighting-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `MainMenuVideo-1.4.0-GitHub.7z` | 1.26 | [İndir](https://github.com/powerof3/MainMenuVideo/releases/download/v1.4.0/Main.Menu.Video.FOMOD.Installer.7z) | İzin listesiyle uyumlu |
| `MaxsuBlockOverhaul-v0.22.7z` | 0.64 | [İndir](https://github.com/max-su-2019/MaxuBlockOverhaul/releases/download/v0.22/MaxsuBlockOverhaul-v0.22.7z) | İzin listesiyle uyumlu |
| `Mod.Organizer-2.5.2.7z` | 142.73 | [İndir](https://github.com/ModOrganizer2/modorganizer/releases/download/v2.5.2/Mod.Organizer-2.5.2.7z) | İzin listesiyle uyumlu |
| `Modern.Stagger.Lock-v1.07a.-.AE.-.VR.7z` | 6.39 | [İndir](https://github.com/SkyHorizon3/ModernStaggerLock/releases/download/v1.07a/Modern.Stagger.Lock-v1.07a.-.AE.-.VR.7z) | İzin listesiyle uyumlu |
| `OpenShaders-2.18.0-CommunityShaders_AIO-2026-10-08T19-23Z.7z` | 112.03 | [İndir](https://github.com/alandtse/open-shaders/releases/download/v2.18.0/CommunityShaders_AIO-2026-10-08T19-23Z.7z) | İzin listesiyle uyumlu |
| `PGPatcher-2.4.0.zip` | 94.30 | [İndir](https://github.com/hakasapl/PGPatcher/releases/download/2.4.0/PGPatcher-2.4.0.zip) | İzin listesiyle uyumlu |
| `SCAR-v2.01.AE.7z` | 5.26 | [İndir](https://github.com/SkyHorizon3/SCAR/releases/download/v2.01/SCAR-v2.01.AE.7z) | İzin listesiyle uyumlu |
| `Screen.Space.GI-2026-09-24T12-32Z.zip` | 2.55 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Screen.Space.GI-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Skin-2026-09-24T12-32Z.zip` | 1.19 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Skin-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Skylighting-2026-09-24T12-32Z.zip` | 0.00 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Skylighting-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Terrain.Blending-2026-09-24T12-32Z.zip` | 0.00 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Terrain.Blending-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Terrain.Helper-2026-09-24T12-32Z.zip` | 0.00 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Terrain.Helper-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Terrain.Variation-2026-09-24T12-32Z.zip` | 0.00 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Terrain.Variation-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Upscaling-2026-09-24T12-32Z.zip` | 55.30 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Upscaling-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |
| `Wetness.Effects-2026-09-24T12-32Z.zip` | 0.01 | [İndir](https://github.com/community-shaders/skyrim-community-shaders/releases/download/v1.9.1/Wetness.Effects-2026-09-24T12-32Z.zip) | İzin listesiyle uyumlu |

## Wabbajack CDN

Bu üç kaynağı Wabbajack otomatik indirir. Aşağıdaki adresler doğrudan tek arşiv yanıtı yerine indirme sayfası/protokol köküdür. Manuel ön indirme için HTML dosyası kaydetmeyin.

| Arşiv / kaynak sürümü | Boyut (MiB) | Bağlantı | Kaynak durumu |
| --- | ---: | --- | --- |
| `[Dint999] HairPack02 SSE 1.12 (base).7z` | 1675.30 | [Kaynak sayfası](https://authored-files.wabbajack.org/%5BDint999%5D%20HairPack02%20SSE%201.12%20%28base%29.7z_ac29563e-8820-461c-a889-608d08f70af6) | Desteklenen CDN |
| `High_Poly_Head_v1.4_(SE).zip` | 179.51 | [Kaynak sayfası](https://authored-files.wabbajack.org/High_Poly_Head_v1.4_%28SE%29.zip_8ff93290-e8b8-45ed-979b-6c5f41f31a6b) | Desteklenen CDN |
| `xLODGen.129.7z` | 16.02 | [Kaynak sayfası](https://authored-files.wabbajack.org/xLODGen.129.7z_cadddfcf-3505-4ff7-a188-d38c1d6cac74) | Desteklenen CDN |

Modların hakları kendi yapımcılarına aittir. Bu rehber mod arşivlerini yeniden barındırmaz; kaynak bağlantılarını ve doğrulama bilgisini sunar.
