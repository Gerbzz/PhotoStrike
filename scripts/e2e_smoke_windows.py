"""Windows E2E smoke suite & screenshot capture for PhotoStrike.

Pure Python stdlib (no Pillow or third-party dependencies required).
Drives the real native `photostrike.exe` over its localhost JSON-lines control
protocol (`--safe-gpu --control <port>`) and verifies `photocraft-cli.exe`:

1. Clean Windows launch + Home screen render + zero dead menu stubs.
2. Native `.pstrike` authoring round-trip (Brush stroke, Type layer,
   Brightness/Contrast adjustment layer with Layer Mask, Save -> Close -> Reopen
   -> pixel & layer parity check).
3. Import / Edit / Layer Style / Undo-Redo / Export PNG & JPEG round-trip using
   `assets/screenshots/coastal-study.png`.
4. Headless CLI (`photocraft-cli.exe`) info + `.pstrike` -> `.png` / `.jpg`
   conversion verification.
5. Responsive viewport (`1440x900` & `1280x720`) + Spotify Neutral Dark
   (`R == G == B`, zero blue/navy/purple tint) + PWDS Strike Orange (`#F97316`)
   + Light theme pixel audit.
6. Optional `--capture-screenshots <dir>` (and `--refresh-docs-assets`) to save
   fresh Dark & Light native screenshots for visual inspection.
"""
from __future__ import annotations

import argparse
import base64
import json
import os
from pathlib import Path
import secrets
import shutil
import socket
import struct
import subprocess
import sys
import tempfile
import time
import zlib

ROOT = Path(__file__).resolve().parents[1]
SAMPLE_IMAGE = ROOT / "assets" / "screenshots" / "coastal-study.png"

FORBIDDEN_DEAD_MENUS = {
    "edit.generativeFill",
    "file.import.wiaSupport",
    "file.scripts.loadMultipleDicomFiles",
    "help.checkForUpdates",
    "type.dynamicText.circle",
    "type.dynamicText.arch",
    "type.dynamicText.bow",
}


def decode_png_rgb(data: bytes) -> tuple[int, int, bytes]:
    """Decode an 8-bit non-interlaced RGB or RGBA PNG using pure Python stdlib."""
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("not a PNG file")
    pos = 8
    width = height = bit_depth = color_type = 0
    idat = bytearray()
    while pos + 8 <= len(data):
        length, ctype = struct.unpack(">I4s", data[pos : pos + 8])
        chunk = data[pos + 8 : pos + 8 + length]
        pos += 12 + length
        if ctype == b"IHDR":
            width, height, bit_depth, color_type, comp, filt, interlace = struct.unpack(">IIBBBBB", chunk)
            if bit_depth != 8 or color_type not in (2, 6) or comp != 0 or filt != 0 or interlace != 0:
                raise ValueError(f"unsupported PNG format: depth={bit_depth} color={color_type} interlace={interlace}")
        elif ctype == b"IDAT":
            idat.extend(chunk)
        elif ctype == b"IEND":
            break
    bpp = 4 if color_type == 6 else 3
    stride = width * bpp
    raw = zlib.decompress(bytes(idat))
    out = bytearray(width * height * 3)
    prev = bytearray(stride)
    idx = 0
    for y in range(height):
        ftype = raw[idx]
        idx += 1
        row = bytearray(raw[idx : idx + stride])
        idx += stride
        if ftype == 1:  # Sub
            for i in range(bpp, stride):
                row[i] = (row[i] + row[i - bpp]) & 0xFF
        elif ftype == 2:  # Up
            for i in range(stride):
                row[i] = (row[i] + prev[i]) & 0xFF
        elif ftype == 3:  # Average
            for i in range(stride):
                left = row[i - bpp] if i >= bpp else 0
                row[i] = (row[i] + ((left + prev[i]) >> 1)) & 0xFF
        elif ftype == 4:  # Paeth
            for i in range(stride):
                a = row[i - bpp] if i >= bpp else 0
                b = prev[i]
                c = prev[i - bpp] if i >= bpp else 0
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                row[i] = (row[i] + pr) & 0xFF
        elif ftype != 0:
            raise ValueError(f"unsupported PNG filter type {ftype}")
        prev = row
        dst = y * width * 3
        if bpp == 3:
            out[dst : dst + width * 3] = row
        else:
            for x in range(width):
                s = x * 4
                d = dst + x * 3
                out[d] = row[s]
                out[d + 1] = row[s + 1]
                out[d + 2] = row[s + 2]
    return width, height, bytes(out)


