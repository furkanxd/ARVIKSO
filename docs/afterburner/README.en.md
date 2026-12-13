# ARVIKSO performance overlay

[English](README.en.md) · [Türkçe](README.md)

[Download ARVIKSO OSD 1.0.0 ZIP](https://raw.githubusercontent.com/furkanxd/ARVIKSO/main/docs/afterburner/ARVIKSO-OSD-1.0.0.zip)

This optional on-screen display (OSD) reads CPU, GPU and memory sensors from MSI Afterburner. RivaTuner Statistics Server (RTSS) displays them in-game alongside FPS and frame time. The package contains portable **.ovl** layouts. Power and clock readings are for monitoring. Installation is the same for both ARVIKSO starting profiles.

![1080p and 1440p layouts shown with illustrative readings](layout-preview.png)

## 1. Choose your layout

Use the **height** of the game’s output resolution. For example, use the 1440p layout for 2560×1440, 3440×1440 and 5120×1440. Use the output resolution with DLSS or FSR enabled as well.

| Game output height | Example resolutions | Filename prefix |
| --- | --- | --- |
| Up to 800 pixels | 1280×720, 1366×768, 1280×800 | `ARVIKSO-720p` |
| 801–1000 | 1600×900 | `ARVIKSO-900p` |
| 1001–1240 | 1920×1080, 1920×1200, 2560×1080 | `ARVIKSO-1080p` |
| 1241–1680 | 2560×1440, 2560×1600, 3440×1440, 3840×1600, 5120×1440 | `ARVIKSO-1440p` |
| 1681–2000 | 3200×1800 | `ARVIKSO-1800p` |
| 2001–2460 | 3840×2160, 4096×2160, 5120×2160 | `ARVIKSO-2160p` |
| 2461–3600 | 5120×2880, 6016×3384 | `ARVIKSO-2880p` |
| 3601 and above | 7680×4320 | `ARVIKSO-4320p` |

Click **Info** in MSI Afterburner to identify the GPU running the game. GPU1 is common on a single-GPU system. With integrated graphics present, the discrete card may show up as GPU2. For example, use `ARVIKSO-1440p-GPU2.ovl` for 3440×1440 and GPU2. For other adapter indices, reassign the GPU entries in OverlayEditor’s **Data sources** menu. [MSI’s GPU numbering and monitoring guide](https://www.msi.com/index.php/blog/msi-afterburner-on-screen-display)

## 2. Set up Afterburner and RTSS

1. Download MSI Afterburner from MSI and leave **RivaTuner Statistics Server** selected in the installer. Open both applications once installation is complete. [Official MSI Afterburner download](https://www.msi.com/Landing/afterburner/graphics-cards)
2. Open **Settings → Monitoring** in Afterburner. In **Active hardware monitoring graphs**, enable CPU usage, CPU temperature and RAM usage. For the chosen GPU, enable usage, temperature, memory usage, core clock and power. The list shows the sensors available for your card.
3. When using OverlayEditor, leave **Show in On-Screen Display** unchecked for those entries to suppress duplicate legacy Afterburner text. Keep the monitoring entries enabled, then select **Apply → OK**.

## 3. Load the RTSS layout

1. Extract the ZIP. Copy your chosen **.ovl** file from `layouts` to `Plugins\Client\Overlays` inside your RTSS installation. The typical path is `C:\Program Files (x86)\RivaTuner Statistics Server\Plugins\Client\Overlays`. Windows may prompt for permission to copy to your RTSS folder.
2. Open **RivaTuner Statistics Server** from the system tray. Go to **Setup → Plugins**, tick **OverlayEditor.dll**, then double-click its name.
3. In OverlayEditor, select **Layouts → Load**, then open your copied file. Apply the layout’s master settings if prompted. The starting settings are **Raster 3D**, **Consolas** and **100% OSD zoom**. The layout draws a panel, so you can leave RTSS’s separate OSD background off. [RTSS layout loading reference](https://github.com/SpheralComa441/RTSS-Overlay/blob/main/docs/INSTALLATION.md)
4. In the main RTSS window, select **Add** and locate `Stock Game\SkyrimSE.exe` inside ARVIKSO. Set **Application detection level** to **Low** and turn on **On-Screen Display support**. Start with the upper-left corner in the position preview. An existing profile for MO2 can use **None** for detection.
5. Keep RTSS and Afterburner running in the background. Launch ARVIKSO through MO2 and SKSE as usual. Load a save or start a game to check FPS, frame time and hardware readings under load.

## 4. Toggle, move and read the overlay

- **Toggle.** Enable and open **HotkeyHandler.dll** under **RTSS → Setup → Plugins**. Assign an unused Skyrim key to **Toggle On-Screen Display**. You can also disable OSD support from the RTSS main window with the game closed.
- **Size and position.** Reload the closest layout after changing resolution. Use **OSD zoom** and the position preview for fine adjustments with the Skyrim profile selected. Choose a smaller layout for a narrow or portrait game window. Move the panel away from Skyrim notifications if needed.
- **Readings.** **FPS** and **FRAME** show the current frame rate and frame time. Frame-time spikes can help diagnose stutter. **VRAM** and **RAM** show video memory and system memory use in MB. **GPU PWR** shows watts if your GPU exposes that sensor. Compare the same scene and keep resolution and frame generation settings consistent.

## 5. Troubleshooting and removal

| Symptom | Check |
| --- | --- |
| The overlay is missing in-game | Verify the `SkyrimSE.exe` profile, OSD support, **Low** detection and the OverlayEditor checkbox. Then restart the game. |
| FPS is visible but hardware readings are blank | Keep Afterburner running and enable the sensors in **Monitoring**. Inspect **Data sources** in OverlayEditor. |
| GPU readings belong to the wrong card | Check the adapter number under Afterburner **Info** and load the other GPU variant for your resolution. |
| One metric stays blank | Check whether the corresponding sensor reports a value in Afterburner. You can hide its layer in OverlayEditor if your hardware provides no reading. |
| Two overlays appear | Clear **Show in On-Screen Display** for the relevant Afterburner metrics. Keep their monitoring checkmarks selected. |
| MO2 has a display issue | Use detection level **None** for `ModOrganizer.exe`. The Skyrim profile can retain OSD support. |

To remove the overlay, reload your previous layout or disable **OverlayEditor.dll**. You can then remove the copied ARVIKSO **.ovl** from the RTSS Overlays folder. The package works independently of game saves and mod installation.

The layout format, sensor mapping and estimated text bounds were checked for representative resolutions. In-game rendering and sensor availability depend on your configuration.
