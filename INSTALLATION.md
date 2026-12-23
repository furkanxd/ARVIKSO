# ARVIKSO · Final Beta · 0.3.0.3 · Kurulum

[Wabbajack · 15 GB](https://build.wabbajack.org/authored_files/download/ARVIKSO-0.3.0.3-beta.wabbajack_50dbfcdf-542b-4038-90a4-dd19f1f4db3b) · [TR](INSTALLATION.md) · [EN](INSTALLATION.en.md) · [Discord](https://discord.gg/FXe6UX48ss) · [Yamalar ve kurulum](docs/beta-3/PATCHES.md)

## 15 GB’lık Wabbajack indirmesi yarıda mı kalıyor?

**ARVIKSO Resume v2** yalnızca Windows’ta Final Beta 3 ana paketini indirir. İndirme örneğin 7 GB’da kesiliyorsa aşağıdaki adımları izleyin. Paket tamamlandıysa bu bölümü atlayın. Araç tek tek Nexus modlarını indirmez.

**[GitHub’dan ZIP’i indir](https://github.com/furkanxd/ARVIKSO/raw/refs/heads/main/docs/beta-3/indirme/ARVIKSO-Resume-0.3.0.3-v2.zip)** · [Nexus Mods dosya durumu](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-864003) · [Discord’da 09 numaralı rehber](https://discord.com/channels/1571837767162400768/1584209954712199230/1585301733079257290)

1. **Tek bir kaynaktan indirin.** Nexus’ta **Optional Files → Manual download** seçeneği görünmüyorsa dosya henüz indirmeye açık değildir. Oyun ve kurulum klasörlerinin dışında, yerel bir NTFS veya exFAT diskte boş bir klasör açın. Örneğin `D:\ARVIKSO-Indir`. Yalnızca ana dosya için en az **16 GB boş alan** gerekir.
2. **ZIP’e sağ tıklayın → Tümünü ayıkla.** Dört dosyayı bu klasöre çıkarın. ZIP’i MO2’ye kurmayın.
3. **İlk kez indiriyorsanız** `ARVIKSO-Indir.cmd` dosyasına çift tıklayın. **Yarım dosyanız varsa** eski indirmeyi durdurun ve dosyayı kullanan uygulamayı kapatın. Aynı sürümün yarım dosyasını adını değiştirmeden CMD’nin üzerine sürükleyin. Araç yalnızca doğrulayabildiği parçaları alır.
4. **Devam etmek için** `.arvikso.partial` dosyasını silmeden aynı klasördeki CMD’yi yeniden açın. Sayaç kayıtlı parçaları kontrol ederken sıfırdan başlayabilir.
5. **DOGRULANDI / VERIFIED** yazısını bekleyin. Wabbajack → **Install from disk** ile `ARVIKSO-0.3.0.3-beta.wabbajack` dosyasını seçin. Kurulum ve mod arşivleri için ayrıca alan ayırın.

[Sayaçların anlamı ve hata bildirimi](docs/beta-3/indirme/)

**Bir topluluk üyesi temiz kurulumu tamamladığını ve oyunu sorunsuz başlattığını bildirdi.**  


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



[F11](docs/CONTROLS.md) · [ENB](docs/MANUAL-DOWNLOADS.md) · [GB](docs/REQUIREMENTS.md) · [SSS / FAQ](docs/beta-3/FAQ.md) · [Mod list](docs/beta-3/catalog/README.md)