def png_dimensions(data: bytes) -> tuple[int, int]:
    if data[:8] != b"\x89PNG\r\n\x1a\n" or data[12:16] != b"IHDR":
        raise ValueError("invalid PNG header")
    return struct.unpack(">II", data[16:24])


def jpeg_valid(data: bytes) -> bool:
    return len(data) > 64 and data[:3] == b"\xff\xd8\xff" and data[-2:] == b"\xff\xd9"


def audit_dark_screenshot_pixels(png_bytes: bytes, label: str, require_orange: bool = False) -> dict:
    """Verify dark chrome pixels are neutral Spotify matte charcoal (zero blue/navy/purple tint)."""
    w, h, rgb = decode_png_rgb(png_bytes)
    assert w >= 760 and h >= 480, f"{label}: window too small ({w}x{h})"

    # Sample chrome bands: top menu/options bar (y in 4..62), left tool rail (x in 4..34),
    # right panel headers/surfaces (x in w-240..w-6, y in 66..h-30), and bottom status bar.
    dark_chrome_total = 0
    dark_chrome_tinted = 0
    orange_pixels = 0
    distinct_colors: set[tuple[int, int, int]] = set()

    for y in range(0, h, 2):
        row_off = y * w * 3
        for x in range(0, w, 2):
            off = row_off + x * 3
            r, g, b = rgb[off], rgb[off + 1], rgb[off + 2]
            if len(distinct_colors) < 512:
                distinct_colors.add((r >> 2, g >> 2, b >> 2))
            if r >= 200 and 75 <= g <= 175 and b <= 75 and (r - b) >= 130:
                orange_pixels += 1
            in_top = 4 <= y <= 60
            in_bottom = h - 22 <= y <= h - 4
            in_left_rail = 4 <= x <= 32 and 70 <= y <= h - 40
            if in_top or in_bottom or in_left_rail:
                # Inspect dark background pixels (luminance 10..60)
                if 10 <= max(r, g, b) <= 60:
                    dark_chrome_total += 1
                    # Blue/navy/purple tint detector: blue noticeably exceeds red or green
                    if (b - r) > 4 or (b - g) > 4:
                        dark_chrome_tinted += 1

    assert len(distinct_colors) >= 16, f"{label}: screenshot looks blank ({len(distinct_colors)} colors)"
    tint_ratio = (dark_chrome_tinted / dark_chrome_total) if dark_chrome_total else 0.0
    assert dark_chrome_total > 100, f"{label}: expected dark chrome pixels, got {dark_chrome_total}"
    assert tint_ratio < 0.02, (
        f"{label}: detected blue/navy/purple dark tint on {dark_chrome_tinted}/{dark_chrome_total} "
        f"({tint_ratio:.1%}) dark chrome pixels"
    )
    if require_orange:
        assert orange_pixels > 0, f"{label}: expected PWDS Strike Orange (#F97316) accent pixels"
    return {
        "size": [w, h],
        "dark_chrome_samples": dark_chrome_total,
        "tinted_dark_samples": dark_chrome_tinted,
        "orange_samples": orange_pixels,
    }


def audit_light_screenshot_pixels(png_bytes: bytes, label: str) -> dict:
    """Verify light theme renders bright neutral surfaces (high luminance in chrome bands)."""
    w, h, rgb = decode_png_rgb(png_bytes)
    assert w >= 760 and h >= 480, f"{label}: window too small ({w}x{h})"
    bright_chrome = 0
    chrome_total = 0
    for y in range(4, 60, 2):
        row_off = y * w * 3
        for x in range(10, w - 10, 4):
            off = row_off + x * 3
            r, g, b = rgb[off], rgb[off + 1], rgb[off + 2]
            chrome_total += 1
            if r >= 180 and g >= 180 and b >= 180 and max(abs(r - g), abs(g - b)) <= 12:
                bright_chrome += 1
    ratio = bright_chrome / max(1, chrome_total)
    assert ratio >= 0.45, f"{label}: expected crisp neutral light chrome, got only {ratio:.1%}"
    return {"size": [w, h], "bright_neutral_ratio": round(ratio, 3)}


