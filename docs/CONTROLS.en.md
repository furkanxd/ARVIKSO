# F11, keyboard and mouse setup

[Home](../README.md) · [Install](../INSTALLATION.en.md) · [Türkçe](CONTROLS.md)

![ARVIKSO English hotkey guide](../assets/arvikso-f11-hotkeys-en.png)

This is a readable **diagram based on the supplied F11 labels**, not a game screenshot. Open the actual in-game reminder with **F11**. It represents keyboard/mouse controls, not a separate controller layout. F11 and Right Alt configuration were checked in files; not every action has been individually playtested. Your own MCM/input changes may not update the reminder automatically.

## Put target lock on a mouse side button

**Right Alt / AltGr locks onto the nearest target. Left Alt dodges.**

1. Open your mouse manufacturer's software (for example G HUB, Synapse or GG).
2. Select a Skyrim application profile. For automatic detection, use the collection's `Stock Game\SkyrimSE.exe`, not a different Steam executable.
3. Pick an unused side button. The supplied map uses **Mouse4 for power attack** and **Mouse6 for walk/run**; vendor numbering can differ.
4. Prefer a direct **Keyboard / Key → Right Alt** assignment.
5. If macro recording is the only option, record **Right Alt press → Right Alt release**, once. Disable repeat, turbo and toggle-hold. Do not omit release.
6. Save and activate the profile. First test physical Right Alt with a target present, then the mouse button in the same situation.
7. If only the mouse fails, correct its profile/key mapping. Also inspect **MCM → True Directional Movement → target lock key**.

Some Turkish keyboard software records AltGr as Ctrl+Alt. Use an explicit Right Alt key assignment where possible; do not substitute a Ctrl+Alt macro. Punctuation and console keys occupy different physical positions across keyboard layouts.

## Rendering controls

| Key | Collection action |
| --- | --- |
| Insert | Theos DLSS / frame-generation menu |
| Page Up / Page Down | Neural Rendering on / off |
| Home / Shift+Enter | Community Shaders menu |
| F8 | KreatE menu |
| F12 | Photo mode |

These are ARVIKSO bindings and may differ from upstream defaults. DLSS, frame generation and NR are separate features; support depends on GPU and driver. Keep the baseline for the first launch and change one option at a time.

## Complete keyboard/mouse reference

| Key | Action |
| --- | --- |
| W / A / S / D | Forward / left / backward / right |
| Left Shift | Sprint (hold) |
| Left Ctrl | Sneak |
| Left Alt | Dodge |
| Right Alt / AltGr | Lock nearest target |
| Right Shift | Alternate interaction |
| Right Ctrl | Minimap zoom + wheel |
| Space | Jump |
| Caps Lock / Mouse6 | Walk / run |
| - | Auto-walk |
| Left mouse / Right mouse | Right hand / left hand |
| Mouse4 | Power attack |
| E / Shift+E | Interact / inspect |
| R | Draw / sheath |
| Q | Favourite wheel; F in wheel opens favourites |
| F | Camera perspective |
| Tab | Main menu |
| Esc | System menu |
| I / J / M / P | Inventory / journal / world map / spells |
| N | Character menu |
| L / Y | Local map toggle / minimap toggle |
| Z | Power / shout |
| T | Wait |
| U | Swap shoulder |
| G | Command team |
| H | Horse management |
| K | Helmet mode |
| B | Apply poison to weapon |
| C / V / X | Enchanting potion / strength potion / health potion (supplied labels) |
| 1–8 | Favourites 1–8 |
| / | Skill tree |
| [ position / ] position | Add item / Modex menu |
| Console position (~ on some layouts) | Console |
| O | Shift + OAR (supplied label) |
| End | Read books |
| F4 | Summon followers |
| F5 / F9 | Quicksave / quickload |
| F6 / F7 | IED menu / MCM-SKSE |
| F10 | Reset physics |
| F11 | Hotkey reminder |
| Scroll Lock | Toggle STB indicators |

The potion and OAR rows preserve the meaning of existing reminder labels. For an action that differs in play, check its MCM binding rather than assuming this diagram changes game settings.
