# F11, klavye ve fare makrosu

[English](CONTROLS.en.md) · [Ana sayfa](../README.md) · [Kurulum rehberi](../INSTALLATION.md)

![Güncel F11 verilerinden hazırlanan ARVIKSO tuş haritası](../assets/arvikso-f11-hotkeys-tr.png)

[Görseli tam boy aç](../assets/arvikso-f11-hotkeys-tr.png)

**Kaynak:** 27 Kasım 2026 tarihli etkin Türkçe profilin `Interface/hotkeysreminder_data.json` dosyası. İki başlangıç profilinde bu dosyanın içeriği aynıdır. Bu bir oyun ekran görüntüsü değil, aynı verilerden hazırlanmış şematik çizimdir. Harita klavye/fare içindir; oyun kolunun ayrı eşlemesini temsil etmez.

F11 açma tuşu Hotkey Reminder yapılandırmasında, Sağ Alt hedef kilidi ise True Directional Movement ayarında ayrıca doğrulandı. Diğer satırlar F11 rehberinin mevcut etiketleridir; bu çalışma sırasında bütün tuşlara oyun içinde basılarak test yapılmadı. MCM veya kontrol değişiklikleriniz rehber etiketlerini otomatik güncellemeyebilir.

## Fare yan tuşunu Sağ Alt/AltGr yapma

**İstenen işlem: en yakın düşmana hedef kilidi.** Klavyede karşılığı **Sağ Alt**, Türkçe klavyede genellikle **AltGr** yazan tuştur. **Sol Alt sıyrılmadır**; ikisini karıştırmayın.

1. Farenizin kendi yazılımını açın: örneğin cihazınıza göre Logitech G HUB, Razer Synapse, SteelSeries GG veya üreticisinin atama aracı. Menü adları ürüne göre değişir.
2. Skyrim için bir uygulama profili seçin. Uygulama algılama kullanılıyorsa koleksiyonun `Stock Game` klasöründeki **SkyrimSE.exe** dosyasını hedefleyin. Genel masaüstü profilini değiştirmek zorunda değilsiniz.
3. Boş bir yan düğme seçin. Mevcut F11 eşlemesinde **Mouse4 güçlü saldırı**, **Mouse6 yürü/koş** işlevindedir. Fare üreticisinin düğme numarasıyla oyunun numarası farklı olabilir; boş düğmeyi test ederek belirleyin.
4. Yazılım destekliyorsa **Keyboard / Key / Tuş ataması** türünü kullanıp **Right Alt / Sağ Alt / AltGr** seçin. Tek tuş ataması yeterlidir.
5. Yalnız makro kaydı sunuluyorsa **Sağ Alt bas → Sağ Alt bırak** şeklinde tek çevrim oluşturun. Sürekli tekrar, turbo, basılı tutma kilidi veya otomatik döngü kullanmayın. Bırakma olayını atlamayın.
6. Atamayı kaydedin ve oyun profilini etkinleştirin. Fiziksel klavyedeki Sağ Alt ile düşmana kilitlenmeyi deneyin; aynı ortamda fare düğmesini test edin.
7. Bir tuş çalışıp diğeri çalışmıyorsa makro profilini veya tuş türünü düzeltin. Oyun içinde **MCM → True Directional Movement → hedef kilidi tuşu** ayarını da kontrol edin.

Türkçe klavye düzeninde bazı yazılımlar AltGr'yi `Ctrl+Alt` birleşimi olarak kaydedebilir. Mümkünse yazılımın doğrudan **Right Alt** seçeneğini kullanın; `Ctrl+Alt` makrosu eklemeyin. Numpad, noktalama ve köşeli parantez konumları farklı fiziksel klavyelerde aynı yazıyla görünmeyebilir.

## Grafik menüleri

| Tuş | İşlem |
| --- | --- |
| Insert | Theos DLSS / kare üretimi menüsü |
| Page Up | DLSS Neural Rendering aç |
| Page Down | DLSS Neural Rendering kapat |
| Home / Shift+Enter | Community Shaders menüsü |
| F8 | KreatE menüsü |
| F12 | Fotoğraf kipi |

Kare üretimi, yeniden yapılandırma ve NR aynı seçenek değildir. Tuş etiketi bir özellik adını gösterir; her GPU'nun bütün özellikleri desteklediği anlamına gelmez. İlk kurulumda hazır değerleri koruyup tek seferde tek değişikliği test edin.

## Etkin F11 verisindeki tam klavye/fare listesi

Etiketler kaynaktaki biçimiyle korunmuştur; kaynakta birkaç İngilizce etiket de bulunur. Boş atamalar ve oyun kolu simgeleri bu tabloya alınmamıştır.

| Tuş / konum | F11 etiketi |
| --- | --- |
| - | Otomatik Yürü |
| / | Yetenek Ağacı |
| 1 | Favori 1 |
| 2 | Favori 2 |
| 3 | Favori 3 |
| 4 | Favori 4 |
| 5 | Favori 5 |
| 6 | Favori 6 |
| 7 | Favori 7 |
| 8 | Favori 8 |
| [ konumu | Eşya Ekle |
| ] konumu | Modex Menüsü |
| A | Sola Git |
| B | Silaha Zehir |
| C | Efsun İksiri |
| Caps Lock | Yürü / Koş |
| D | Sağa Git |
| E | Etkileşim · Shift+E İncele |
| END | Kitap Okuma |
| Enter (Shift ile) | Shift+Enter: CS Menüsü |
| Esc | Sistem |
| F | Bakış Açısı · Çarkta: Favoriler |
| F10 | Fiziği Sıfırla |
| F11 | Kısayol Rehberi |
| F12 | Fotoğraf Kipi |
| F4 | Yoldaşları Getir |
| F5 | Hızlı Kaydet |
| F6 | IED Menüsü |
| F7 | MCM / SKSE |
| F8 | KreatE Menüsü |
| F9 | Hızlı Yükle |
| G | Takıma Emir Ver |
| H | At Yönetimi |
| HOME | Community Shaders |
| I | Envanter |
| INSERT | Theos DLSS / Kare Üretimi |
| J | Günlük |
| K | Miğfer Kipi |
| L | Yerel Harita Aç/Kapat |
| M | Dünya Haritası |
| Mouse4 | Güçlü Saldırı |
| Mouse6 | Yürü / Koş |
| N | Karakter Menüsü |
| O | Shift + OAR |
| P | Büyüler |
| Page Down | DLSS Neural Rendering Kapat |
| Page Up | DLSS Neural Rendering Aç |
| Q | Favori Çarkı · Çarkta F: Favoriler |
| R | Silah Çek / Koy |
| S | Geri |
| Sağ Alt / AltGr | En Yakın Hedefe Kilitlen |
| Sağ Ctrl | Minimap Zoom + Wheel |
| Sağ fare tıkı | Sol El |
| Sağ Shift | Alternatif Etkileşim |
| Scroll Lock | STB Göstergeleri Aç/Kapat |
| Sol Alt | Sıyrıl |
| Sol Ctrl | Gizlen |
| Sol fare tıkı | Sağ El |
| Sol Shift | Sprint (hold) |
| Space | Zıpla |
| T | Bekle |
| TAB | Ana Menü |
| U | Omuz Değiştir |
| V | Kuvvet İksiri |
| W | İleri |
| X | Sağlık İksiri |
| Y | Mini Harita Aç/Kapat |
| Z | Güç / Nida |
| ~ / konsol konumu | Konsol |
