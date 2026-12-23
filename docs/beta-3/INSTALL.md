# ARVIKSO · Final Beta · 0.3.0.3

[![ARVIKSO · Beta 3](https://raw.githubusercontent.com/furkanxd/ARVIKSO/main/assets/arvikso-beta3-1600x900.jpg)](https://www.wabbajack.org/)

**[Wabbajack paketini indir / Download the Wabbajack package](https://build.wabbajack.org/authored_files/download/ARVIKSO-0.3.0.3-beta.wabbajack_50dbfcdf-542b-4038-90a4-dd19f1f4db3b)** · [Wabbajack](https://www.wabbajack.org/) · [Discord](https://discord.gg/FXe6UX48ss) · [Yamalar / Patches](PATCHES.md)

**ARVIKSO Resume v2** · [İndirme kesiliyorsa](../../INSTALLATION.md) · [If your download stops](../../INSTALLATION.en.md) · [TR / EN](indirme/)

**Bir topluluk üyesi temiz kurulumu tamamladığını ve oyunu sorunsuz başlattığını bildirdi.**  
**A community member reported a successful clean installation and launched the game without issues.**

[Türkçe](#türkçe) · [English](#english) · [F11 Türkçe](../CONTROLS.md) · [F11 English](../CONTROLS.en.md) · [SSS / FAQ](FAQ.md)

| Boyut / Size | GB |
|---|---:|
| Wabbajack | 15.00 |
| Harici arşivler / External archives | 283.44 |
| Toplam indirme / Total download | 298.44 |
| Tahmini kurulum / Estimated installation | 360.48 |

## Türkçe

### 15 GB’lık Wabbajack indirmesi yarıda mı kalıyor?

**ARVIKSO Resume v2** yalnızca Windows’ta Final Beta 3 ana paketini indirir. İndirme örneğin 7 GB’da kesiliyorsa aşağıdaki adımları izleyin. Paket tamamlandıysa bu bölümü atlayın. Araç tek tek Nexus modlarını indirmez.

**[GitHub’dan ZIP’i indir](https://github.com/furkanxd/ARVIKSO/raw/refs/heads/main/docs/beta-3/indirme/ARVIKSO-Resume-0.3.0.3-v2.zip)** · [Nexus Mods dosya durumu](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-864003) · [Discord’da 09 numaralı rehber](https://discord.com/channels/1571837767162400768/1584209954712199230/1585301733079257290)

1. **Tek bir kaynaktan indirin.** Nexus’ta **Optional Files → Manual download** seçeneği görünmüyorsa dosya henüz indirmeye açık değildir. Oyun ve kurulum klasörlerinin dışında, yerel bir NTFS veya exFAT diskte boş bir klasör açın. Örneğin `D:\ARVIKSO-Indir`. Yalnızca ana dosya için en az **16 GB boş alan** gerekir.
2. **ZIP’e sağ tıklayın → Tümünü ayıkla.** Dört dosyayı bu klasöre çıkarın. ZIP’i MO2’ye kurmayın.
3. **İlk kez indiriyorsanız** `ARVIKSO-Indir.cmd` dosyasına çift tıklayın. **Yarım dosyanız varsa** eski indirmeyi durdurun ve dosyayı kullanan uygulamayı kapatın. Aynı sürümün yarım dosyasını adını değiştirmeden CMD’nin üzerine sürükleyin. Araç yalnızca doğrulayabildiği parçaları alır.
4. **Devam etmek için** `.arvikso.partial` dosyasını silmeden aynı klasördeki CMD’yi yeniden açın. Sayaç kayıtlı parçaları kontrol ederken sıfırdan başlayabilir.
5. **DOGRULANDI / VERIFIED** yazısını bekleyin. Wabbajack → **Install from disk** ile `ARVIKSO-0.3.0.3-beta.wabbajack` dosyasını seçin. Kurulum ve mod arşivleri için ayrıca alan ayırın.

[Sayaçların anlamı ve hata bildirimi](indirme/)

### Kurulum adımları

**Başlangıç**  
 Klasik profilde Helgen hikâyesiyle başlayın veya UNBOUND ile kendi başlangıcınızı seçin. Kendi karakterinizi yaratabilir ya da 11 isteğe bağlı başlangıç paketinden birini deneyebilirsiniz. Paketsiz başlangıç varsayılandır.

1. Kayıtlarınızı yedekleyin. Yeni bir oyun öneriyoruz. Önceki sürüme ait düzeltme paketlerini taşımayın.
2. Steam’de Skyrim Special Edition ve gerekli Anniversary Upgrade içeriklerini hazırlayın. Paketi tarayıcıdan veya ARVIKSO Resume ile indirdiyseniz [Wabbajack](https://www.wabbajack.org/) içinde **Install from disk** ile `.wabbajack` dosyasını seçin. Galeriden kuracaksanız **Browse lists → Skyrim Special Edition** altında **ARVIKSO** aratın. Gerekirse **Non-featured** ve **NSFW** filtrelerini etkinleştirin. Kuracağınız sürümün **0.3.0.3** olduğunu kontrol edin.
3. Kurulum için kısa, boş ve önceki sürümden ayrı bir klasör seçin. İndirilen arşivleri bu klasörün dışında tutun. [Rare Curios uyarısı](#rare-curios-dosyaları-eşleşmiyor) alırsanız aşağıdaki adımları izleyin. Kurulum tamamlandığında koleksiyonla gelen MO2’de **ARVIKSO**’yu çalıştırın.
4. Dili, profili ve ekranınızı başlatıcıdan seçin. İlk ayarlar 1920×1080, Orta, Community Shaders, VANTA Core ve Bella. Yüksek LOD ana paketten ayrıdır.
5. **Skyrim’i Başlat** düğmesine bastığınızda ARVIKSO açılış görseli gelene kadar bekleyin. Alt+Tab yapmayın ve MO2’ye tıklamayın. İlk açılışta önbelleğin yenilenmesi zaman alabilir. Oyunda F11 tuş rehberini, F6 kıyafet önizlemesini açar.

**Yalnız ENB kullanıyorsanız** MO2 ve oyunu kapatın. Koleksiyondaki `mods/ARVIKSO - ENB - ENBSeries Core/ARVIKSO-ENB.txt` dosyasındaki resmî kaynaktan 0.505 arşivini alın ve dosyadaki adımları izleyin. Community Shaders ve Bottled Shaders için bu işlem gerekmez.

### Rare Curios dosyaları eşleşmiyor

Wabbajack’te **Preflight → Game files** adımında **“2 game files don’t match”** uyarısı alırsanız önce dosya adlarını kontrol edin. Bu adımlar yalnızca aşağıdaki iki dosya içindir. Oyun sürümleri aynı görünse bile Creations ve Steam kopyaları farklı olabilir. ARVIKSO 0.3.0.3, Steam kopyalarını bekler.

- `ccBGSSSE037-Curios.bsa`
- `ccBGSSSE037-Curios.esl`

1. Skyrim, MO2 ve Wabbajack’i kapatın. Steam oyun klasöründe elle değiştirdiğiniz dosyaları yedekleyin.
2. Steam kütüphanesinde **Skyrim Special Edition**’a sağ tıklayın. **Özellikler → Yüklü Dosyalar → [Oyun dosyalarının bütünlüğünü doğrula](https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB)** yolunu izleyin. İndirmeler bitince Wabbajack’te tekrar kontrol edin. Hata kaybolduysa kuruluma devam edin.
3. **Aynı iki dosya hâlâ eşleşmiyorsa** Wabbajack’i kapatın. Steam’de **Yüklü Dosyalar → Göz At** ile açılan oyunun `Data` klasörüne girin. Yalnızca yukarıdaki iki dosyayı oyun ve koleksiyon klasörlerinin dışındaki boş bir yedek klasörüne taşıyın. **Steam doğrulamasını tekrarlayın.** İki dosyanın da `Data` içine yeniden indirildiğini kontrol edin.
4. Rare Curios’u oyun içindeki Creations menüsünden tekrar indirmeyin. Wabbajack’i açıp aynı kurulum ve indirme klasörleriyle devam edin. **Stock Game ve Downloads klasörlerine dokunmayın.** Hata sürerse kişisel bilgileri gizleyip **Game files** ekranını [teknik destek kanalında](https://discord.com/channels/1571837767162400768/1575438296643805254) paylaşın.

Sorun bildirirken profilinizi, dili, seçtiğiniz ayarları ve son yaptığınız işlemi yazın. Günlüklerden kişisel bilgileri çıkarın.


[Disk planı](../REQUIREMENTS.md) · [ENB için iki dosya](../MANUAL-DOWNLOADS.md) · [Profil listeleri](catalog/README.md)

## English

### Does the 15 GB Wabbajack download keep stopping?

**ARVIKSO Resume v2** is a Windows tool for the Final Beta 3 main package only. Use it if the download stops partway through, for example at 7 GB. Skip this section if you already have the complete package. The tool cannot download individual Nexus mods.

**[Download the ZIP from GitHub](https://github.com/furkanxd/ARVIKSO/raw/refs/heads/main/docs/beta-3/indirme/ARVIKSO-Resume-0.3.0.3-v2.zip)** · [Nexus Mods file status](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-864003) · [Discord guide 09](https://discord.com/channels/1571837767162400768/1584209954712199230/1585301733079257290)

1. **Choose one download source.** If **Optional Files → Manual download** is missing for this file on Nexus, the Nexus download is unavailable. Create an empty folder such as `D:\ARVIKSO-Indir` outside the game and installation folders on a local NTFS or exFAT drive. Allow **16 GB of free space** for the main file alone.
2. **Right-click the ZIP → Extract All.** Keep the four files together in that folder. Do not install this ZIP in MO2.
3. **Starting fresh?** Double-click `ARVIKSO-Indir.cmd`. **Already have a partial file?** Stop the previous download and close the app using it. Drag the partial file from the same version onto the CMD without renaming it. The tool reuses only the parts it can verify.
4. **To resume**, keep `.arvikso.partial` and run the same CMD in the same folder. The counter may start at zero while it checks saved parts.
5. Wait for **DOGRULANDI / VERIFIED**. In Wabbajack, choose **Install from disk** and select `ARVIKSO-0.3.0.3-beta.wabbajack`. Allow additional space for installation and mod archives.

[Counter details and troubleshooting](indirme/#english)

### Installation steps

**Starting out**  
 Follow the Helgen story in Classic or choose your own start in UNBOUND. Create a character or try one of 11 optional starter kits. No kit is selected by default.

1. Back up your saves. We recommend a new game. Do not carry over patches made for previous betas.
2. Prepare Skyrim Special Edition on Steam with the required Anniversary Upgrade content. If you downloaded the package in your browser or with ARVIKSO Resume, use **Install from disk** in [Wabbajack](https://www.wabbajack.org/) and select the `.wabbajack` file. To install from the gallery, search for **ARVIKSO** under **Browse lists → Skyrim Special Edition**. Enable **Non-featured** and **NSFW** if needed. Check that you selected version **0.3.0.3**.
3. Choose a short, empty installation path separate from earlier versions. Keep your downloads outside that folder. For a [Rare Curios mismatch](#rare-curios-file-mismatch), follow the steps below. When installation finishes, run **ARVIKSO** from the included MO2.
4. Choose your language, profile and display in the launcher. Defaults are Turkish, 1920×1080, Medium, Community Shaders, VANTA Core and Bella. High LOD is separate from the base package.
5. After clicking **Start Skyrim**, wait for the ARVIKSO splash screen. Do not Alt+Tab or click MO2 during this step. The first launch may take longer while caches refresh. In game, F11 opens the key guide and F6 opens the outfit preview.

**ENB only**  
 Close MO2 and the game. Download the official 0.505 archive from the source listed in `mods/ARVIKSO - ENB - ENBSeries Core/ARVIKSO-ENB.txt` and follow that file’s instructions. Community Shaders and Bottled Shaders do not need this step.

### Rare Curios file mismatch

If Wabbajack shows **“2 game files don’t match”** under **Preflight → Game files**, check the names first. These steps apply only to the two files below. Creations and Steam can supply different copies even when the game versions match. ARVIKSO 0.3.0.3 expects the Steam copies.

- `ccBGSSSE037-Curios.bsa`
- `ccBGSSSE037-Curios.esl`

1. Close Skyrim, MO2 and Wabbajack. Back up any manual changes to your Steam game files.
2. In your Steam library, right-click **Skyrim Special Edition**. Select **Properties → Installed Files → [Verify integrity of game files](https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB)**. Wait for downloads to finish and check Wabbajack again. If the error is gone, continue the installation.
3. **If the same two files still fail**, close Wabbajack. In Steam, select **Installed Files → Browse** and open the game’s `Data` folder. Move only those two files to an empty backup folder outside both the game and the modlist. **Verify the game files again in Steam.** Check that Steam has downloaded both files back into `Data`.
4. Leave Rare Curios as supplied by Steam. Do not download it again from the in-game Creations menu. Reopen Wabbajack and reuse your installation and download folders. **Leave Stock Game and Downloads untouched.** If the issue persists, post a redacted screenshot of **Game files** in [technical support](https://discord.com/channels/1571837767162400768/1575438296643805254).

Include your profile, language, settings and last action in bug reports. Redact personal information from logs.

[Storage](../REQUIREMENTS.en.md) · [Two ENB files](../MANUAL-DOWNLOADS.en.md) · [Profile lists](catalog/README.md)
