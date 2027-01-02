<p align="center">
  <a href="https://gerbzz.github.io/PhotoStrike/"><strong>PhotoStrike website</strong></a>
  &nbsp; · &nbsp; <a href="https://github.com/Gerbzz/PhotoStrike/releases/latest">Windows download</a>
  &nbsp; · &nbsp; <a href="https://gerbzz.github.io/PhotoStrike/#ch-timeline">Gallery</a>
</p>

<p align="center">
  <a href="https://gerbzz.github.io/PhotoStrike/"><img src="docs/branding/PhotoStrike.webp" alt="PhotoStrike logo" width="144" height="144" /></a>
</p>

<h1 align="center">PhotoStrike</h1>

<p align="center">
  <strong>Build an image, layer by layer.</strong> A native Rust desktop workspace for raster images, non-destructive adjustments, and editable <code>.pstrike</code> documents.
</p>

<p align="center">
  Native Rust (egui + wgpu) &nbsp; · &nbsp; Windows x64 &nbsp; · &nbsp; <a href="LICENSE-MIT">MIT</a> / <a href="LICENSE-APACHE">Apache-2.0</a> &nbsp; · &nbsp; <a href="https://github.com/Gerbzz/PhotoStrike/actions/workflows/release-windows.yml">Windows builds</a> &nbsp; · &nbsp; <a href="SOURCE_SCOPE.md">Source scope &amp; attribution</a>
</p>

<p align="center">
  <a href="https://gerbzz.github.io/PhotoStrike/"><img src="docs/assets/photostrike-layers.png" width="100%" alt="PhotoStrike on Windows showing coastal-study.pstrike with two editable type layers above the Background layer" /></a>
</p>

<p align="center">
  <img src="docs/assets/photostrike-overview.svg" alt="Build non-destructive layers, refine tones with live adjustments, and export flat images or editable .pstrike masters." width="100%" />
</p>

## Quick Start

