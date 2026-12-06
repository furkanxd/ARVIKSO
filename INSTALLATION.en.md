# ARVIKSO Beta 2 installation guide · 0.3.0.2

[Türkçe](INSTALLATION.md) · [Keyboard, mouse and controller](docs/CONTROLS.en.md) · [Manual downloads](docs/MANUAL-DOWNLOADS.en.md) · [Release status](docs/RELEASE-STATUS.md)

**BETA 0.3.0.1 is the current public download.** This guide covers 0.3.0.2. Beta 2 is undergoing clean-install and ENB checks. To install the previous release today, use the [0.3.0.1 package](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.1-beta) with its [matching guide](https://github.com/furkanxd/ARVIKSO/blob/2199f02c2dda0f87e28d247203571b64dd48fceb/INSTALLATION.en.md).

## 1. Prepare Skyrim and your drives

1. Install the Steam edition of Skyrim Special Edition in English on Windows. Verify the game through Steam. Launch it once, use **Creations** to download the Anniversary Upgrade content you own, then exit. The package references Steam source version **1.7.104.0**. Its separate **Stock Game** runs **1.6.1170.0**.
2. Keep your existing installation and saves. Choose three separate locations for Wabbajack, an empty Beta 2 install and the download archives. For example, use `D:\Wabbajack`, `D:\ARVIKSO-Beta2` and `E:\ARVIKSO-Downloads`. Use an SSD for the game and mods. Archives can live on an HDD, and Wabbajack can reuse an existing download folder. Choose an installation path outside Steam, Program Files and OneDrive.
3. The package is **27.84 GB**. Mod archives obtained separately from Steam total **283.61 GB**. Allow additional room for temporary files. [Storage plan](docs/REQUIREMENTS.en.md)

## 2. Prepare the archives and run Wabbajack

**Installing ENB 0.505.** Use the download button on the official release page to get `enbseries_skyrimse_v0505.zip`. Keep its original filename and place the unopened ZIP in your selected Wabbajack downloads folder before starting the installation. If the ENB download already stopped, rerun Wabbajack with the same install and downloads folders. [ENBSeries 0.505](https://enbdev.com/mod_tesskyrimse_v0505.htm).

All three graphics systems ship in one installation. Wabbajack needs this archive during installation even if you plan to play with Community Shaders. Original links, names and sizes for the remaining manual files are in the [download list](docs/MANUAL-DOWNLOADS.en.md).

1. Open [Wabbajack](https://www.wabbajack.org/) and sign in to Nexus. Beta 2 was compiled with **4.3.2.2**.
2. Once published, get `ARVIKSO-0.3.0.2-beta.wabbajack` from **0.3.0.2** on the [Releases page](https://github.com/furkanxd/ARVIKSO/releases). Select **Install from disk** in Wabbajack. GitHub’s **Code → Download ZIP** downloads the documentation.
3. For **Installation Location**, select the empty Beta 2 folder. For **Download Location**, select the folder that contains your archives. Complete any browser downloads Wabbajack requests. After an interruption, resume with the same package and both folders.
4. After Wabbajack reports success, open `ModOrganizer.exe` inside the new installation.

## 3. First launch in Mod Organizer 2

| Option | What to select |
| --- | --- |
| Profile | **KLASİK BAŞLANGIÇ** offers the Helgen intro or an in-game intro skip. This profile includes the Legacy of the Dragonborn museum. **UNBOUND (önerilen)** offers an alternate-start menu. |
| Language and screen | Choose Türkçe or English. Both profiles ship with **3440×1440 (21:9)** selected. For a 16:9 screen, switch to **1920×1080** or **2560×1440** before the first launch. |
| Renderer and appearance | The default is **Community Shaders + ARVIKSO Souls**. Vanta Core and EasySoft are the other CS looks. With **ENB**, select one of Cabbage, NAT III, Pi-CHO or Silent Horizons 2. **Bottled Shaders V2** is experimental. Switch renderers in the user-options section. |
| Quality and upscaling | **Orta / Medium** is the default. Low and High select the corresponding profile support files. Theos Standard **0.7.7** is selected; **0.7.5** is available. The baseline for supported hardware is **×2** frame generation and **one** Neural Rendering pass. |
| Input, camera and music | Choose keyboard/mouse or gamepad. SmoothCam and LORKHAN are the defaults. **Back ile Wheeler** is optional for gamepad users. |
| Player voice | Choose up to one DBVO voice per gender. Bella (EN) is the default female voice. Coverage depends on the dialogue provided by each voice pack. |
| Ready starts | All six optional test kits are off by default. Leave them off for a normal start. To use a kit, choose one and read its level, race, gender, background, trait and class in the MO2 row. |

MO2 manages automatic profile support, generated LOD and fixed patches. Keep Steam open, select **ARVIKSO - Full PBR (SKSE)** at the top right and click **Run**. Press **F11** in game for the hotkey reminder.

## 4. Saves, updates and troubleshooting

- In MO2 tools, open **ARVIKSO · Seçenekler / Options → Back up saves** and save the backup outside the installation. Use **Restore saves** in the new installation. Select the same profile and ready-start kit when returning to a character. Keep the original backup; older-save compatibility depends on the plugins and the state of the save.
- A ready-start kit with a save offers **Continue / Load**. A kit used for the first time offers **New Game**. If a character is missing, check the selected profile and kit first.
- **HUD off screen:** match the MO2 screen option to your display. **Missing archive:** compare Wabbajack’s requested filename and version to the download list. **Missing master:** check the chosen profile and automatic support options. For support, include the profile, renderer, package version and exact error text. [Discord](https://discord.gg/FXe6UX48ss)
- **Known visual issue:** eyebrows can appear incorrect with the Arcadia female character preset.
