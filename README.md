<p align="center">
  <img src="docs/branding/PhotoStrike.webp" alt="Approved PhotoStrike butterfly logo" width="160" height="160">
</p>

<h1 align="center">PhotoStrike</h1>

<p align="center">
  <a href="https://prowebdevsolutions.com"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/PWDS-logo-orange.svg">
    <img src="assets/branding/PWDS-logo.png" alt="PWDS company logo" width="120">
  </picture></a>
</p>

<p align="center"><strong>Build an image, layer by layer.</strong></p>

<p align="center">A native desktop workspace for raster images and editable layered documents. Open an image, make changes in layers, keep a <code>.pstrike</code> master, and export a flat PNG when you need to share it.</p>

<p align="center"><a href="#inside-the-workspace">Workspace</a> · <a href="#current-status">Current status</a> · <a href="#build-and-verification">Build</a> · <a href="SOURCE_SCOPE.md">Credits and source scope</a></p>

## Rust direction and migration status

- **Target:** A Rust-native raster and layered-document editor, extending the selected PhotoCraft foundation rather than rewriting its existing Rust core.
- **Current implementation:** The [Cargo workspace](Cargo.toml) and [desktop entry point](apps/photocraft/src/main.rs) are rebased onto upstream PhotoCraft v0.24.6 (`a12f180f6231e37ee6e22123535099bbfea377a9`), with PhotoStrike `.pstrike` document support, isolated `%APPDATA%\PhotoStrike` per-user data storage, disabled upstream auto-update checks, and approved PhotoStrike native runtime/executable branding.
- **Remaining migration:** Continue validating broader format compatibility, native interaction, accessibility, other platforms and packaging. The Windows alpha is not a completed product or general compatibility claim.

![PhotoStrike showing the finished coastal poster with two visible type layers above the Background layer](assets/screenshots/photostrike-layers.png)

*The running Windows alpha with the saved, lettered coastal poster at 1440 × 900. The [coastal study](assets/screenshots/coastal-study.png) was made for this README; it is sample artwork, not a stock or client image. The title and caption are actual editable type layers.*

## Inside the workspace

### Keep the canvas editable

The canvas, paint controls, color picker, document properties, and layer stack share one desktop window. In this example, an imported PNG sits beneath two editable type layers. The earlier workspace state below shows the base art before the title and caption were added. The finished poster above is the actual saved `coastal-study.pstrike` project.

![The PhotoStrike desktop workspace with the original coastal study before editable lettering was added](assets/screenshots/photostrike-workspace.png)

### Explore adjustments

The Adjustments tab offers image adjustment choices beside the canvas. The screenshot shows a new Brightness/Contrast adjustment layer with its mask selected in the layer stack. It does not demonstrate a tuned brightness or contrast result; individual adjustment behavior and broad compatibility still need interactive review.

![PhotoStrike showing a Brightness/Contrast adjustment layer and mask above the poster's type layers](assets/screenshots/photostrike-adjustments.png)

### Save a master, export a flat image

Use `.pstrike` for the editable document (`.pcraft` bundles also remain directly readable and writable for compatibility). Reopening a saved project retains its separate layer assets; exporting PNG creates a flat image for use elsewhere.

## Current status

PhotoStrike is **Windows alpha source**, not a packaged release. This README's screenshots are historical Windows-alpha captures from before the approved-logo runtime integration; they are not evidence of the current runtime branding. Current source uses the updated butterfly artwork (`assets/branding/PhotoStrike-current.png` and `PhotoStrike-current.ico`) in the title bar, native window, and Windows executable resources matching this README masthead. Upstream ArtCraft CI workflows, agent rules, trademark marks, and automatic update checks are stripped/disabled. Interactive pointer and accessibility review, broad file compatibility, other platforms, and installer packaging remain open.

## Build and verification

From this source root:

```powershell
cargo build --locked -p photocraft --bin photostrike
cargo run --locked -p photocraft --bin photostrike
```

The Cargo package and internal crate names remain `photocraft-*` for compatibility, while the desktop binary builds as `photostrike` (`photostrike.exe` on Windows) and stores user configuration under `%APPDATA%\PhotoStrike` (and crash recovery under `%LOCALAPPDATA%\PhotoStrike\Recovery`). Setting `PHOTOSTRIKE_REQUIRE_WINRES=1` enforces Windows icon/version resource compilation.

See [SOURCE_SCOPE.md](SOURCE_SCOPE.md) for donor attribution, source ownership, and excluded artwork. No new first-party license grant is stated for PhotoStrike changes.

## PWDS brand artwork

The company mark in this masthead is the existing [official PWDS logo](https://github.com/Gerbzz/PWDS-Website/blob/main/public/prowebdevsolutions-logo.png), with the [official orange display asset](https://prowebdevsolutions.com/images/prowebdevsolutions-logo-orange.svg) for dark backgrounds. The app logo above it remains the original Strike suite artwork.