class ControlClient:
    def __init__(self, gui_exe: Path, work_dir: Path, profile_dir: Path, log_path: Path):
        self.gui_exe = gui_exe
        self.work_dir = work_dir
        self.profile_dir = profile_dir
        self.log_path = log_path
        self.process: subprocess.Popen | None = None
        self.conn: socket.socket | None = None
        self.reader = None
        self.req_id = 0
        self.log_file = None

    def __enter__(self) -> "ControlClient":
        self.profile_dir.mkdir(parents=True, exist_ok=True)
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            port = s.getsockname()[1]
        token = secrets.token_hex(32)
        token_file = self.work_dir / "control.token"
        token_file.write_text(token, encoding="utf-8")

        env = os.environ.copy()
        env["PHOTOSTRIKE_CONFIG_DIR"] = str(self.profile_dir)
        env["PHOTOCRAFT_CONFIG_DIR"] = str(self.profile_dir)
        env["PHOTOCRAFT_NEW_INSTANCE"] = "1"
        for k in ("PHOTOSTRIKE_CONTROL_TOKEN", "PHOTOSTRIKE_CONTROL_TOKEN_FILE", "PHOTOSTRIKE_CONTROL_PORT",
                  "PHOTOCRAFT_CONTROL_TOKEN", "PHOTOCRAFT_CONTROL_TOKEN_FILE", "PHOTOCRAFT_CONTROL_PORT"):
            env.pop(k, None)

        cmd = [
            str(self.gui_exe),
            "--safe-gpu",
            "--new-instance",
            "--control",
            str(port),
            "--control-token-file",
            str(token_file),
            "--automation-read-root",
            str(self.work_dir),
            "--automation-write-root",
            str(self.work_dir),
        ]
        self.log_file = self.log_path.open("wb")
        self.process = subprocess.Popen(cmd, env=env, cwd=self.work_dir, stdout=self.log_file, stderr=subprocess.STDOUT)

        deadline = time.monotonic() + 120.0
        while time.monotonic() < deadline:
            if self.process.poll() is not None:
                log_txt = self.log_path.read_text(encoding="utf-8", errors="replace")
                raise RuntimeError(f"photostrike.exe exited early ({self.process.returncode}):\n{log_txt[-2000:]}")
            try:
                self.conn = socket.create_connection(("127.0.0.1", port), timeout=1.0)
                break
            except OSError:
                time.sleep(0.25)
        if self.conn is None:
            raise RuntimeError("photostrike.exe never opened control endpoint")
        self.conn.settimeout(90.0)
        self.reader = self.conn.makefile("rb")
        self.call("auth", {"token": token})
        return self

    def __exit__(self, exc_type, exc, tb):
        try:
            if self.conn is not None and self.process is not None and self.process.poll() is None:
                try:
                    self.call("app.quit")
                except Exception:
                    pass
                try:
                    self.process.wait(timeout=20)
                except subprocess.TimeoutExpired:
                    self.process.terminate()
                    self.process.wait(timeout=10)
        finally:
            if self.reader is not None:
                try:
                    self.reader.close()
                except Exception:
                    pass
            if self.conn is not None:
                try:
                    self.conn.close()
                except Exception:
                    pass
            if self.log_file is not None:
                try:
                    self.log_file.close()
                except Exception:
                    pass

    def call(self, method: str, params: dict | None = None) -> dict | list | None:
        self.req_id += 1
        req = {"id": self.req_id, "method": method, "params": params or {}}
        assert self.conn is not None and self.reader is not None
        self.conn.sendall((json.dumps(req) + "\n").encode("utf-8"))
        line = self.reader.readline(64 * 1024 * 1024)
        if not line:
            raise RuntimeError(f"{method}: control connection closed unexpectedly")
        reply = json.loads(line)
        if reply.get("id") != self.req_id or not reply.get("ok"):
            raise RuntimeError(f"{method} failed: {reply}")
        return reply.get("result")

    def exec(self, command: str, params: dict | None = None):
        return self.call("engine.execute", {"command": command, "params": params or {}})

    def screenshot(self, settle_s: float = 0.4, require_clean_status: bool = False) -> bytes:
        time.sleep(settle_s)
        if require_clean_status:
            insp = self.call("ui.inspect")
            status = str(insp.get("status", "")) if isinstance(insp, dict) else ""
            lower = status.lower()
            assert "low on free space" not in lower, f"unexpected scratch-disk warning in status bar: {status!r}"
            assert "appdata" not in lower and "users\\" not in lower, f"local user path leaked in status bar: {status!r}"
        shot = self.call("ui.screenshot")
        assert isinstance(shot, dict)
        return base64.b64decode(shot["base64"], validate=True)


