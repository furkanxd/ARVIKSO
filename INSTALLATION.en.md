# ARVIKSO — complete installation guide

**English** · [Türkçe](INSTALLATION.md) · [Home](README.md) · [Discord support](https://discord.gg/FXe6UX48ss)

**BETA 0.3.0.1 — 28 November 2026.** [Download the beta](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.1-beta). The existing package is published unchanged after archive and hash verification. **A clean installation and in-game acceptance test have NOT been completed.** This is an early tester release, not a verified stable release. Install into a separate empty folder; keep your existing collection and saves. See [release status](docs/RELEASE-STATUS.md).

## 1. What you are installing

ARVIKSO is a Skyrim Special Edition Wabbajack collection with Full PBR, Community Shaders, Turkish/English language choices, classic Helgen and Unbound starts, three quality presets and an ARVIKSO Souls visual preset. Wabbajack downloads the required source archives and builds a separate Mod Organizer 2 (MO2) installation. A `.wabbajack` file is the installation recipe, patches and bundled support files, **not the complete game or all mod downloads**.

Some included content is adult-oriented. Use the release's content information and your preferred body options before starting a character.

## 2. Check the requirements first

- **Windows 11, 64-bit** is the documented target. Other operating systems have not been validated for this collection.
- Own **Steam Skyrim Special Edition and the Anniversary Upgrade**. Download the owned Anniversary/Creation Club content. The four free Creations alone are not the intended source set. Buying unrelated paid Creations is not required.
- The final manifest records Steam **source version 1.7.104.0**. ARVIKSO's separate **Stock Game runtime is 1.6.1170.0**. These are different roles: do not manually downgrade Steam or replace the collection executable to make the numbers match. Required file hashes must match. GOG, Game Pass and Skyrim VR are not validated.
- Have a Nexus Mods account. Premium is optional; a free account requires more manual download interaction. Other hosts may require their own sign-in or have quotas.
- Read the [hardware and disk plan](docs/REQUIREMENTS.en.md). The GPU recommendations are planning estimates, not benchmarked minimums or promised FPS.
- Install the [Microsoft Visual C++ x64 runtime](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist) if missing. Keep a compatible graphics driver. Leave the Windows page file system-managed and allow room for it.

## 3. Create three separate folders

Example with one SSD:

```text
D:\Wabbajack             application
D:\ARVIKSO               empty installation destination
D:\ARVIKSO-Downloads     downloaded .7z / .zip / .rar archives
```

Example with an SSD and a second drive:

```text
D:\Wabbajack             SSD
D:\ARVIKSO               SSD: MO2, mods and Stock Game
E:\ARVIKSO-Downloads     second drive: archives
```

Use your own drive letters. Create the folders in File Explorer. The installation and download folders must be different. Keep them outside Desktop, Documents, OneDrive, Windows Downloads, Program Files, the Steam game folder and any existing modlist. Do not install inside the Wabbajack application folder. See [Wabbajack's folder rules](https://wiki.wabbajack.org/user_documentation/Installing%20a%20Modlist.html).

**Downloads in this guide means the folder you select as `Download Location`, not your browser's default Downloads folder.** A second HDD can hold archives, but extraction will be slower; the installed game files should stay on SSD.

Plan **900 GiB free** if everything is on one drive, or **550 GiB on the installation SSD + 350 GiB on the archive drive**. These are conservative planning allowances, including temporary work; they are not measured installation peaks. Keep additional space for Windows, the page file, saves and future updates. [Exact package/source sizes and the estimated installed size](docs/REQUIREMENTS.en.md#storage).

## 4. Prepare the Steam source game

1. Back up any saves or personal settings you want to keep. Do not import old saves into the first ARVIKSO test.
2. In Steam, open Skyrim Special Edition **Properties → Language → English**. The collection's language is selected separately later.
3. If another mod manager deployed files into this Steam game, undo that deployment in that manager. Do not overwrite another modlist.
4. Verify the Steam game's files. Steam verification may leave manually added ENB, ReShade or SKSE files behind. If needed, preserve the old installation separately and create a clean Steam source. Do not delete personal saves or unrelated folders.
5. Launch Skyrim once through Steam, allow the launcher to create settings, and reach the main menu.
6. Download your owned Anniversary/Creation Club content through **Creations**. Let it finish, then close Skyrim and its launcher.
7. Keep this source available for Wabbajack. After installation, play through ARVIKSO's MO2, not Steam's Play button.

**Checkpoint:** You can launch the clean source game, the required owned content is downloaded, and the game is closed.

## 5. Prepare Wabbajack and manual downloads

1. Get Wabbajack from [its official website](https://www.wabbajack.org/) and run it from your application folder. This beta was compiled with **4.3.2.1**; follow its release notes.
2. Sign in to Nexus Mods through Wabbajack. Never post passwords, API keys or account tokens in support messages.
3. Read [manual downloads](docs/MANUAL-DOWNLOADS.en.md). The final manifest selects **three Google Drive archives**: BDOR Hairs 0.23, FacePartMod 0.6b and Nord Steelheart 3BA. Prepare the exact files using the original links and checksums.
4. Leave archives compressed. Move finished downloads to your chosen `Download Location`. Do not unpack, repack or substitute a similarly named version. A `.part` or `.crdownload` file is not finished.
5. Other selected non-Nexus sources are listed in the [final external-source table](docs/SELECTED-SOURCES.md). It is a lookup table, not a demand to download every file manually.

Hedge Mage 3BA SMP and XOXXOO3 tintmasks are **optional post-install additions excluded from this beta**. They are not prerequisites for the main installation. Putting them in Downloads will not install them. [Optional add-on instructions](docs/POST-INSTALL-ADDONS.en.md).

## 6. Install the released package

Use the download button in the [beta release](https://github.com/furkanxd/ARVIKSO/releases/tag/v0.3.0.1-beta). It opens Wabbajack's official browser downloader: use Chrome or Edge, choose where to save the package, and keep the tab open until the download finishes. Gallery approval is not required for **Install from disk**.

1. Read the release notes and obtain the matching `.wabbajack` file through the official release link. GitHub's **Code → Download ZIP** downloads this documentation repository, not ARVIKSO.
2. Open Wabbajack → **Install from disk** → choose that file in **Target Modlist**. Once the gallery listing is available, you can select the same version there instead.
3. Set **Installation Location** to your empty ARVIKSO folder.
4. Set **Download Location** to the folder holding your prepared archives.
5. Start installation. Complete prompted downloads; keep the computer awake and the connection available.
6. Wait for downloading, verification, extraction, patching and installation to finish. Do not move active folders between drives. A percentage does not reliably predict time remaining.
7. Continue only after Wabbajack reports success. On failure, keep the package, downloaded archives and destination. Fix the specific error and rerun with the **same package and same paths**; do not erase all progress.

**Checkpoint:** Wabbajack reports a successful installation and `ModOrganizer.exe` is present in the destination.

## 7. Make your choices in the included MO2

Open the collection's own `ModOrganizer.exe`. Do not use a global MO2 instance or an old shortcut. Some option names remain Turkish; these translations identify the actual controls.

| Choice | Where and what to select |
| --- | --- |
| Starting profile | Top-left **UNBOUND (önerilen)** = recommended alternate start; **KLASİK BAŞLANGIÇ** = classic Helgen. Start a new character for the selected profile. |
| Screen | Left pane, **Ekran — Birini seç** = Screen — select one. Enable exactly one: **16x9 1920x1080**, **16x9 2560x1440**, or **21x9 3440x1440**. The source default is ultrawide; change it before launch if necessary. |
| Quality | **Araçlar / Tools → ARVIKSO · Grafik kalitesi / Quality**. **Düşük** = Low, **Orta** = Medium, **Yüksek** = High. Select one while the game is closed. |
| Language | **Tools → ARVIKSO · Dil / Language → English** or Türkçe. Use the tool so it synchronizes the language files and settings. Never enable both language layers. |
| Visual look | **Tools → ARVIKSO · Seçenekler / Options → Görünüm / Visual look**. Choose Vanta Core, EasySoft or Arvikso Souls. Look and quality are separate choices. |
| Camera | **Options → Kamera / Camera**. Select CINEMACAM or SmoothCam; let the option tool pair supporting entries. |
| Input | **Klavye ve Fare** = keyboard/mouse; **Oyun Kolu** = gamepad. The Back/Wheeler option belongs to gamepad controls. |
| Music | Choose one offered music option: Skyrim classics, The Sound of Skyrim, or LORKHAN. |

Low uses its own Low LOD, with gameplay depth of field disabled. Medium and High have separate LOD outputs. The source quality choices retain Theos/NR/frame generation; Low is **not a promise of 7–8 GB VRAM**. Select quality before the first new game. Changing generated LOD on an existing save requires the [DynDOLOD update procedure](https://dyndolod.info/Help/Updating) and release-specific guidance.

Profiles have separate saves and INIs. Do not convert an existing character between starting profiles. Keep the supplied mod/plugin order. Normal installation does not require LOOT sorting, a global BodySlide build, Pandora, PGPatcher, TexGen or DynDOLOD generation.

## 8. First launch and a safe first save

1. Keep Steam open. In MO2's top-right executable list choose **ARVIKSO - Full PBR (SKSE)** and click **Run / Çalıştır**.
2. The first launch may spend time compiling shaders and initializing mods. Avoid repeated restarts while those tasks are progressing.
3. Start **New Game**. Do not test first with a vanilla save or a save from another list.
4. In Unbound, finish the presented setup choices. In classic Helgen, allow the opening scene to hand over control. The intro hides the HUD intentionally; dialogue and general subtitles are intended to stay visible. Do not use the console `tm` command.
5. Confirm class/trait/setup screens one at a time. Wait for each to close; do not stack inventory, MCM and selection screens. Exact timing is not yet certified by a clean-install playthrough.
6. After control is available and initialization settles, create a **new manual save** in a safe place. Try a short walk, an interior/exterior transition, save and reload.

## 9. F11 and the mouse side button

Press **F11** for the in-game hotkey reminder. [English diagram and complete controls](docs/CONTROLS.en.md).

- **Right Alt / AltGr:** lock onto the nearest target. **Left Alt:** dodge.
- In your mouse software select a Skyrim profile targeting the collection's `Stock Game\SkyrimSE.exe`. Choose an unused side button and assign **Right Alt**.
- If the software only offers macro recording, record **Right Alt down → Right Alt up**, once. No turbo, repeat or toggle-hold. Prefer a direct Right Alt assignment over `Ctrl+Alt`.
- Test the physical keyboard key first, then the mouse button. Mouse4 is already power attack and Mouse6 walk/run in the supplied map; button numbering can differ between vendors.
- **Insert** opens ARVIKSO's Theos menu; **Page Up/Page Down** toggle NR; **Home / Shift+Enter** open Community Shaders. These are the collection bindings, which can differ from upstream defaults.

## 10. If something goes wrong

| Symptom | What to do first |
| --- | --- |
| Archive requested again | Verify the selected Downloads folder, complete download and exact version/hash. Do not rename another version to imitate it. |
| Google Drive quota / unavailable source | Use the original publisher's page; wait for quota recovery or an officially matching alternative. Keep completed downloads. |
| Missing game/Creation file | Check the exact filename, Steam English language, owned Anniversary downloads and source version. Do not copy random game files from elsewhere. |
| Incomplete generated quality | Re-select the intended quality and repair using the same released package. Do not disable the warning to conceal missing files. |
| `No module named DDS` in MO2 | Repair the packaged files. Installing random system Python packages is not the intended fix. |
| Unmodded game | Launch the included MO2 and its ARVIKSO SKSE entry, not Steam Play. |
| Mis-sized text or shifted HUD | Match the screen preset to the actual resolution/aspect ratio. Upscaling resolution and native UI resolution are different. |
| Severe stutter or VRAM pressure | Start with Low and a supported screen preset. Check background GPU loads. Do not add another upscaler/frame-generation layer. Report resolution, preset, GPU/VRAM and the scene. |
| Black screen, missing master, persistent crash | Stop adding changes. Record the exact error, package version and last action; seek support. Do not mass-disable plugins or re-sort the list. |

[Discord](https://discord.gg/FXe6UX48ss) accepts Turkish and English. For support provide the collection version, profile, language, quality, resolution, GPU/VRAM, RAM, last successful step and relevant error excerpt. **Redact Windows usernames, personal paths, tokens and account identifiers.** Do not upload entire personal log folders, saves or screenshots without reviewing them.

## 11. Updates, saves and uninstalling

Read each version's release notes. Back up your saves and custom additions first; keep downloads so matching archives can be reused. Do not assume custom edits survive an update. A release may require a new game. Do not update individual mods independently during the baseline test.

To remove the collection later, close it, back up wanted saves, and remove only its own installation folder. Download archives can be retained for reinstalling. Do not delete Steam or shared downloads used by another list.

## Final checklist

- [ ] Wabbajack completed successfully.
- [ ] Correct MO2, new-game profile, screen, one language and one quality selected.
- [ ] No missing-mod or missing-master errors.
- [ ] ARVIKSO SKSE starts; new-game setup screens complete.
- [ ] F11 and subtitles work; keyboard and mouse target lock checked.
- [ ] Interior/exterior transition, manual save and reload tested.

Package verification and this guide do not replace those checks. See [current release status](docs/RELEASE-STATUS.md).
