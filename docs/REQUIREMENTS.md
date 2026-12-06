# Beta 2 · Gereksinimler ve alan planı

[Kurulum](../INSTALLATION.md) · [English](REQUIREMENTS.en.md) · [Yayın durumu](RELEASE-STATUS.md)

## Oyun ve donanım

Windows, Steam Skyrim Special Edition ve koleksiyonun kullandığı Anniversary Upgrade içeriği gerekir. Steam kaynak dosyaları **1.7.104.0**, koleksiyonun Stock Game sürümü **1.6.1170.0**. Oyun dili seçimi kurulumdan sonra MO2’de yapılır.

**Orta** iki profilin varsayılanıdır. 1920×1080 ve 2560×1440 için 16:9, 3440×1440 için 21:9 arayüz seçeneğini kullanın. Bellek baskısı veya takılma varsa önce Düşük kaliteyi deneyin. Kesin bir minimum GPU, VRAM ya da FPS değeri ölçülmedi. DLSS, Neural Rendering ve kare üretiminin kullanılabilirliği GPU’ya ve sürücüye bağlıdır.

## Alan hesabı

| 0.3.0.2 paketinden hesaplanan kalem | Ondalık GB |
| --- | ---: |
| Wabbajack paket dosyası | 27,84 |
| Steam dışından sağlanacak mod arşivleri | 283,61 |
| Sıfırdan indirme, paket ve harici arşivler | 311,45 |
| Steam kurulumundan okunan kaynak dosyaları | 20,76 |
| Tahmini nihai kurulu dosyalar | 441,11 |

Kurulu boyut tahmini, kalıcı hedef dosyaları ile yeniden oluşturulan 17 BSA arşivinin aday boyutlarını içerir. Wabbajack üstverisindeki **451,42 GB** dosya toplamı ara BSA girdilerini de sayar. Gerçek boş alan gereksinimini geçici dosyalar, dosya sistemi, kayıtlar ve mevcut indirmeler etkiler.

- **Tek SSD:** Paket, arşiv, kurulum ve çalışma alanı için yaklaşık **900 GiB boş alan** planlayın.
- **İki disk:** Kurulum SSD’sinde yaklaşık **550 GiB**, paket ve arşiv diskinde **350 GiB** planlayın. Arşivler HDD’de saklanabilir. Oyun sırasında kullanılan modlar kurulum diskindedir.

Bunlar planlama paylarıdır. Önceki kurulumdan eşleşen arşivleriniz varsa Wabbajack bunları yeniden kullanabilir.
