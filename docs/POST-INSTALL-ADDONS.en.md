# Optional additions after installation

> **Beta 2 (0.3.0.2):** Both optional archives below are also excluded from the Beta 2 recipe. [Beta 2 installation](../INSTALLATION.en.md) · [Required manual downloads](MANUAL-DOWNLOADS.en.md)

[Home](../README.md) · [Install](../INSTALLATION.en.md) · [Türkçe](POST-INSTALL-ADDONS.md)

**0.3.0.1 excludes the following two additions.** Finish the main Wabbajack installation and verify a new game before adding either. Placing their archives in Downloads does not automatically install them. The optional paths below have not passed a clean-install gameplay test; keep your working baseline or use a separate copied MO2 profile.

## Hedge Mage CBBE 3BA SMP patch

- File: `HDT-SMP Hedge Mage Armor Patch for CBBE 3BA.rar`
- [Original author tatururutia's post](https://www.patreon.com/tatururutia/posts/hdt-smp-hedge-158487969) · [original archive](https://drive.google.com/file/d/1kEG7BU-qM5UuOg_rO5eoR0EuQK6jmky6/view)
- 14,209,868 bytes; SHA-256 `730cb56e7fd26a847ea1958bc093c7ad9bbb8a8f0e2156098f9b53fe7f0fbf73`

**The small 3BA archive is not the full SMP armour.** It contains BodySlide project/shape files; the author's corresponding main SMP package and its requirements are also needed.

1. Complete the core install and test it without this addition.
2. Install the matching main SMP package and the 3BA patch through the included MO2 as separate mods. Do not overwrite collection folders by copying files into them.
3. ARVIKSO uses `Hedge Mage Armor - No Camp.esp`. Keep the compatible No Camp variant and its dependent integration plugin; do not substitute a differently named ESP.
4. Let the main SMP package overwrite the base armour, then let the 3BA patch overwrite the SMP package. Resolve any missing-master warnings before playing.
5. Open BodySlide **through the collection's MO2**. Build only the corresponding Hedge Mage outfit projects using your body preset, into a separate output mod with higher priority than the armour. Do not run a global build over the entire collection/default body.
6. Check the equipped armour and physics in motion. Back up custom mods and outputs before future Wabbajack updates.

The candidate also excludes the older generated Hedge Mage meshes that required the removed SMP XML. The base armour remains.

## XOXXOO3 tintmasks

- File: `tintmasks .zip` — there is a space before `.zip`.
- [Original inspected download link](https://drive.google.com/file/d/1ASUh_Yfn8fFVKlZQacT5rCxyClPKy517/view)
- 6,554,074 bytes; SHA-256 `f8d9eb16158ae70aa11efb1ceb5c893afd4c6b7925cc7727ff2606771039547a`

The original creator's publication page has not been independently confirmed for this guide. This link is not an ARVIKSO authorship or redistribution claim.

1. After the core works, install the archive as a separate mod through MO2.
2. Confirm its root contains `XOXXOO3.esp` and `Textures`, enable the mod and plugin, and check for missing masters.
3. Keep it enabled when using character presets that depend on its makeup entries. It is absent from the baseline package.

The authors retain rights to their work. Archives are not reuploaded here. Any later source approval does not retroactively add these mods to the existing package; follow each release's notes.
