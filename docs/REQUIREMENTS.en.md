# Hardware, downloads and storage

[Home](../README.md) · [Install](../INSTALLATION.en.md) · [Türkçe](REQUIREMENTS.md)

## Hardware planning

**These are provisional ARVIKSO planning targets, not measured minimum requirements or FPS guarantees.** A complete benchmark across different GPUs and a clean-install acceptance test have not been completed. VRAM capacity alone does not determine performance.

| Component | Low / 1920×1080 | Medium / 2560×1440 | High / 3440×1440 |
| --- | --- | --- | --- |
| CPU target | Modern desktop CPU, at least 6 cores / 12 threads, strong single-core performance | Prefer 8 cores / 16 threads with strong single-core performance | Prefer 8 cores / 16 threads with strong single-core performance; extra cores alone do not fix engine limits |
| RAM target | 32 GB | 48 GB preferred | 48–64 GB preferred |
| GPU planning target | RTX 40/50-series class; prefer **16 GB VRAM** | RTX 40/50-series class, **16 GB VRAM** | High-end RTX 40/50-series class; **16 GB is a starting target**, 20–24 GB provides more capacity margin |
| Storage | Installed collection on SSD | SSD; NVMe preferred | SSD; NVMe preferred |
| Operating system | Windows 11 x64 | Windows 11 x64 | Windows 11 x64 |

These are capacity/performance planning categories, not a claim that every card in a series performs equally. 8 GB and 12 GB cards do not have a validated performance profile for this collection. Low has not been proven to stay within 7–8 GB VRAM. 4K, laptop GPUs, Windows 10, Linux, GOG, Game Pass and VR have no validated ARVIKSO profile here.

Keep Windows virtual memory enabled; use system-managed paging on an SSD with spare space. A page file is not a replacement for GPU memory. Install the [official Microsoft Visual C++ x64 runtime](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist). For frame generation, check Windows **Settings → System → Display → Graphics → Default graphics settings → Hardware-accelerated GPU scheduling**, where available; restart after changing it. Use the collection's borderless/windowed setup.

### Rendering compatibility

The supplied option is **Theos Standard 0.6.5**. DLSS/DLAA require supported NVIDIA hardware. Frame generation and NR are separate features; an enabled toggle does not prove a feature is active on every GPU. Upstream documents experimental non-NVIDIA/XeFG paths, but **AMD/Intel compatibility has not been validated for the ARVIKSO package**. Do not infer support for the whole collection from a renderer's upstream feature list. See the [author's Standard renderer documentation](https://github.com/theosw/theosrenderpipeline/blob/main/package/STANDARD-README.md).

Keep the supplied renderer configuration for the first test. Do not stack another frame generator, enable a second CS frame-generation/Reflex path, or force overrides through GPU software. The collection's **Insert** binding differs from the upstream menu default. If a feature is unavailable, report the GPU, driver and feature status rather than installing an unrelated replacement into the collection.

## Storage

Measured from the **0.3.0.1 candidate** and its final manifest on 28 November 2026:

| Item | Decimal GB | GiB | Meaning |
| --- | ---: | ---: | --- |
| `.wabbajack` package | 18.52 | 17.25 | Exact file size: 18,524,057,061 bytes |
| Mod archives downloaded from external hosts | 274.46 | 255.61 | 3,816 selected archives; excludes existing Steam game sources |
| Package + mod archives | **292.98** | **272.86** | Expected payload with an empty mod-archive cache; excludes Steam game downloads, retries and future changes |
| Existing Steam game source files | 20.76 | 19.34 | 178 selected source files read locally; not an additional Wabbajack mod download |
| Installed collection | **about 450.31** | **about 419.38** | Manifest destinations plus sizes of 17 reconstructed BSA targets; an estimate until a clean install is measured |
| Wabbajack metadata “installed” total | 460.62 | 428.99 | Directive-size sum including temporary BSA members; not a measured final folder size |

GB uses 1,000,000,000 bytes; GiB uses 1,073,741,824 bytes. Windows often labels binary capacities as GB. The package contains recipes, delta patches and bundled support files, so it is much smaller than the eventual collection. The compiler's private patch cache is **not** another file users download.

The installed estimate excludes the separate Steam source installation, downloaded archives, the `.wabbajack` package, Windows/page-file growth, saves and future updates. The 17 recreated archives are estimated from their matched candidate targets; filesystem allocation and installer behaviour can alter the result. Installation peak usage is not yet measured.

| Drive arrangement | Free-space planning allowance |
| --- | --- |
| Everything on one SSD | **900 GiB free** for the collection workflow; leave room for Windows and future growth |
| Installation SSD + archive drive | **550 GiB free on SSD**, **350 GiB free on archive drive**; keep the package with the archives |

These allowances include working room and are not certified minimums. A nominal 1 TB drive has roughly 931 GiB before filesystem overhead and is often too tight if Windows, Steam and other applications already occupy it. Download archives can live on HDD, although installation checks/extraction take longer; actual MO2 mods and Stock Game stay on SSD.

## What is confirmed

Package creation, archive integrity, selected-copy SHA-256 and manifest analysis are complete. Fresh installation, first-launch acceptance, all language/quality combinations and multi-GPU benchmarks are **pending**. [Release status and checksum](RELEASE-STATUS.md).
