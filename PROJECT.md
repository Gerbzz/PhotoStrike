# PhotoStrike — Project Overview & Release Architecture

PhotoStrike is the PWDS Strike Suite native desktop raster and layered-document editor (`Gerbzz/PhotoStrike`), built in Rust on top of the PhotoCraft core engine (`egui` + `wgpu`).

## Architecture

The repository is a Cargo workspace (`Cargo.toml`, Rust 2024 edition) split into desktop/CLI entry points and modular core crates:

| Path | Cargo Package | Role |
| --- | --- | --- |
| `apps/photocraft` | `photocraft` (`bin: photostrike`) | Native desktop GUI application (`photostrike.exe` on Windows), window chrome, native file dialogs, crash recovery, Windows icon/version resources |
| `apps/photocraft-cli` | `photocraft-cli` (`bin: photocraft-cli`) | Headless CLI (`photocraft-cli.exe` on Windows) for conversion, inspection, batch execution, and automation |
| `crates/doc`, `crates/raster`, `crates/color`, `crates/geom`, `crates/compose`, `crates/paint`, `crates/algo`, `crates/gpu` | `photocraft-*` | Document model, pixel buffers, ICC color management, layer compositing, brushes, filters, and `wgpu` rendering |
| `crates/format`, `crates/io`, `crates/raw`, `crates/text`, `crates/vector` | `photocraft-*` | Native `.pstrike` / `.pcraft` bundles plus PSD, PNG, JPEG, WebP, TIFF, SVG, PDF, HEIC/HEIF, ORA, KRA, XCF, and camera RAW codecs |
| `crates/engine`, `crates/engine-core`, `crates/engine-paint`, `crates/engine-vector`, `crates/ops` | `photocraft-*` | Session state, command execution, preferences, shortcuts, history, and non-destructive adjustments |
| `crates/ui-egui` | `photocraft-ui-egui` | `egui` workspace UI, panels, menus, dialogs, branding mark, and automation control channel |
| `crates/automation` | `photocraft-automation` | Shared data directory resolution (`app_dirs`) and headless automation bridge |

Internal crate and package names remain `photocraft-*` to keep upstream rebases minimal while exposing the branded `photostrike` executable and user-facing experience.

## Upstream Baseline

- **Upstream repository:** `https://github.com/storytold/photocraft`
- **Baseline version:** `0.24.6`
- **Pinned upstream commit:** `a12f180f6231e37ee6e22123535099bbfea377a9`
- **Toolchain:** pinned in `rust-toolchain.toml` (`1.100.0`, MSRV `1.95` in `Cargo.toml`)
- **Attribution & donor scope:** See [SOURCE_SCOPE.md](SOURCE_SCOPE.md), [ATTRIBUTION.md](ATTRIBUTION.md), [NOTICE](NOTICE), [LICENSE-MIT](LICENSE-MIT), and [LICENSE-APACHE](LICENSE-APACHE).

## PhotoStrike Branding & Customizations

1. **Approved Runtime & PE Icon Branding**
   - Title bar and runtime window icons embed `assets/branding/PhotoStrike-current.png` (`crates/ui-egui/src/panels/brand.rs`, `apps/photocraft/src/app_icon.rs`).
   - Windows executable resources (`apps/photocraft/build.rs` and `apps/photocraft-cli/build.rs`) embed the 7-size `assets/branding/PhotoStrike-current.ico` and PhotoStrike `VERSIONINFO` metadata. Setting `PHOTOSTRIKE_REQUIRE_WINRES=1` fails the build if Windows resource embedding fails.
2. **Native `.pstrike` Document Support**
   - `.pstrike` is supported alongside `.pcraft` across `photocraft-format`, `photocraft-io`, `photocraft-engine-core`, and `photocraft-ui-egui` (open, save, Save As filters, batch/artboard operations, and automation).
3. **Per-User Data Isolation & Portable Mode**
   - **Windows settings:** `%APPDATA%\PhotoStrike`
   - **Windows crash recovery:** `%LOCALAPPDATA%\PhotoStrike\Recovery`
   - **macOS:** `~/Library/Application Support/PhotoStrike`
   - **Linux:** `$XDG_CONFIG_HOME/photostrike` (or `~/.config/photostrike`) and `$XDG_STATE_HOME/photostrike/Recovery`
   - **Environment override:** `PHOTOSTRIKE_CONFIG_DIR` (falls back to `PHOTOCRAFT_CONFIG_DIR`)
   - **Portable mode:** Placing `portable.txt` or `PhotoStrike.portable` beside `photostrike.exe` stores all settings and recovery files in `PhotoStrikeData` beside the executable.
4. **Disabled Upstream Auto-Updater & Clean Links**
   - `crates/ui-egui/src/updates_ui.rs` sets `disable_updates() == true`, preventing automatic queries or self-update replacements against upstream `storytold/photocraft` feeds.
   - Help menu, About dialog, releases constant, and documentation links point to `Gerbzz/PhotoStrike` and `prowebdevsolutions.com`.
   - Upstream CI workflows, signing policies, agent rule files, and ArtCraft trademark images have been removed.

## Build & Verification

### Metadata and Formatting

```powershell
cargo metadata --locked --no-deps
cargo fmt --check
```

### Windows x64 Release Build (Static CRT + HEIF + WinRes)

```powershell
$env:PHOTOCRAFT_BUILD_CHANNEL = "stable"
$env:PHOTOSTRIKE_REQUIRE_WINRES = "1"
$env:CARGO_TARGET_X86_64_PC_WINDOWS_MSVC_RUSTFLAGS = "-C target-feature=+crt-static"
cargo build --release --locked --target x86_64-pc-windows-msvc -p photocraft --bin photostrike -p photocraft-cli --bin photocraft-cli --features heif
```

### Icon Resource Verification

```powershell
python scripts/check_windows_icon.py target/x86_64-pc-windows-msvc/release/photostrike.exe
python scripts/check_windows_icon.py target/x86_64-pc-windows-msvc/release/photocraft-cli.exe
```

## Windows Release Workflow & Launcher Metadata

- **Workflow:** [.github/workflows/release-windows.yml](.github/workflows/release-windows.yml)
  - Runs on `windows-latest` on `workflow_dispatch` and `v*` tag pushes.
  - Compiles `photostrike.exe` (GUI subsystem, static CRT, HEIF enabled) and `photocraft-cli.exe` (console subsystem, static CRT, HEIF enabled).
  - Verifies COFF x64 architecture, PE subsystems, and embedded PhotoStrike icon frames.
  - Packages `PhotoStrike-windows-x64.zip` (plus versioned launcher-compatible `photostrike-<version>-windows-x64-portable.zip`), `build-manifest.json` (SHA-256 checksums, version, commit, `binary_name`), and `SHA256SUMS.txt`.
  - Uploads workflow artifacts on every run and publishes/updates the GitHub Release automatically on `v*` tags.
- **Launcher Manifest:** [strike-app.json](strike-app.json) declares canonical PWDS Strike Suite metadata (`id: "photostrike"`, `repo: "Gerbzz/PhotoStrike"`, `lane: "bucket_a"`, `binary_name: "photostrike.exe"`, `portable_zip_pattern: "PhotoStrike-windows-x64.zip"`, `appdata_dir: "%APPDATA%\\PhotoStrike"`).
