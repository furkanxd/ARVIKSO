# Beta 2 için elle hazırlanacak arşivler

[Kurulum](../INSTALLATION.md) · [English](MANUAL-DOWNLOADS.en.md)

**0.3.0.2** için aşağıdaki özgün dosyaları Wabbajack’in **Download Location** klasörüne açmadan koyun. Eşleşen arşivleri önceki kurulumdan kullanabilirsiniz. Son dosya ENB ise **Download by hand → Open page** yolunu izleyin. ZIP’i Wabbajack’in izlediği İndirilenler klasöründe açmadan bırakın. [Tarayıcı uyarısı ve farklı klasöre indirme](../INSTALLATION.md).

| Dosya | İndirme | Bayt | SHA-256 |
| --- | --- | --- | --- |
| enbseries&#95;skyrimse&#95;v0505.zip | [enbdev.com](https://enbdev.com/mod_tesskyrimse_v0505.htm) | 3363815 | `93fe8efc6ac354f0509d8f08dfe4547b8253d67235536ee757fc18d5600ba72d` |
| HDT-SMP Nord Steelheart Armor Patch for CBBE 3BA.rar | [drive.google.com](https://drive.google.com/file/d/1ADieQvqDlyL8wi4zq-Su_mV-dSBrLc7Y/view) | 15568018 | `ae2f870e96653ca339e2c58b1d8160347bb0179785ebd5364dd79c07d3f5b0ab` |
| &#91;Dint999&#93; BDOR Hairs SSE 0.22.7z | [drive.google.com](https://drive.google.com/file/d/1B1p7p13mZWTrHCE6dsel4jRGtOsHuu7k/view) | 402207950 | `0882de9f2f5d40a7f0857929437cf7b7122e5164f7ab1a36553bd5e687c04237` |
| &#91;Dint999&#93; FacePartMod (SSE)  v0.6b.7z | [drive.google.com](https://drive.google.com/file/d/1RQl8ki73fgLnzBZn6EWjneuW4Dk8TUO_/view) | 27011750 | `9b5b45e0e4298eb0514ffc8e8ad8a935e5f51ea0b461e80437d46edd82126b5a` |

BDOR Hairs dosyası reçetede 0.22 adıyla görünür. Yazarın 0.23 indirmesi aynı içeriği sağlar. Dosya özetini karşılaştırın ve indirdiğiniz arşivi olduğu gibi bırakın. Eksik dosyada paket ve indirme klasörünü değiştirmeden kurulumu tekrar çalıştırın.

PowerShell ile bir dosyanın özetini kontrol etmek için kendi klasör yolunuzu kullanın.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\enbseries_skyrimse_v0505.zip'
```

[Paketin kullandığı tüm Nexus dışı kaynaklar](SELECTED-SOURCES.md)