def collect_menu_ids(node, out: set[str]):
    if isinstance(node, dict):
        cid = node.get("id")
        if isinstance(cid, str):
            out.add(cid)
        for v in node.values():
            collect_menu_ids(v, out)
    elif isinstance(node, list):
        for item in node:
            collect_menu_ids(item, out)


def run_smoke(gui_exe: Path, cli_exe: Path, capture_dir: Path | None, refresh_docs_assets: bool) -> dict:
    gui_exe = gui_exe.resolve()
    cli_exe = cli_exe.resolve()
    if not gui_exe.is_file():
        raise FileNotFoundError(f"missing GUI executable: {gui_exe}")
    if not cli_exe.is_file():
        raise FileNotFoundError(f"missing CLI executable: {cli_exe}")

    results: dict = {"gui_exe": str(gui_exe), "cli_exe": str(cli_exe), "checks": {}}
    if capture_dir is not None:
        capture_dir.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="photostrike-e2e-") as td:
        work = Path(td)
        profile = work / "profile"
        log_path = work / "photostrike.log"

        # Copy sample artwork into automation read/write root
        sample_dst = work / "coastal-study.png"
        if SAMPLE_IMAGE.is_file():
            shutil.copy2(SAMPLE_IMAGE, sample_dst)
        else:
            raise FileNotFoundError(f"missing sample image: {SAMPLE_IMAGE}")

        # ------------------------------------------------------------------
        # Session 1: Launch, Home screen, menu audit, .pstrike round-trip,
        # import/edit/export, responsive resize, Dark & Light screenshots.
        # ------------------------------------------------------------------
        with ControlClient(gui_exe, work, profile, log_path) as app:
            # 1. Inspect startup state and dismiss any first-run/safe-gpu info dialog if present
            state = app.call("ui.inspect")
            assert isinstance(state, dict) and "window" in state, f"unexpected ui.inspect: {state}"
            results["checks"]["startup_dialogs"] = state.get("dialogs", [])
            for _ in range(5):
                if not state.get("dialogs") and not state.get("dialogOpen"):
                    break
                try:
                    app.call("ui.dialog.confirm", {"dialog": "top"})
                except Exception:
                    try:
                        app.call("ui.dialog.cancel", {"dialog": "top"})
                    except Exception:
                        app.call("ui.key", {"key": "Escape"})
                time.sleep(0.2)
                state = app.call("ui.inspect")

            # Resize to standard 1440x900 desktop viewport & force default Spotify dark theme
            app.call("ui.resize", {"width": 1440, "height": 900})
            app.exec("prefs.set", {
                "values": {
                    "interface.appearanceMode": "dark",
                    "interface.darkTheme": "craft.artcraft",
                }
            })
            state = app.call("ui.inspect")
            assert isinstance(state, dict) and "window" in state, f"unexpected ui.inspect: {state}"

            # Check menu tree contains ZERO forbidden dead stubs
            menus = app.call("ui.menu.list")
            menu_ids: set[str] = set()
            collect_menu_ids(menus, menu_ids)
            leaked = FORBIDDEN_DEAD_MENUS & menu_ids
            assert not leaked, f"dead menu stubs still present: {sorted(leaked)}"
            results["checks"]["dead_menus_removed"] = True

            # Home screen dark screenshot + Spotify neutral dark audit
            home_dark_png = app.screenshot(0.6)
            home_audit = audit_dark_screenshot_pixels(home_dark_png, "home-dark", require_orange=True)
            results["checks"]["home_dark"] = home_audit
            if capture_dir is not None:
                (capture_dir / "photostrike-home-dark.png").write_bytes(home_dark_png)

            # 2. Native .pstrike authoring round-trip
            app.exec("file.new", {"width": 640, "height": 480, "background": "white"})
            app.exec("paint.stroke", {
                "points": [[120, 240], [520, 240]],
                "size": 36,
                "hardness": 1.0,
                "color": "#f97316",
            })
            app.exec("type.create", {
                "text": "PhotoStrike",
                "size": 48,
                "x": 160,
                "y": 150,
                "color": "#121212",
            })
            app.exec("layer.newAdjustmentLayer.brightnessContrast", {"brightness": 18, "contrast": 24})
            app.exec("layer.layerMask.revealAll", {})

            doc_before = app.exec("document.inspect", {})
            px_before = app.exec("document.pixel", {"x": 320, "y": 240})
            pstrike_path = work / "roundtrip.pstrike"
            app.call("app.save", {"path": str(pstrike_path)})
            assert pstrike_path.is_file() and pstrike_path.stat().st_size > 1024, "saved .pstrike missing or tiny"
            app.exec("file.close", {})
            app.call("app.open", {"path": str(pstrike_path)})
            doc_after = app.exec("document.inspect", {})
            px_after = app.exec("document.pixel", {"x": 320, "y": 240})
            assert len(doc_after["layers"]) == len(doc_before["layers"]), (
                f"layer count mismatch after .pstrike reopen: {len(doc_after['layers'])} != {len(doc_before['layers'])}"
            )
            assert px_after == px_before, f"pixel mismatch after .pstrike reopen: {px_after} != {px_before}"
            results["checks"]["pstrike_roundtrip"] = {
                "bytes": pstrike_path.stat().st_size,
                "layers": len(doc_after["layers"]),
                "pixel_center": px_after,
            }
            app.exec("file.close", {})

            # 3. Import coastal-study.png -> Workspace screenshot -> Layers + Layer Style ->
            # Adjustments + Layer Mask screenshot -> Undo/Redo -> Export PNG & JPEG
            app.call("app.open", {"path": str(sample_dst)})
            app.call("ui.set", {"tool": "brush", "fit": True})
            ws_dark_png = app.screenshot(0.6, require_clean_status=True)
            ws_dark_audit = audit_dark_screenshot_pixels(ws_dark_png, "workspace-dark", require_orange=True)
            results["checks"]["workspace_dark"] = ws_dark_audit
            if capture_dir is not None:
                (capture_dir / "photostrike-workspace-dark.png").write_bytes(ws_dark_png)

            # Add editable typography + subtle Drop Shadow layer style (matches flagship Layers showcase)
            app.exec("type.create", {
                "name": "COASTAL STUDY",
                "text": "COASTAL STUDY",
                "size": 52,
                "x": 54,
                "y": 98,
                "color": "#ffffff",
            })
            app.exec("layer.layerStyle.dropShadow", {
                "enabled": True,
                "opacity": 65,
                "distance": 4,
                "size": 10,
                "angle": 120,
            })
            app.exec("type.create", {
                "name": "PhotoStrike Layers",
                "text": "Non-destructive .pstrike layers",
                "size": 24,
                "x": 58,
                "y": 142,
                "color": "#f97316",
            })

            # Undo / Redo check
            layers_with_two_types = len(app.exec("document.inspect", {})["layers"])
            app.exec("edit.undo", {})
            assert len(app.exec("document.inspect", {})["layers"]) == layers_with_two_types - 1, "edit.undo failed"
            app.exec("edit.redo", {})
            assert len(app.exec("document.inspect", {})["layers"]) == layers_with_two_types, "edit.redo failed"
            results["checks"]["undo_redo"] = True

            # Capture clean Layers dark screenshot before saving temp paths to the status bar
            layers_dark_png = app.screenshot(0.5, require_clean_status=True)
            audit_dark_screenshot_pixels(layers_dark_png, "layers-dark", require_orange=True)
            if capture_dir is not None:
                (capture_dir / "photostrike-layers-dark.png").write_bytes(layers_dark_png)

            # Add Brightness/Contrast adjustment layer + Layer Mask targeted so Properties shows Density/Feather/Refine/Invert
            app.exec("layer.newAdjustmentLayer.brightnessContrast", {"brightness": 14, "contrast": 18})
            app.exec("layer.layerMask.revealAll", {})
            app.call("ui.set", {"maskTarget": True})
            adj_dark_png = app.screenshot(0.6, require_clean_status=True)
            audit_dark_screenshot_pixels(adj_dark_png, "adjustments-dark", require_orange=True)
            if capture_dir is not None:
                (capture_dir / "photostrike-adjustments-dark.png").write_bytes(adj_dark_png)

            # 4. Light theme verification + clean screenshot (captured BEFORE flat-export warning toasts)
            app.call("ui.set", {"maskTarget": False})
            app.exec("prefs.set", {
                "values": {
                    "interface.appearanceMode": "light",
                    "interface.lightTheme": "craft.pro",
                }
            })
            ws_light_png = app.screenshot(0.6, require_clean_status=True)
            light_audit = audit_light_screenshot_pixels(ws_light_png, "workspace-light")
            results["checks"]["workspace_light"] = light_audit
            if capture_dir is not None:
                (capture_dir / "photostrike-workspace-light.png").write_bytes(ws_light_png)

            # Save coastal-study.pstrike and export flat PNG & JPEG
            coastal_pstrike = work / "coastal-study.pstrike"
            app.call("app.save", {"path": str(coastal_pstrike)})
            assert coastal_pstrike.is_file() and coastal_pstrike.stat().st_size > 1024
            exp_png = work / "export.png"
            exp_jpg = work / "export.jpg"
            app.call("app.save", {"path": str(exp_png)})
            app.call("app.save", {"path": str(exp_jpg)})
            png_data = exp_png.read_bytes()
            jpg_data = exp_jpg.read_bytes()
            ew, eh = png_dimensions(png_data)
            assert ew > 0 and eh > 0, f"invalid exported PNG dims: {ew}x{eh}"
            assert jpeg_valid(jpg_data), "invalid exported JPEG bytes"
            results["checks"]["export_roundtrip"] = {
                "png_size": [ew, eh],
                "png_bytes": len(png_data),
                "jpg_bytes": len(jpg_data),
            }

            # Switch back to Dark + test 1280x720 responsive viewport
            app.exec("prefs.set", {
                "values": {
                    "interface.appearanceMode": "dark",
                    "interface.darkTheme": "craft.artcraft",
                }
            })
            app.call("ui.resize", {"width": 1280, "height": 720})
            small_png = app.screenshot(0.5)
            results["checks"]["responsive_1280x720"] = audit_dark_screenshot_pixels(small_png, "responsive-1280x720")

            # Clean quit checked on context exit
            app.call("app.quit")
            assert app.process is not None
            rc = app.process.wait(timeout=20)
            assert rc == 0, f"clean app.quit exited with code {rc}"
            results["checks"]["clean_quit_exit_0"] = True

            if refresh_docs_assets:
                docs_assets = ROOT / "docs" / "assets"
                assets_shots = ROOT / "assets" / "screenshots"
                for folder in (docs_assets, assets_shots):
                    if folder.is_dir():
                        (folder / "photostrike-workspace.png").write_bytes(ws_dark_png)
                        (folder / "photostrike-layers.png").write_bytes(layers_dark_png)
                        (folder / "photostrike-adjustments.png").write_bytes(adj_dark_png)

        # ------------------------------------------------------------------
        # Session 2: Headless CLI (`photocraft-cli.exe`) smoke test
        # ------------------------------------------------------------------
        ver = subprocess.run([str(cli_exe), "--version"], capture_output=True, text=True, timeout=30, check=False)
        assert ver.returncode == 0, f"photocraft-cli --version failed: {ver.stderr}"

        info_proc = subprocess.run([str(cli_exe), "info", str(pstrike_path)], capture_output=True, text=True, timeout=60, check=False)
        assert info_proc.returncode == 0, f"photocraft-cli info failed: {info_proc.stderr}"
        info_json = json.loads(info_proc.stdout)
        assert info_json.get("width") == 640 and info_json.get("height") == 480, f"unexpected CLI info: {info_json}"

        cli_png = work / "cli-out.png"
        cli_jpg = work / "cli-out.jpg"
        for dst in (cli_png, cli_jpg):
            conv = subprocess.run([str(cli_exe), "convert", str(pstrike_path), str(dst)], capture_output=True, text=True, timeout=60, check=False)
            assert conv.returncode == 0, f"photocraft-cli convert -> {dst.name} failed: {conv.stderr}"
        assert png_dimensions(cli_png.read_bytes()) == (640, 480)
        assert jpeg_valid(cli_jpg.read_bytes())
        results["checks"]["cli_smoke"] = {
            "version": ver.stdout.strip(),
            "info_size": [info_json["width"], info_json["height"]],
            "png_bytes": cli_png.stat().st_size,
            "jpg_bytes": cli_jpg.stat().st_size,
        }

    return results


def main() -> int:
    parser = argparse.ArgumentParser(description="PhotoStrike Windows E2E smoke test & screenshot capture")
    parser.add_argument("--gui-exe", required=True, type=Path, help="Path to photostrike.exe")
    parser.add_argument("--cli-exe", required=True, type=Path, help="Path to photocraft-cli.exe")
    parser.add_argument("--capture-screenshots", type=Path, default=None, help="Directory to save dark/light PNGs")
    parser.add_argument("--refresh-docs-assets", action="store_true", help="Also refresh docs/assets & assets/screenshots PNGs")
    args = parser.parse_args()

    report = run_smoke(args.gui_exe, args.cli_exe, args.capture_screenshots, args.refresh_docs_assets)
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
