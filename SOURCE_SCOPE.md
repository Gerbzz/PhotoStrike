# PhotoStrike source scope

This candidate is rebased onto upstream PhotoCraft (`storytold/photocraft`) v0.24.6 at commit `a12f180f6231e37ee6e22123535099bbfea377a9` (+37,283 commits ahead of the prior `953390a36ef59c6ca04c5850b5b5d9d0dd9e625a` checkpoint), with PhotoStrike first-party adaptations and the upstream `Cargo.lock`. The original PhotoCraft code and feature assets retain their MIT/Apache and applicable third-party terms. Original `LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE`, `ATTRIBUTION.md`, icon/font/dictionary notices, and donor copyright text are preserved. This file distinguishes PhotoStrike changes; it does not grant a first-party license for them.

The adapted packages `apps/photocraft`, `apps/photocraft-cli`, `crates/{automation,engine-core,format,io,ui-egui}`, and `xtask` do not inherit a blanket `license.workspace = true` field in this candidate. Unmodified donor package metadata remains as upstream.

PhotoStrike adaptations replayed onto PhotoCraft v0.24.6 include:

- **Approved PhotoStrike branding:** `crates/ui-egui/src/panels/brand.rs` and `apps/photocraft/src/app_icon.rs` embed the approved 512×512 `assets/branding/PhotoStrike-current.png` butterfly (SHA-256 `933f9beafea09ebaeb0470b12d896239d590a996e4a298dca584db9ce95f17df`), and `apps/photocraft/build.rs` and `apps/photocraft-cli/build.rs` embed the 7-size `assets/branding/PhotoStrike-current.ico` (see `assets/branding/README.md`). Window titles and desktop app IDs resolve to `PhotoStrike` / `com.pwds.photostrike`.
- **Per-user data isolation:** Settings resolve to `%APPDATA%\PhotoStrike` on Windows (`~/Library/Application Support/PhotoStrike` on macOS, `$XDG_CONFIG_HOME/photostrike` on Linux), portable mode uses `PhotoStrike.portable` / `PhotoStrikeData`, `PHOTOSTRIKE_CONFIG_DIR` overrides config location, and Windows crash recovery uses `%LOCALAPPDATA%\PhotoStrike\Recovery`.
- **Native `.pstrike` document format:** `.pstrike` is supported alongside `.pcraft` across `photocraft-format`, `photocraft-io`, `photocraft-engine-core`, and `photocraft-ui-egui` (open, save, Save As filters, batch/artboard operations, and automation).
- **Disabled upstream auto-updater:** `crates/ui-egui/src/updates_ui.rs` (`disable_updates() == true`), `apps/photocraft/src/main.rs`, and `crates/engine-core/src/prefs.rs` disable upstream `storytold/photocraft` update checks and self-update helpers.
- **Upstream CI, rules, and trademark removal:** Upstream `.github/` workflows/signing configs, `AGENTS.md`, `CLAUDE.md`, `.coderabbit.yaml`, `sonar-project.properties`, ArtCraft trademark images (`docs/brand/`), and PhotoCraft app icons (`assets/app-icon/`) are removed from this repository. Original donor notices in `ATTRIBUTION.md` and `NOTICE` are retained as provenance records.

No user projects, private captures, model downloads, target caches, secrets, or corpus files are included. Installers, app-store packages, and release automation remain separate gates.
