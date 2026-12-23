# ARVIKSO · Final Beta · 0.3.0.3 · Installation

[Wabbajack · 15 GB](https://build.wabbajack.org/authored_files/download/ARVIKSO-0.3.0.3-beta.wabbajack_50dbfcdf-542b-4038-90a4-dd19f1f4db3b) · [TR](INSTALLATION.md) · [EN](INSTALLATION.en.md) · [Discord](https://discord.gg/FXe6UX48ss) · [Patches and setup](docs/beta-3/PATCHES.md)

## Does the 15 GB Wabbajack download keep stopping?

**ARVIKSO Resume v2** is a Windows tool for the Final Beta 3 main package only. Use it if the download stops partway through, for example at 7 GB. Skip this section if you already have the complete package. The tool cannot download individual Nexus mods.

**[Download the ZIP from GitHub](https://github.com/furkanxd/ARVIKSO/raw/refs/heads/main/docs/beta-3/indirme/ARVIKSO-Resume-0.3.0.3-v2.zip)** · [Nexus Mods file status](https://www.nexusmods.com/skyrimspecialedition/mods/203590?tab=files#file-expander-header-864003) · [Discord guide 09](https://discord.com/channels/1571837767162400768/1584209954712199230/1585301733079257290)

1. **Choose one download source.** If **Optional Files → Manual download** is missing for this file on Nexus, the Nexus download is unavailable. Create an empty folder such as `D:\ARVIKSO-Indir` outside the game and installation folders on a local NTFS or exFAT drive. Allow **16 GB of free space** for the main file alone.
2. **Right-click the ZIP → Extract All.** Keep the four files together in that folder. Do not install this ZIP in MO2.
3. **Starting fresh?** Double-click `ARVIKSO-Indir.cmd`. **Already have a partial file?** Stop the previous download and close the app using it. Drag the partial file from the same version onto the CMD without renaming it. The tool reuses only the parts it can verify.
4. **To resume**, keep `.arvikso.partial` and run the same CMD in the same folder. The counter may start at zero while it checks saved parts.
5. Wait for **DOGRULANDI / VERIFIED**. In Wabbajack, choose **Install from disk** and select `ARVIKSO-0.3.0.3-beta.wabbajack`. Allow additional space for installation and mod archives.

[Counter details and troubleshooting](docs/beta-3/indirme/#english)

**A community member reported a successful clean installation and launched the game without issues.**


**Starting out**  
 Follow the Helgen story in Classic or choose your own start in UNBOUND. Create a character or try one of 11 optional starter kits. No kit is selected by default.

1. Back up your saves. We recommend a new game. Do not carry over patches made for previous betas.
2. Prepare Skyrim Special Edition on Steam with the required Anniversary Upgrade content. If you downloaded the package in your browser or with ARVIKSO Resume, use **Install from disk** in [Wabbajack](https://www.wabbajack.org/) and select the `.wabbajack` file. To install from the gallery, search for **ARVIKSO** under **Browse lists → Skyrim Special Edition**. Enable **Non-featured** and **NSFW** if needed. Check that you selected version **0.3.0.3**.
3. Choose a short, empty installation path separate from earlier versions. Keep your downloads outside that folder. For a [Rare Curios mismatch](#rare-curios-file-mismatch), follow the steps below. When installation finishes, run **ARVIKSO** from the included MO2.
4. Choose your language, profile and display in the launcher. Defaults are Turkish, 1920×1080, Medium, Community Shaders, VANTA Core and Bella. High LOD is separate from the base package.
5. After clicking **Start Skyrim**, wait for the ARVIKSO splash screen. Do not Alt+Tab or click MO2 during this step. The first launch may take longer while caches refresh. In game, F11 opens the key guide and F6 opens the outfit preview.

**ENB only**  
 Close MO2 and the game. Download the official 0.505 archive from the source listed in `mods/ARVIKSO - ENB - ENBSeries Core/ARVIKSO-ENB.txt` and follow that file’s instructions. Community Shaders and Bottled Shaders do not need this step.

### Rare Curios file mismatch

If Wabbajack shows **“2 game files don’t match”** under **Preflight → Game files**, check the names first. These steps apply only to the two files below. Creations and Steam can supply different copies even when the game versions match. ARVIKSO 0.3.0.3 expects the Steam copies.

- `ccBGSSSE037-Curios.bsa`
- `ccBGSSSE037-Curios.esl`

1. Close Skyrim, MO2 and Wabbajack. Back up any manual changes to your Steam game files.
2. In your Steam library, right-click **Skyrim Special Edition**. Select **Properties → Installed Files → [Verify integrity of game files](https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB)**. Wait for downloads to finish and check Wabbajack again. If the error is gone, continue the installation.
3. **If the same two files still fail**, close Wabbajack. In Steam, select **Installed Files → Browse** and open the game’s `Data` folder. Move only those two files to an empty backup folder outside both the game and the modlist. **Verify the game files again in Steam.** Check that Steam has downloaded both files back into `Data`.
4. Leave Rare Curios as supplied by Steam. Do not download it again from the in-game Creations menu. Reopen Wabbajack and reuse your installation and download folders. **Leave Stock Game and Downloads untouched.** If the issue persists, post a redacted screenshot of **Game files** in [technical support](https://discord.com/channels/1571837767162400768/1575438296643805254).

Include your profile, language, settings and last action in bug reports. Redact personal information from logs.


[F11](docs/CONTROLS.en.md) · [ENB](docs/MANUAL-DOWNLOADS.en.md) · [GB](docs/REQUIREMENTS.en.md) · [SSS / FAQ](docs/beta-3/FAQ.md) · [Mod list](docs/beta-3/catalog/README.md)