1. Download [`PhotoStrike-windows-x64.zip`](https://github.com/Gerbzz/PhotoStrike/releases/latest) from GitHub Releases and extract it anywhere on Windows x64.
2. Launch **`photostrike.exe`** for the desktop workspace (or run **`photocraft-cli.exe`** from PowerShell for headless conversion and batch tasks).
3. Open a PNG, JPEG, WebP, TIFF, PSD/PSB, HEIC, or camera RAW image, build changes on non-destructive layers and masks, keep an editable **`.pstrike`** master (`.pcraft` bundles remain directly readable and writable), and export flat deliverables whenever you need to share.
4. Keep **`portable.txt`** next to `photostrike.exe` to store preferences and crash recovery inside **`PhotoStrikeData`**, or remove it to use isolated per-user folders (`%APPDATA%\PhotoStrike` and `%LOCALAPPDATA%\PhotoStrike\Recovery`).

> Verify any downloaded ZIP in PowerShell with `Get-FileHash .\PhotoStrike-windows-x64.zip -Algorithm SHA256` and compare against `SHA256SUMS.txt` or `build-manifest.json` attached to the same release. Upstream auto-update checks are disabled in source.

## Inside the workspace

Press **F1** for [your first edit](docs/first-edit.md). Follow the sample picture through a brightness adjustment, a layered save and a PNG export. You can also [preview the workspace at 1280 × 720](docs/screenshots/photostrike-compact-dark.png).

<details>
<summary>Tools in the toolbar and its flyouts</summary>

<h4>🧰 72 tools</h4>
Move · Artboard · Rectangular and Elliptical Marquee · Single Row Marquee · Single Column Marquee · Selection Brush · Lasso · Polygonal Lasso · Magnetic Lasso · Object Selection · Quick Selection · Magic Wand · Crop · Perspective Crop · Slice · Slice Select · Frame · Eyedropper · Color Sampler · Ruler · Note · Count · Remove · Spot Healing Brush · Healing Brush · Patch · Content-Aware Move · Red Eye · Brush · Pencil · Mixer Brush · Color Replacement · Clone Stamp · Pattern Stamp · History Brush · Art History Brush · Eraser · Background Eraser · Magic Eraser · Gradient · Paint Bucket · Outline Fill · Blur · Sharpen · Smudge · Adjustment Brush · Dodge · Burn · Sponge · Pen · Freeform Pen · Curvature Pen · Add Anchor Point · Delete Anchor Point · Convert Point · Horizontal and Vertical Type · Horizontal and Vertical Type Mask · Path Selection · Direct Selection · Rectangle · Ellipse · Triangle · Polygon · Star · Line · Custom Shape · Hand · Rotate View · Zoom

</details>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/assets/photostrike-workspace.png"><img src="docs/assets/photostrike-workspace.png" width="100%" alt="PhotoStrike Windows workspace with Brush options, Color picker, Canvas properties, and Background layer" /></a>
      <br/><strong>Single-window raster canvas</strong><br/>
      Brush controls, color picker, canvas properties, and the layer stack share one native egui + wgpu window on Windows.
    </td>
    <td width="50%" valign="top">
      <a href="docs/assets/photostrike-adjustments.png"><img src="docs/assets/photostrike-adjustments.png" width="100%" alt="PhotoStrike Windows workspace showing a Brightness/Contrast adjustment layer and layer mask above editable type layers" /></a>
      <br/><strong>Non-destructive adjustments &amp; masks</strong><br/>
      Stack live adjustment layers with editable layer masks, density, and feather sliders without baking underlying artwork.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/assets/photostrike-curves.jpg"><img src="docs/assets/photostrike-curves.jpg" width="100%" alt="Engine preview on Hokusai Great Wave showing Curves adjustment with live histogram, Vibrance, type layers, and Drop Shadow" /></a>
      <br/><strong>Curves, histograms &amp; compositing</strong><br/>
      Shape per-channel tone curves against live histograms alongside Vibrance, vector cards, and non-destructive effects.
    </td>
    <td width="50%" valign="top">
      <a href="docs/assets/photostrike-styles.jpg"><img src="docs/assets/photostrike-styles.jpg" width="100%" alt="Engine preview on Apollo 8 Earthrise showing Layer Style dialog with Stroke and Outer Glow over editable typography" /></a>
      <br/><strong>Layer styles &amp; editable typography</strong><br/>
      Apply live Stroke, Outer Glow, Inner Shadow, and Drop Shadow effects over re-editable Character and Paragraph type.
    </td>
  </tr>
</table>

*The Windows desktop captures (`coastal-study.png` / `coastal-study.pstrike`, 1440 × 900) render sample artwork authored for this repository on Windows with the Spotify-dark + Strike Orange workspace palette and embedded v2 icon. The Curves and Layer Styles previews render public-domain museum artwork through the shared engine (see [ATTRIBUTION.md](ATTRIBUTION.md)).*

## Architecture & Development

<details>
<summary><strong>Workspace guide</strong> · Modular Rust crates and native binaries</summary>

| Path | Package | Role |
| --- | --- | --- |
| [apps/photocraft](apps/photocraft) | `photocraft` (`bin: photostrike`) | Native desktop GUI application (`photostrike.exe` on Windows), window chrome, crash recovery, and embedded Windows icon/version resources. |
| [apps/photocraft-cli](apps/photocraft-cli) | `photocraft-cli` | Headless CLI (`photocraft-cli.exe`) for format conversion, inspection, batch runs, and automation. |
| [crates/ui-egui](crates/ui-egui) | `photocraft-ui-egui` | `egui` workspace UI, panels, menus, dialogs, embedded PhotoStrike title-bar mark, and automation control bridge. |
| [crates/doc](crates/doc), [crates/raster](crates/raster), [crates/color](crates/color), [crates/compose](crates/compose), [crates/gpu](crates/gpu) | `photocraft-*` | Document layer tree, copy-on-write 256² pixel tiles (8/16/32-bit), ICC color management, deterministic CPU compositor, and `wgpu` rendering. |
| [crates/paint](crates/paint), [crates/algo](crates/algo), [crates/text](crates/text), [crates/vector](crates/vector) | `photocraft-*` | Brush dynamics & smoothing, parallel filters/selections/warp, OpenType typography, and editable Bezier vector shapes. |
| [crates/format](crates/format), [crates/io](crates/io), [crates/raw](crates/raw) | `photocraft-*` | Native `.pstrike` / `.pcraft` bundles plus PSD/PSB, PNG, JPEG, WebP, TIFF, OpenEXR, SVG, PDF, HEIC/HEIF, ORA, PDN, Affinity import, and camera RAW decoders. |
| [crates/engine](crates/engine), [crates/ops](crates/ops), [crates/automation](crates/automation) | `photocraft-*` | Headless ~700-command bus, reversible undo transactions, preferences, and isolated app-directory resolution. |

Internal Cargo crate names remain `photocraft-*` to keep upstream rebases minimal while building the branded `photostrike` desktop executable. See [PROJECT.md](PROJECT.md) and [docs/architecture.md](docs/architecture.md) for full details.

</details>

<details>
<summary><strong>Build and verify on Windows</strong></summary>

Run these commands in PowerShell from the repository root with Rust (`1.100.0`, pinned in `rust-toolchain.toml`) installed:

```powershell
# Quick development build & run
cargo build --locked -p photocraft --bin photostrike
cargo run --locked -p photocraft --bin photostrike

# Windows x64 release build (Static CRT + HEIF + WinRes)
$env:PHOTOCRAFT_BUILD_CHANNEL = "stable"
$env:PHOTOSTRIKE_REQUIRE_WINRES = "1"
$env:CARGO_TARGET_X86_64_PC_WINDOWS_MSVC_RUSTFLAGS = "-C target-feature=+crt-static"
cargo build --release --locked --target x86_64-pc-windows-msvc -p photocraft --bin photostrike -p photocraft-cli --bin photocraft-cli --features heif

# Verify embedded Windows PE icons
python scripts/check_windows_icon.py target/x86_64-pc-windows-msvc/release/photostrike.exe
python scripts/check_windows_icon.py target/x86_64-pc-windows-msvc/release/photocraft-cli.exe
```

Setting `PHOTOSTRIKE_REQUIRE_WINRES=1` enforces Windows icon and version resource compilation. Official Windows CI releases run in [.github/workflows/release-windows.yml](.github/workflows/release-windows.yml), publishing `PhotoStrike-windows-x64.zip`, `build-manifest.json`, and `SHA256SUMS.txt` (with Azure Artifact Signing and Authenticode verification when configured).

</details>

## Status, Upstream Attribution & Licensing

- **Upstream baseline:** Rebased onto upstream [PhotoCraft](https://github.com/storytold/photocraft) v0.24.6 (`a12f180f6231e37ee6e22123535099bbfea377a9`), adding native `.pstrike` document support, isolated `%APPDATA%\PhotoStrike` / `%LOCALAPPDATA%\PhotoStrike\Recovery` data directories, portable `PhotoStrikeData` mode, disabled upstream auto-update checks, and approved PhotoStrike native runtime/executable branding.
- **Current maturity:** PhotoStrike is an active Windows x64 alpha. Broader format compatibility (including Photoshop PSD round-trip edge cases tracked in [docs/file-format-parity.md](docs/file-format-parity.md)), interactive pointer/accessibility review, other desktop platforms, and installer packaging remain ongoing work.
- **Licensing & donor scope:** Original PhotoCraft code and feature assets retain their MIT / Apache-2.0 and applicable third-party terms ([LICENSE-MIT](LICENSE-MIT), [LICENSE-APACHE](LICENSE-APACHE), [NOTICE](NOTICE), [ATTRIBUTION.md](ATTRIBUTION.md)). See [SOURCE_SCOPE.md](SOURCE_SCOPE.md) for donor attribution, source ownership, and excluded upstream artwork. No new first-party license grant is stated for PhotoStrike changes.

### PWDS brand artwork

<p align="center">
  <a href="https://prowebdevsolutions.com"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/PWDS-logo-orange.svg">
    <img src="assets/branding/PWDS-logo.png" alt="ProWebDevSolutions company logo" width="120">
  </picture></a>
</p>

The company mark above is the official [PWDS logo](https://github.com/Gerbzz/PWDS-Website/blob/main/public/prowebdevsolutions-logo.png), with the [official orange display asset](https://prowebdevsolutions.com/images/prowebdevsolutions-logo-orange.svg) for dark backgrounds. The PhotoStrike app icon (`assets/branding/PhotoStrike-current.png`, `PhotoStrike-current.ico`, and `docs/branding/PhotoStrike.webp`) is the approved v2 PWDS Strike Suite artwork.
