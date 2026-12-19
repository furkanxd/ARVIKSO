ARŞİV / ARCHIVE · Beta 1    |    [Final Beta](https://github.com/furkanxd/ARVIKSO/blob/main/docs/beta-3/INSTALL.md) · [Arşiv / Archive](https://github.com/furkanxd/ARVIKSO/blob/main/docs/ARCHIVE.md)

# Eklentiler ve yükleme sırası / Plugins and load order

> **0.3.0.1** · [Beta 2: iki profilin eklenti sırası / Both Beta 2 plugin lists](../beta-2/catalog/README.md)

[Tüm modlar / All mods](README.md) · [Kurulum / Installation](../../INSTALLATION.md) · [English installation](../../INSTALLATION.en.md)

**ARVIKSO 0.3.0.1 beta · yayımlanan paketin anlık görüntüsü / released-package snapshot.**

İki profilin `loadorder.txt` ve `plugins.txt` içerikleri aynı. Bu sayfa gruplamak için eklentileri yeniden sıralamaz. Aşağıdaki sayfalar dosyanın sırasını aynen korur; grup adı her satırda ayrıca gösterilir. Oyun içi seçenek değişiklikleri etkin dosyaları değiştirebilir.

Both profiles contain the same load-order and plugin-selection files. These pages preserve their exact order and display group labels separately. Changing options can change the effective set. The numbered column is **not** a runtime FormID or ESL index.

- **3,489** yükleme sırası kaydı / load-order entries.
- **3,408** `*` ile açık / explicitly enabled; **1** explicitly disabled / açık olmayan.
- **80** temel oyun/Creation Club girdisi `loadorder.txt` içinde olup `plugins.txt` içinde ayrıca yazılmıyor. / Base-game/CC entries appear in loadorder but are not separately written in plugins.txt.
- **82** MO2 eklenti grubu / plugin groups.

## Sıralı liste / Ordered list

- [1–300](plugins-01.md)
- [301–600](plugins-02.md)
- [601–900](plugins-03.md)
- [901–1200](plugins-04.md)
- [1201–1500](plugins-05.md)
- [1501–1800](plugins-06.md)
- [1801–2100](plugins-07.md)
- [2101–2400](plugins-08.md)
- [2401–2700](plugins-09.md)
- [2701–3000](plugins-10.md)
- [3001–3300](plugins-11.md)
- [3301–3489](plugins-12.md)

## Grup dizini / Group index

Gruplar yükleme sırasındaki ilk görünümlerine göre; eklentiler yeniden sıralanmadı. / Groups in order of first appearance; plugins are not regrouped.

| Grup / Group | İlk sıra / First order | Kayıt / Records |
| --- | ---: | ---: |
| 01 - Ana oyun ve Creation Club | [1](plugins-01.md) | 80 |
| 02 - Temel dosyalar ve ana bağımlılıklar | [81](plugins-01.md) | 146 |
| 03 - Ekipman - Erken yüklenen giysi | [227](plugins-01.md) | 1 |
| 04 - Geliştirme ve uyumluluk altyapısı | [228](plugins-01.md) | 3 |
| 05 - Ortak kaynaklar ve dağıtıcılar | [231](plugins-01.md) | 5 |
| 06 - Oyun içi yardımcı araçlar | [236](plugins-01.md) | 18 |
| 07 - Düzeltmeler - Genel | [254](plugins-01.md) | 15 |
| 08 - Düzeltmeler - Oynanış | [269](plugins-01.md) | 27 |
| 09 - Düzeltmeler - Görseller ve arazi | [296](plugins-01.md) | 24 |
| 10 - Oynanış - Gelişim ve hayatta kalma | [320](plugins-02.md) | 21 |
| 11 - Oynanış - Ana sistemler | [341](plugins-02.md) | 95 |
| 12 - Oynanış - Diğer sistemler | [436](plugins-02.md) | 33 |
| 13 - Oynanış - Yoldaşlar ve binekler | [469](plugins-02.md) | 19 |
| 14 - Oynanış - Savaş | [488](plugins-02.md) | 22 |
| 15 - Oynanış - Büyüler | [510](plugins-02.md) | 74 |
| 16 - Animasyon - Altyapı ve genel | [584](plugins-02.md) | 15 |
| 17 - Animasyon - Duruşlar | [599](plugins-02.md) | 3 |
| 18 - Animasyon - Hareketler | [602](plugins-03.md) | 13 |
| 19 - Animasyon - Savaş hareketleri | [615](plugins-03.md) | 8 |
| 20 - Animasyon - NPC ve yaratık hareketleri | [623](plugins-03.md) | 7 |
| 21 - Dünya - Davranışlar ve etkileşimler | [630](plugins-03.md) | 46 |
| 22 - Dünya - Diyaloglar | [676](plugins-03.md) | 49 |
| 23 - Dünya - Çevre | [725](plugins-03.md) | 45 |
| 24 - Yerleşimler - Oyuncu evleri | [770](plugins-03.md) | 28 |
| 25 - Yerleşimler - Uzak yapılar ve bölgeler | [798](plugins-03.md) | 130 |
| 26 - Yerleşimler - Ortak düzenlemeler | [928](plugins-04.md) | 14 |
| 27 - Yerleşimler - Büyük şehirler | [942](plugins-04.md) | 139 |
| 28 - Yerleşimler - Küçük şehirler | [1081](plugins-04.md) | 55 |
| 29 - Yerleşimler - Kasabalar ve köyler | [1136](plugins-04.md) | 64 |
| 30 - Yerleşimler - Ork kaleleri | [1200](plugins-04.md) | 22 |
| 31 - Yerleşimler - Saraylar ve loncalar | [1222](plugins-05.md) | 61 |
| 32 - Yerleşimler - İç mekânlar | [1283](plugins-05.md) | 142 |
| 33 - Karakterler - Yaratıklar ve binekler | [1425](plugins-05.md) | 98 |
| 34 - Karakterler - Yeni yoldaşlar | [1523](plugins-06.md) | 51 |
| 35 - Karakterler - Vücut, yüz ve saç | [1574](plugins-06.md) | 106 |
| 36 - Karakterler - NPC görünümleri | [1680](plugins-06.md) | 50 |
| 37 - Ekipman - Aksesuarlar | [1730](plugins-06.md) | 33 |
| 38 - Ekipman - Silahlar ve kalkanlar | [1763](plugins-06.md) | 109 |
| 39 - Ekipman - Zırhlar ve giysiler | [1872](plugins-07.md) | 279 |
| 40 - Ekipman - Dağıtım ve uyumluluk | [2151](plugins-08.md) | 240 |
| 41 - Görseller - Genel ve hava | [2391](plugins-08.md) | 17 |
| 42 - Model ve dokular - Temel | [2408](plugins-09.md) | 11 |
| 43 - Model ve dokular - Şehirler | [2419](plugins-09.md) | 3 |
| 44 - Model ve dokular - Yapılar | [2422](plugins-09.md) | 25 |
| 45 - Model ve dokular - Bitkiler | [2447](plugins-09.md) | 15 |
| 46 - Model ve dokular - Yaratıklar | [2462](plugins-09.md) | 25 |
| 47 - Model ve dokular - Çevre eşyaları | [2487](plugins-09.md) | 49 |
| 48 - Model ve dokular - Mobilyalar | [2536](plugins-09.md) | 19 |
| 49 - Model ve dokular - Tüketilebilir eşyalar | [2555](plugins-09.md) | 15 |
| 50 - Model ve dokular - Takılar | [2570](plugins-09.md) | 13 |
| 51 - Model ve dokular - Ekipman | [2583](plugins-09.md) | 26 |
| 52 - Görseller - Parçacık ışıkları | [2609](plugins-09.md) | 6 |
| 53 - Görseller - Hava, gölgeler ve görüntü efektleri | [2615](plugins-09.md) | 7 |
| 54 - Görseller - Efektler | [2622](plugins-09.md) | 26 |
| 55 - Ekipman - Efekt uyumluluğu | [2648](plugins-09.md) | 1 |
| 56 - Görseller - Efekt yamaları | [2649](plugins-09.md) | 30 |
| 57 - Görseller - Son uyumluluk yamaları | [2679](plugins-09.md) | 2 |
| 58 - Görevler - Ana oyun iyileştirmeleri | [2681](plugins-09.md) | 91 |
| 59 - Görevler - Yeni içerikler | [2772](plugins-10.md) | 78 |
| 60 - Başlangıç - Karakter ve başlangıç sistemleri | [2850](plugins-10.md) | 29 |
| 61 - Arayüz - Konsol | [2879](plugins-10.md) | 1 |
| 62 - Arayüz - Yaratık ansiklopedisi | [2880](plugins-10.md) | 3 |
| 63 - Arayüz - Simgeler | [2883](plugins-10.md) | 12 |
| 64 - Arayüz - Ek araçlar | [2895](plugins-10.md) | 13 |
| 65 - Arayüz - Ana menüler ve HUD | [2908](plugins-10.md) | 15 |
| 66 - Arayüz - Kamera ve etkileşim | [2923](plugins-10.md) | 7 |
| 67 - Sesler ve müzik | [2930](plugins-10.md) | 56 |
| 68 - Aydınlatma - Lux, Lux Orbis ve Lux Via | [2986](plugins-10.md) | 299 |
| 69 - Su - Water for ENB ve uyumluluk | [3285](plugins-11.md) | 11 |
| 70 - Yollar - Northern Roads ve uyumluluk | [3296](plugins-11.md) | 105 |
| 71 - Ek oynanış - Binekler | [3401](plugins-12.md) | 1 |
| 72 - Ek ekipman - Silahlar | [3402](plugins-12.md) | 1 |
| 73 - Ek ekipman - Zırhlar ve giysiler | [3403](plugins-12.md) | 20 |
| 74 - Son arayüz yamaları - Görev işaretleri | [3423](plugins-12.md) | 1 |
| 75 - Türkçe metinler | [3424](plugins-12.md) | 1 |
| 76 - Karakterler - Son ırk uyumluluğu | [3425](plugins-12.md) | 1 |
| 77 - Görünüm - Ön ayar gereksinimleri ve uyumluluk | [3426](plugins-12.md) | 34 |
| 78 - PBR - Malzeme uyumluluğu | [3460](plugins-12.md) | 7 |
| 79 - Üretilen çıktılar - Birleştirme, AutoBlend ve PG | [3467](plugins-12.md) | 3 |
| 80 - Harita - Temel dosyalar ve su uyumluluğu | [3470](plugins-12.md) | 7 |
| 82 - Harita - Son bölge ve Community Shaders yamaları | [3477](plugins-12.md) | 11 |
| 81 - Üretilen çıktılar - LOD ve görünürlük | [3488](plugins-12.md) | 2 |

## Ham dosyalar / Raw files

- **KLASİK BAŞLANGIÇ:** [loadorder.txt](raw/classic/loadorder.txt) · [plugins.txt](raw/classic/plugins.txt) · [plugingroups.txt](raw/classic/plugingroups.txt)
- **UNBOUND (önerilen):** [loadorder.txt](raw/unbound/loadorder.txt) · [plugins.txt](raw/unbound/plugins.txt) · [plugingroups.txt](raw/unbound/plugingroups.txt)

Bunlar başvuru içindir; mevcut profil dosyalarınızın üzerine kopyalamayın ve otomatik sıralama çalıştırmayın. / Reference only: do not overwrite your profile or auto-sort the collection based on this catalog.

## Load Order Library görünümü / View

[Unbound](https://loadorderlibrary.com/lists/arvikso-0-3-0-1-beta-unbound-recommended) · [Classic Helgen](https://loadorderlibrary.com/lists/arvikso-0-3-0-1-beta-classic-helgen) · [Açıklama / About](LOAD-ORDER-LIBRARY.md)
