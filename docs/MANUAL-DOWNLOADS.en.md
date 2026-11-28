# Manual downloads before installation

[Home](../README.md) · [Installation](../INSTALLATION.en.md) · [Türkçe](MANUAL-DOWNLOADS.md)

The final **0.3.0.1 candidate manifest selects all three Google Drive archives below**. Download the exact original files, leave them compressed and place them in the folder you select as Wabbajack's **Download Location**. This is not necessarily your browser's Downloads folder. Complete `.part` / `.crdownload` downloads first.

| Archive | Original link | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| [Dint999] BDOR Hairs SSE **0.23**.7z | [Download](https://drive.google.com/file/d/1B1p7p13mZWTrHCE6dsel4jRGtOsHuu7k/view) | 402,207,950 | `0882de9f2f5d40a7f0857929437cf7b7122e5164f7ab1a36553bd5e687c04237` |
| [Dint999] FacePartMod (SSE) v0.6b.7z | [Download](https://drive.google.com/file/d/1RQl8ki73fgLnzBZn6EWjneuW4Dk8TUO_/view) | 27,011,750 | `9b5b45e0e4298eb0514ffc8e8ad8a935e5f51ea0b461e80437d46edd82126b5a` |
| HDT-SMP Nord Steelheart Armor Patch for CBBE 3BA.rar | [Download](https://drive.google.com/file/d/1ADieQvqDlyL8wi4zq-Su_mV-dSBrLc7Y/view) | 15,568,018 | `ae2f870e96653ca339e2c58b1d8160347bb0179785ebd5364dd79c07d3f5b0ab` |

**BDOR version clarification:** The recipe retains an old archive label containing `0.22`; the verified source content is **0.23** with the hash above. Use the linked 0.23 archive. Renaming a different 0.22 archive will not make it match; Wabbajack identifies content and applies its patches.

**Availability:** A BDOR Google Drive quota error was observed on 28 November. Existing downloads with the matching hash can be reused. If you cannot download, wait for the original source or a publisher-provided identical alternative. A GitHub link does not remove the host's quota. Do not use unknown repacks.

## Check an archive

In PowerShell, replace the example path with your own. This reads the file without modifying it:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'E:\ARVIKSO-Downloads\[Dint999] BDOR Hairs SSE 0.23.7z'
```

Compare the result with the corresponding value above; letter case does not matter. Do not unpack or recompress an archive to fix a mismatch. Check the version and download completeness instead.

## Other sources

The [selected external-source table](SELECTED-SOURCES.md) contains **69 non-Nexus mod archives from the final recipe**. Wabbajack handles supported automatic sources; use their original links only when manual interaction is needed. The older [source inventory](EXTERNAL-SOURCES.md) contains 75 pre-selection records and is not a checklist of mandatory downloads.

If installation asks for a file again, verify its exact name, version and hash and ensure Wabbajack points to the same archive folder. Keep completed downloads and rerun with the same package and paths. A dead source requires a matching original alternative or a release fix; another version with the same filename is not equivalent.

**Hedge Mage 3BA SMP and XOXXOO3 tintmasks are excluded optional additions.** They are not needed for the main installation and will not install merely by being placed in Downloads. Follow [post-install add-ons](POST-INSTALL-ADDONS.en.md) after the core works.

Pre-downloading prepares an installer's cache; it does not bypass Wabbajack's source approval or add a mod to the recipe. Third-party archives are not rehosted in this repository. [Official installation guidance](https://wiki.wabbajack.org/user_documentation/Installing%20a%20Modlist.html).
