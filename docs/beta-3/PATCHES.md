# ARVIKSO · Final Beta 3 (0.3.0.3) · Yamalar / Patches

[Türkçe](#tr) · [English](#en) · [Discord • #yamalar](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210367196831775) · [Nexus • Files](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files) · [SHA-256](#sha-256)

## TR

**Yalnızca ihtiyacınız olan satırı seçin.** Bu dosyalar mevcut 0.3.0.3 kurulumu içindir. Wabbajack paketinin sürümü değişmedi. Eski betaların yamalarını taşımayın. Discord bağlantılarını açmak için önce [ARVIKSO sunucusuna katılın](https://discord.gg/FXe6UX48ss).

| Ne yapmak istiyorum? | Gereken | Nereden? |
|---|---|---|
| 2560×1600 veya 32:9 kullanmak | [01](#01-ekran) | [Ekran v1.2](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210476353458186) |
| ANR ile kare üretimini denemek | Önce [01](#01-ekran), sonra [02](#02-anr) | [Başlatıcı](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210476353458186) + [R4 modu](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210581575962716) |
| Akçay yolundaki boşluğu düzeltmek | [03](#03-akçay), yalnız Community Shaders | [Whiterun Road Fix](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-860873) |
| Yüksek kaliteyi açmak | [04](#04-lod), iki profil için tek kurulum | [High LOD](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-860778) |
| ENB kullanmak | [05](#05-enb), iki DLL | [ENBSeries 0.505](https://enbdev.com/mod_tesskyrimse_v0505.htm) |
| İki Rare Curios dosyasını onarmak | [06](#06-rare-curios), Steam doğrulaması | [Adım adım](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210963979182222) |
| Yükleme ekranındaki siyah şeritler için RC1’i denemek | [07](#07-yükleme-görselleri), deneysel | [Load Screen Compendium RC1](https://discord.com/channels/1571837767162400768/1584209954712199230/1584231908210909433) |

**Başlamadan önce** Skyrim, başlatıcı ve Mod Organizer 2’yi (MO2) kapatın. Koleksiyonun MO2 kısayoluna sağ tıklayın ve **Dosya konumunu aç** seçeneğini kullanın. Aşağıda geçen ana klasör, içinde `ModOrganizer.exe` bulunan klasördür. Değiştireceğiniz dosyaları kurulumun dışına yedekleyin. 01, 03 ve 04 için aşağıdaki adımlarda belirtilen `plugins` veya `mods` klasörünü ana klasöre sürükleyin. İç içe `mods/mods` veya `plugins/plugins` oluşmamalı. **02 ve 07 için MO2’yi açın ve ZIP’i çıkartmadan Arşivden mod kur seçeneğini kullanın.**

### 01 Ekran

1. [Ekran v1.2 mesajındaki](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210476353458186) `ARVIKSO-B3-Ekran-v1.2-ANR-R4.zip` dosyasını boş bir klasöre çıkartın. 2560×1600, 3840×1080 ve 5120×1440 aynı pakette. ANR kullanacaklar da bu adımı bir kez uygular. v1.0, v1.1 ve eski ANR başlatıcı dosyalarını üzerine kurmayın.
2. Ana klasördeki `plugins/arvikso_options` klasörünü bütünüyle yedekleyin. Bulamıyorsanız veya özel bir başlatıcı kullanıyorsanız işlemi durdurup [destek alın](https://discord.com/channels/1571837767162400768/1575438296643805254).
3. ZIP’ten yalnız `plugins` klasörünü ana klasöre kopyalayın. Klasörleri birleştirin, eşleşen dosyaları değiştirin. `Kaynak` ve rehber kurulumun dışında kalır. `plugins/arvikso_options/display_modes.py` dosyasını kontrol edin.
4. MO2’de profilinizi seçin. **ARVIKSO → Görüntü → Çözünürlük** bölümünde Windows’un gösterdiği piksel değerini uygulayın. Sadece ANR için güncellediyseniz mevcut çözünürlüğü koruyun.
5. 32:9’da haritayı en uzak konumda, sohbet geçmişini ve fotoğraf menüsünü kontrol edin. Saat, mini harita, ihtiyaç simgeleri ve tek sıra iksirler için yeni konumlar oyun içi doğrulama bekliyor.

**Geri alma** Önce 02’yi kapatın ve eski bir desteklenen çözünürlük seçin. Oyun ve MO2 kapalıyken güncel `arvikso_options` klasörünü dışarı taşıyın ve ilk yedeği yerine koyun.

### 02 ANR

**Deneysel.** ENB ile R2 kaydında ek kareler görüldü. R4’ün ENB ve Community Shaders (CS) oyun testleri bekleniyor. CS desteği SDR RGBA8 ile sınırlı. Standart kare üretiminizden memnunsanız bu adımı atlayın.

1. Önce 01’i tamamlayın. Eski ANR denemelerini, ayrı B20 ve R3 modlarını devre dışı bırakın. Harici `RuntimePath` eklediyseniz kendi yedeğinizden geri alın. Başlatıcı korumasını açık tutun.
2. [R4 mesajındaki](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210581575962716) `ARVIKSO-ANR-B20-CS-ENB-R4-MO2.zip` dosyasını açmadan MO2 → **Arşivden mod kur** ile yeni bir mod olarak kurun. Eski modla birleştirmeyin. Sol listede **14 · Kişisel Modlar** bölümüne, Theos Standard’ın altına taşıyın. Tek ANR modunu etkinleştirin. **F5 → İncele**.
3. **ARVIKSO → Görüntü** üzerinden ENB veya CS seçin. ENB kullanıyorsanız 05’i de kontrol edin. **Theos Standard 0.7.9** açık, Universal kapalı olsun. SDR kullanın. HDR, sinirsel işleme ve diğer kare üreticilerini kapatın.
4. Oyunda yükleme bitince **Insert → Kare üretimi → ANR → 2× → Uygula**. İlk denemede varsayılan olarak kaydetmeyin. Menüyü kapatıp açık alanda 30 saniye yürüyün. Tekrar açıp etkin durum, gerçek çarpan ve çıkış FPS’ini kontrol edin. Kararlıysa 3× deneyin. Grafik sistemi değiştirirken oyunu tamamen kapatın.
5. 1× kalırsa kare üretimini kapatın veya daha önce çalışan XeFG 2× ayarına dönün. Yeniden başlatmadan [iki günlüğü](#logs) saklayın. **Geri almak için** R4’ün işaretini kaldırıp F5’e basın. Ekran güncellemesi tek başına kullanılabilir.

### 03 Akçay

Yalnız CS’de Akçay’ın doğusundaki ahşap geçitte yolda sivri bir boşluk veya koyu leke görünüyorsa uygulayın. [Önce ve sonra](https://discord.com/channels/1571837767162400768/1575435685001961532/1583924610011889755)

1. [Nexus → Optional files → Whiterun Road Fix 1.0.0](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-860873) → **Manual download**. Yalnızca bir ayar dosyası içerdiği için 0 KB görünebilir. Main Files’daki çeviri dosyasına ihtiyacınız yok.
2. ZIP içindeki `mods` klasörünü ana klasörle birleştirin. [Hedef JSON](#paths) zaten varsa önce yedekleyin.
3. Mevcut kaydınızda meşale sağınızda kalacak şekilde geçide bakın. LOD üretimi ve sıralama gerekmez. Geri almak için yalnızca eklenen JSON’u dışarı taşıyın veya yedeğinizi geri koyun.

### 04 LOD

Düşük ve Orta hazır gelir. Yalnızca **Yüksek ↓** seçeneğini açmak istiyorsanız [Nexus → Optional files → High LOD PG26-R2](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-860778) üzerinden **Manual download** seçin. İndirme 14,97 GB, açılmış dosyalar 22,27 GB. Aynı diskte arşivle birlikte 37,24 GB ve çıkarma payı ayırın.

1. ZIP içindeki `mods` klasörünü ana klasöre çıkarın. [İki hedef klasörü](#paths) kontrol edin. Klasik ve UNBOUND için tek kurulum yeterli.
2. **ARVIKSO → Görüntü → Kalite → Yüksek**. Ok duruyorsa 2.824 dosyanın eksiksiz çıkarıldığını ve klasörlerin iç içe olmadığını kontrol edin. DynDOLOD çalıştırmayın.
3. Geri almak için Orta veya Düşük seçin. Temel dosyaları da içeren kalite klasörlerini silmeyin.

### 05 ENB

CS ve Bottled Shaders kullanıyorsanız atlayın. [Resmî ENBSeries 0.505](https://enbdev.com/mod_tesskyrimse_v0505.htm) ZIP’ini açın. `WrapperVersion` içinden yalnız `d3d11.dll` ve `d3dcompiler_46e.dll` dosyalarını [Root](#paths) içine kopyalayın. **Root** yoksa `ARVIKSO-ENB.txt` yanına oluşturun. Mevcut DLL’leri önce yedekleyin. Steam klasörüne veya hazır görünümlere dokunmayın. Başlatıcıda ENB ve bir görünüm seçin. Geri dönüşte eski grafik sistemini seçip yedeklerinizi geri koyun.

### 06 Rare Curios

Wabbajack → Preflight → Game files ekranında yalnız `ccBGSSSE037-Curios.bsa` ve `ccBGSSSE037-Curios.esl` eşleşmiyorsa [Steam doğrulama adımlarını](INSTALL.md#rare-curios-dosyaları-eşleşmiyor) uygulayın. İlk doğrulama yeterli olduysa durun. Sorun sürerse yalnız bu ikisini Steam oyununun Data klasöründen dışarı yedekleyip doğrulamayı tekrarlayın. Creations’tan yeniden indirmeyin. Stock Game ve Downloads’a dokunmayın.

### 07 Yükleme görselleri

**Deneysel · Oyun içi doğrulama bekleniyor.** Çözünürlük doğru olduğu hâlde yalnızca yükleme resimlerinin yanında siyah şeritler görüyorsanız bu yamayı deneyebilirsiniz. Başlatıcıda çözünürlüğünüz yoksa önce [01 Ekran](#01-ekran) bölümüne bakın. RC1 yalnızca yükleme görsellerinin kadrajını değiştirir. HUD ayarlarını koruyun.

1. Skyrim’i kapatın. [Discord’daki 07 mesajından](https://discord.com/channels/1571837767162400768/1584209954712199230/1584231908210909433) `ARVIKSO-Loading-Screens-Beta3-1.0-RC1.zip` dosyasını indirin. MO2’de **Arşivden mod kur** ile ZIP’i açmadan seçin.
2. Oyun çözünürlüğünüze göre aşağıdaki tablodan **tek oran** seçin. RC1 başlatıcıya yeni çözünürlük eklemez.

   | Oyundaki çözünürlük | Kurucuda seçilecek oran |
   |---|---|
   | 5120×1440, 3840×1080 | **32:9** · Üst ve alt kenarlar kırpılır. |
   | 3440×1440 | **21:9** |
   | 1920×1080, 2560×1440, 3840×2160 | **16:9** |
   | 2560×1600, 1920×1200 | **16:10** |

3. MO2’nin sol listesinde RC1’i **14 · Kişisel Modlar** altında etkinleştirin. Özgün Load Screen Compendium açık kalsın. **F5 → İncele** adımlarını izleyin. Oyunda birkaç kez iç ve dış mekânlar arasında geçiş yaparak kadrajı ve yazıların görünürlüğünü kontrol edin.

**Geri almak için** oyunu kapatın, yalnızca RC1’i devre dışı bırakın ve MO2’de F5’e basın.

---

## EN

**Install only what you need.** These steps apply to Final Beta 3 (0.3.0.3). You do not need to reinstall Wabbajack for these patches. Leave patches from earlier betas out. [Join ARVIKSO](https://discord.gg/FXe6UX48ss) for Discord attachments. Close Skyrim, the launcher and MO2 first. Right-click the collection’s MO2 shortcut and select **Open file location**. The installation folder below contains `ModOrganizer.exe`. Back up affected files outside that folder. For 01, 03 and 04, copy the folder specified below beside `ModOrganizer.exe`. Avoid nested `mods/mods` or `plugins/plugins` folders. **For 02 and 07, open MO2 and use Install a mod from an archive. Select the ZIP without extracting it.**

[01 Display](#01-display-and-launcher) · [02 ANR](#02-experimental-anr) · [03 Whiterun road](#03-whiterun-road) · [04 High LOD](#04-high-lod) · [05 ENB](#05-enb-only) · [06 Rare Curios](#06-rare-curios-recovery) · [07 Loading artwork](#07-loading-artwork)

### 01 Display and launcher

1. [Download the display ZIP](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210476353458186) for 2560×1600, 3840×1080, 5120×1440 or ANR R4. It replaces v1.0, v1.1 and older ANR launcher patches. For display only, stop after this section.
2. Back up `plugins/arvikso_options` as a complete folder. If it is missing or you use a custom launcher, stop and [ask for help](https://discord.com/channels/1571837767162400768/1575438296643805254).
3. Extract the ZIP to an empty folder. Merge only `plugins` beside `ModOrganizer.exe` and replace matching files. Keep the source folder and instructions outside MO2. Check `plugins/arvikso_options/display_modes.py`.
4. Select your profile and actual Windows resolution under **ARVIKSO → Display**. Keep your resolution for ANR alone. The 32:9 map, clock, needs icons and single potion row still need in-game confirmation.
5. To undo, disable 02 and select a stock resolution first. Close Skyrim and MO2, move the patched folder out and restore the original folder.

### 02 Experimental ANR

1. Complete 01. Disable older ANR, B20 and separate R3 mods. Undo any manually added external RuntimePath from your backup. Keep launcher protection on.
2. Install the [R4 MO2 ZIP](https://discord.com/channels/1571837767162400768/1584209954712199230/1584210581575962716) directly as a separate mod. Place it below Theos Standard in section 14 of the left pane, enable it and press F5. Review the result. Keep only one ANR package active.
3. Choose **Theos Standard 0.7.9** with either Community Shaders or ENB. For ENB see 05. Disable Universal, HDR, neural rendering and other frame generators. Use SDR. CS needs RGBA8. R2 worked with ENB in the recording. Both R4 configurations await in-game confirmation.
4. Once loaded, press **Insert → Frame generation → ANR → 2× → Apply**. Leave defaults unchanged. Walk outdoors for 30 seconds. Reopen the overlay to check active status, actual multiplier and output FPS. Try 3× only if stable. Exit Skyrim fully before switching graphics systems.
5. If stuck at 1×, turn off frame generation or return to previously working XeFG 2×. Save [both logs](#logs) before relaunching. Untick R4 and press F5 to revert. The display patch may stay installed.

### 03 Whiterun road

Only for the road seam east of Whiterun with Community Shaders. Choose [Whiterun Road Fix 1.0.0](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-860873) under **Optional files → Manual download**. One small settings file can display as 0 KB. Back up any matching [JSON](#paths). Merge `mods` beside `ModOrganizer.exe`. Load your existing save and check the wooden arch with the brazier to your right. No sorting or LOD generation is needed. Restore your backup or move the added JSON out to undo.

### 04 High LOD

Low and Medium are included. To unlock **High ↓**, use [High LOD PG26-R2](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-860778) under **Optional files → Manual download**. Allow 14.97 GB for the ZIP plus 22.27 GB installed and extraction space. Extract the top-level `mods` folder beside `ModOrganizer.exe` and merge. Check [both paths](#paths). Select High in the launcher. If the arrow remains, check that all 2,824 files were extracted. One install covers both profiles. Switch back to Medium or Low to revert. Keep the quality folders intact.

### 05 ENB only

Skip this for Community Shaders and Bottled Shaders. Get [ENBSeries 0.505](https://enbdev.com/mod_tesskyrimse_v0505.htm). Back up existing files. Copy only `d3d11.dll` and `d3dcompiler_46e.dll` from `WrapperVersion` into [Root](#paths) beside `ARVIKSO-ENB.txt`. Create Root if missing. Preserve presets. Select ENB and one preset in the launcher. Switch back to your previous graphics system and restore backups to undo.

### 06 Rare Curios recovery

For the exact `ccBGSSSE037-Curios.bsa` and `ccBGSSSE037-Curios.esl` pair in Wabbajack Game files, [verify through Steam](INSTALL.md#rare-curios-file-mismatch). If that succeeds, stop. If the same two files still fail, move only those two to a backup outside Steam’s Data folder, verify again and confirm both returned. Skip Creations. Retry using the same paths. Leave Stock Game and Downloads intact.

### 07 Loading artwork

**Experimental · In-game confirmation pending.** Try this patch if your resolution is correct but black bars appear beside loading artwork. If your resolution is missing from the launcher, check [01 Display and launcher](#01-display-and-launcher) first. RC1 changes only how loading artwork is framed. Keep your HUD settings.

1. Close Skyrim. Download `ARVIKSO-Loading-Screens-Beta3-1.0-RC1.zip` from [Discord post 07](https://discord.com/channels/1571837767162400768/1584209954712199230/1584231908210909433). In MO2, choose **Install a mod from an archive** and select the ZIP without extracting it.
2. Choose **one aspect ratio** for your in-game resolution. RC1 does not add new resolutions to the launcher.

   | In-game resolution | Installer option |
   |---|---|
   | 5120×1440, 3840×1080 | **32:9** · Top and bottom cropped. |
   | 3440×1440 | **21:9** |
   | 1920×1080, 2560×1440, 3840×2160 | **16:9** |
   | 2560×1600, 1920×1200 | **16:10** |

3. Enable RC1 under **14 · Personal Mods** in MO2’s left pane. Keep the original Load Screen Compendium enabled. Press **F5 → Review**. Check the framing and text as you enter and leave several buildings in game.

**To undo**, close Skyrim, disable only RC1 and press F5 in MO2.

## Paths

```text
03  mods/ARVIKSO - Grafik Sistemi - Community Shaders/SKSE/Plugins/CommunityShaders/Presets/ARVIKSO/Baseline/ARVIKSORoads_ExtendedMaterials.json
04  mods/ARVIKSO - Kalite - Yüksek/
04  mods/ARVIKSO - Klasik - DynDOLOD - Yüksek/
05  mods/ARVIKSO - ENB - ENBSeries Core/Root/
```

## Logs

Aynı oturumun iki günlüğünü saklayın. R4 içinde R3 düzeltmesi bulunduğu için günlükte R3 yazması normal. İkinci dosya MO2’de R4 modunun veya Overwrite klasörünün altında olabilir. [Teknik destek](https://discord.com/channels/1571837767162400768/1575438296643805254) için kişisel bilgileri gizleyin. Profil, ekran kartı, çözünürlük ve ENB/CS seçimini ekleyin.

Save both logs from one session. R3 tags are expected in R4. Look for the second file in the R4 mod or Overwrite. Redact personal details and include your profile, GPU, resolution and ENB/CS selection when [asking for help](https://discord.com/channels/1571837767162400768/1575438296643805254).

```text
Documents/My Games/Skyrim Special Edition/SKSE/TheosRenderPipeline.log
SKSE/Plugins/TheosRenderPipeline/ANR/Apex Neural Rendering FG/dlssg/nr_fg-*.log
```

## SHA-256

İndirilen arşivinizi kontrol etmek için PowerShell’de `Get-FileHash -Algorithm SHA256 -LiteralPath "C:\path\file.zip"` çalıştırın. Örnek yolu kendi ZIP’inizle değiştirin. Özet uyuşmuyorsa kurmayın.

Replace the example path with your downloaded ZIP. If the hash differs, stop and check the file and version.

```text
49899bdfd279daa6282a1ad6c873e6fb3776b3f2d5eb6b606e09f3de030f9705  ARVIKSO-B3-Ekran-v1.2-ANR-R4.zip
31beddac11061ea6760f98ad36f72940a7f7fe3ca6ec8ae54d9ae8380d6529c6  ARVIKSO-ANR-B20-CS-ENB-R4-MO2.zip
5f141162c9b4608a1b0852f951a1e97a72e5d0ebc480e0505a839c1c0d381839  Whiterun Road Fix 1.0.0
02ff9ff6175c256fb5730d04a2083932e10d108bacfb22c3a5e3f5c9e40606ab  High LOD PG26-R2
93fe8efc6ac354f0509d8f08dfe4547b8253d67235536ee757fc18d5600ba72d  enbseries_skyrimse_v0505.zip
51fb0226516c0790e39ee3213dcb5ca1b5638dbc0b8010170f9441a1b81d218b  ARVIKSO-Loading-Screens-Beta3-1.0-RC1.zip
```

[OSD • MSI Afterburner / RTSS (TR)](../afterburner/README.md) · [Performance overlay (EN)](../afterburner/README.en.md) · [Eski sürümler / Older versions](../ARCHIVE.md)
