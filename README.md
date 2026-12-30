# Stupid Cursor (Cat Cursor 3D Desktop) 🐾✨

Lightweight, portable **3D animated desktop cursor companion** for Windows inspired by [catcursor.space](https://www.catcursor.space/). Built with **C# (.NET Framework 4.8) + Microsoft Edge WebView2 + Three.js**, packaged under **0.6 MB** with zero installer required.

## ✨ Highlights

- **17 Rigged 3D Characters** with smooth skeletal animation, dynamic 3D floor shadow, and floor-contact physics:
  - **Cats & Pets:** Orange Tabby, Black Cat, Tuxedo, Calico, White Cat, Shiba Inu, Red Panda, Grey Rabbit
  - **Chiikawa Trio:** Chiikawa (`WA!!`), Hachiware (`NAA!`), Usagi (`YAHA!`)
  - **Special Chibi Heroes:**
    - **Thor** (`FOR ASGARD!`) — winged silver Asgardian helmet, flowing non-clipping crimson cape, walks when slow, **flies holding Mjolnir with lightning trails** when moving fast, **left-click throws Mjolnir**, **right-click throws Stormbreaker**, **left double-click unleashes Awakening Rune ⚡** (glowing runic circle, levitation, electrified body glow, lightning aura & shockwave release)
    - **Iron Man** (`REPULSOR!`) — metallic crimson & gold armor, glowing cyan LED eyes & Arc Reactor, walks when slow, **supersonic flight with dual 3D boot-jet thrusters** when moving fast, **fires cyan Repulsor plasma blast from matching left/right hand** on left/right click
    - **Captain America** (`AVENGERS!`) — winged blue helmet, vibranium star shield, walks when slow, **rides a 3D heavy cruiser motorcycle** with exhaust flames when moving fast, **throws spinning vibranium shield with the matching left/right hand** on left/right click
    - **Dr. Doom** (`DOOM!`) — riveted iron mask, open green hood, pleated flowing cape, **levitates with misty emerald-green ghostly trail** when moving fast, **casts occult hexagram dark-magic lightning blast** on click
    - **Spider-Man** (`THWIP!`) — walks when slow, **swings on silk web** when moving fast, raises hand & **shoots web** on click
    - **Draconia Malfoy** (`STUPEFY!`) — Nendoroid-style blonde hair, Slytherin uniform, walks when slow, **rides Nimbus broomstick** with stardust trail when moving fast, serious furrowed face & **wand spell blast** on click
- **Multi-Monitor Mixed-DPI Native Support** (`PerMonitorV2`) — accurate tracking across laptop (125%/150%) and external monitors (100%).
- **Anti-Obstruction UX:**
  - **Taskbar Pet mode** (walks along the bottom edge so it never covers text)
  - **Auto-fade near cursor** (smoothly fades to 22% opacity when your pointer approaches)
  - Adjustable size (`30% – 180%`), opacity (`25% – 100%`), follow distance, chubbiness, and **Hide from Screen Share** (`SetWindowDisplayAffinity`).
- **Live Music React (Windows Core Audio):** When music is playing and the mouse is idle, all 17 characters groove to the real-time speaker beat with **3 auto-detected moods**: **Sad/Ballad** (gentle melancholic sway 💧), **Happy/Pop** (bouncy dance ♪ ♫ ♬), and **Rock/EDM** (headbanging with spinning fire-dance rings 🔥 🎸). Zero mic/recording required.
- **Enterprise-Safe:** No keyboard hook (`WH_KEYBOARD_LL` removed). Uses official Win32 `RegisterHotKey` for `Ctrl + Shift + C` and `WH_MOUSE_LL` only for click/scroll reactions.

## 🚀 Quick Start (Windows)

1. Download [`dist/CatCursor3D-Windows-Portable.zip`](dist/CatCursor3D-Windows-Portable.zip) (~550 KB).
2. Extract anywhere and double-click **`CatCursor3D.exe`**.
3. Press **`Ctrl + Shift + C`** or click the system tray icon to customize characters, size, mode, and opacity.

> Full Vietnamese user guide: [`CONFLUENCE_GUIDE.md`](CONFLUENCE_GUIDE.md)

## 🛠️ Build from Source (Windows)

Requires Windows 10/11 with built-in `.NET Framework 4.8` (`csc.exe`) and the WebView2 managed/native DLLs (`Microsoft.Web.WebView2.Core.dll`, `Microsoft.Web.WebView2.WinForms.dll`, `WebView2Loader.dll`):

```powershell
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe `
  /target:winexe /platform:x64 /optimize+ `
  /out:CatCursor3D.exe `
  /r:System.Windows.Forms.dll `
  /r:System.Drawing.dll `
  /r:Microsoft.Web.WebView2.Core.dll `
  /r:Microsoft.Web.WebView2.WinForms.dll `
  CatCursorApp.cs
```

## 📁 Project Structure

- [`CatCursorApp.cs`](CatCursorApp.cs) — Native WinForms + WebView2 multi-monitor click-through overlay host & tray app
- [`CatCursor3D.exe.config`](CatCursor3D.exe.config) — `.NET 4.8` config enabling WebView2 DLL loading from extracted ZIPs
- [`cat-3d-engine.js`](cat-3d-engine.js) — Three.js 3D rigged character builder, procedural textures, animations & physics
- [`overlay.html`](overlay.html) & [`settings.html`](settings.html) — Transparent overlay canvas & settings dashboard
- [`vendor/three.module.js`](vendor/three.module.js) — Offline Three.js r169 bundle
- `demo-*.html` — Interactive multi-angle verification demos for characters
- [`dist/CatCursor3D-Windows-Portable.zip`](dist/CatCursor3D-Windows-Portable.zip) — Ready-to-run portable Windows build
