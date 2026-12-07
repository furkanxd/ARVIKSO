# ARVIKSO Beta 2 installation guide · 0.3.0.2

[Bow and Compass 1.0.0 for Beta 2](https://github.com/furkanxd/ARVIKSO/blob/main/docs/BETA2-BOW-COMPASS.md) · Directional bow dodge and custom waypoint distance.

[Türkçe](INSTALLATION.md) · [Keyboard, mouse and controller](docs/CONTROLS.en.md) · [Manual downloads](docs/MANUAL-DOWNLOADS.en.md) · [Release status](docs/RELEASE-STATUS.md)

**[ARVIKSO Beta 2 · 0.3.0.2 · İndir / Download](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.2-beta)**. A player completed a clean installation of Beta 2 and verified switching between all MO2 user options. [Kurulum ve ENB kontrolü / Installation and ENB checks](docs/RELEASE-STATUS.md).

> [!IMPORTANT]
> [Download NPC Face Hotfix 1.1 (ZIP)](https://github.com/furkanxd/ARVIKSO/releases/download/v0.3.0.2-beta/ARVIKSO-Beta2-0.3.0.2-NPC-Faces-Hotfix-1.1.zip) — After installation, complete step 3 before launching Skyrim.

## 1. Prepare Skyrim and your drives

1. Install the Steam edition of Skyrim Special Edition in English on Windows. Verify the game through Steam. Launch it once, use **Creations** to download the Anniversary Upgrade content you own, then exit. The package references Steam source version **1.7.104.0**. Its separate **Stock Game** runs **1.6.1170.0**.
2. Keep your existing installation and saves. Choose three separate locations for Wabbajack, an empty Beta 2 install and the download archives. For example, use `D:\Wabbajack`, `D:\ARVIKSO-Beta2` and `E:\ARVIKSO-Downloads`. Use an SSD for the game and mods. Archives can live on an HDD, and Wabbajack can reuse an existing download folder. Choose an installation path outside Steam, Program Files and OneDrive.
3. The package is **27.84 GB**. Mod archives obtained separately from Steam total **283.61 GB**. Allow additional room for temporary files. [Storage plan](docs/REQUIREMENTS.en.md)

## 2. Prepare the archives and run Wabbajack

**ENB 0.505 · If the last archive stalls**

1. If **Preflight → Automated downloads** stops at `enbseries_skyrimse_v0505.zip`, choose **Download by hand**, then **Open page** in the **Manual download** screen. Your browser may start the download immediately.
2. If the browser pauses only because of an insecure connection or an uncommon download, check that the source is **enbdev.com** and the filename matches exactly. You can choose **Keep / Download anyway** for this file. Stop if malware is detected.
3. Leave the unopened ZIP in the **Downloads** folder Wabbajack says it is watching. Wabbajack picks it up, verifies the contents and continues. If you saved it elsewhere, choose **I downloaded it elsewhere** and select the ZIP. If it fails to match, download it again from the [official 0.505 page](https://enbdev.com/mod_tesskyrimse_v0505.htm). The expected size is **3,363,815 bytes**. The [manual downloads table](docs/MANUAL-DOWNLOADS.en.md) lists its SHA-256.

All three graphics systems ship in one installation. Wabbajack needs this archive during installation even if you plan to play with Community Shaders. Original links, names and sizes for the remaining manual files are in the [download list](docs/MANUAL-DOWNLOADS.en.md).

1. Open [Wabbajack](https://www.wabbajack.org/) and sign in to Nexus. Beta 2 was compiled with **4.3.2.2**.
2. In **Browse lists**, enable **Non-featured** and **NSFW**, search for **ARVIKSO**, then choose **0.3.0.2 → Download & Install**. You can also open the [.wabbajack package from the release page](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.2-beta) using **Install from disk**.
3. For **Installation Location**, select the empty Beta 2 folder. For **Download Location**, select the folder that contains your archives. Complete any browser downloads Wabbajack requests. After an interruption, resume with the same package and both folders.
4. After Wabbajack reports success, open `ModOrganizer.exe` inside the new installation.

## 3. First launch in Mod Organizer 2

### Install the NPC face hotfix before playing

1. [Download NPC Face Hotfix 1.1 (ZIP)](https://github.com/furkanxd/ARVIKSO/releases/download/v0.3.0.2-beta/ARVIKSO-Beta2-0.3.0.2-NPC-Faces-Hotfix-1.1.zip). After Wabbajack finishes, close Skyrim. In MO2, select **Install a new mod from an archive** and choose the ZIP.
2. Enable the mod in the left pane and `ARVIKSO - Beta 2 NPC Faces.esp` in **Plugins** on the right. In the stock Beta 2 order, place it immediately above `DynDOLOD.esp`.
3. If you play both Classic and UNBOUND, enable it in each profile. If you installed the earlier 1.0 three-face Whiterun hotfix, disable it and use 1.1. You can continue your existing save.

The patch matches the head parts in 76 NPC records to the installed face meshes. Both profiles passed file-level checks. In-game visual confirmation is pending. Bothela’s race conflict remains open. [Full NPC list](docs/BETA2-NPC-FACES.txt).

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
