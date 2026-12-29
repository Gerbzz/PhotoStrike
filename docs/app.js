// PhotoStrike • Site Data (grounded in Gerbzz/PhotoStrike workspace)
window.STRIKE_SITE_DATA = {
  meta: {
    name: 'PhotoStrike',
    repo: 'Gerbzz/PhotoStrike',
    logo: 'assets/app-logo.png',
    accent: '#2F7BF5',
    platformShort: 'Windows x64',
    licenseLabel: 'MIT / Apache-2.0',
  },
  captures: [
    {
      id: 'photostrike-layers',
      title: 'Editable .pstrike layers',
      description: 'Keep pixel artwork, live editable type layers, and transform properties together inside one saved .pstrike master document.',
      alt: 'PhotoStrike Windows desktop workspace showing coastal-study.pstrike with two editable type layers above the Background layer',
      still: 'assets/photostrike-layers.png',
    },
    {
      id: 'photostrike-adjustments',
      title: 'Non-destructive adjustments & masks',
      description: 'Stack adjustment layers with editable layer masks, density, and feather sliders right beside the live canvas.',
      alt: 'PhotoStrike Windows desktop showing a Brightness/Contrast adjustment layer and layer mask above editable type layers',
      still: 'assets/photostrike-adjustments.png',
    },
    {
      id: 'photostrike-workspace',
      title: 'Single-window raster workspace',
      description: 'Brush dynamics, color picker, canvas dimensions, and layer controls share one responsive Rust + egui window on Windows.',
      alt: 'PhotoStrike Windows desktop workspace with coastal-study.png open, showing Brush options, Color picker, Canvas properties, and Background layer',
      still: 'assets/photostrike-workspace.png',
    },
    {
      id: 'photostrike-curves',
      title: 'Curves, Vibrance & live histograms',
      description: 'Sculpt per-channel tone curves against live histograms alongside Vibrance, editable typography, shape cards, and Drop Shadow effects.',
      alt: 'Layered composition on Hokusai Great Wave showing Curves editor with live histogram, Vibrance, type layers, shape card, and Drop Shadow',
      still: 'assets/photostrike-curves.jpg',
    },
    {
      id: 'photostrike-masks',
      title: 'Selection-driven masking',
      description: 'Isolate subjects with marquee, lasso, and feathered masks feeding directly into non-destructive Hue/Saturation adjustment layers.',
      alt: 'Composition on Vermeer Girl with a Pearl Earring showing an elliptical selection driving a Hue/Saturation adjustment layer and circular layer mask',
      still: 'assets/photostrike-masks.jpg',
    },
    {
      id: 'photostrike-styles',
      title: 'Layer Styles & live typography',
      description: 'Layer Stroke, Outer Glow, Inner Shadow, and Drop Shadow effects over live editable Character and Paragraph typography.',
      alt: 'Composition on Apollo 8 Earthrise showing the Layer Style dialog with Stroke and Outer Glow enabled over live editable typography',
      still: 'assets/photostrike-styles.jpg',
    },
  ],
  modules: [
    // Category 1: Workspace & Tools (6)
    {
      id: 'photostrike-layers',
      name: 'Layer Stack & .pstrike',
      category: 'Workspace & Tools',
      color: '#2F7BF5',
      meta: 'Native Document · .pstrike / .pcraft',
      summary: 'Hierarchical pixel, type, shape, smart, and adjustment layers saved atomically as .pstrike masters.',
      headline: 'Keep every element editable from first sketch to final flat export.',
      about: 'PhotoStrike models documents as non-destructive layer trees in photocraft-doc. Pixel art, vector shapes, smart objects, adjustment layers, and live type sit in a single stack with per-layer blend modes, opacity, fill, clipping, and lock states.',
      preview: 'assets/photostrike-layers.png',
      plateCaption: 'Windows desktop · coastal-study.pstrike',
      useRealLogo: true,
      features: [
        { title: 'Atomic .pstrike master saves', text: 'Reopening a .pstrike or .pcraft bundle restores every separate layer asset, mask, and text frame intact.' },
        { title: 'Copy-on-write snapshots', text: 'Arc-shared 256×256 pixel tiles make undo history, background jobs, and crash recovery fast and lock-free.' },
        { title: 'Flat export on demand', text: 'Export clean PNG, JPEG, WebP, TIFF, or PDF deliverables without flattening your working master.' },
      ],
      specs: {
        'Primary Format': '.pstrike / .pcraft',
        'Layer Kinds': 'Pixel, Type, Shape, Smart, Adjust',
        'Tile Backing': '256×256 Arc COW',
        'Crates': 'doc · format · compose',
      },
    },
    {
      id: 'photostrike-adjustments',
      name: 'Adjustments & Masks',
      category: 'Workspace & Tools',
      color: '#3B82F6',
      meta: 'Non-Destructive Graph · Layer & Vector Masks',
      summary: 'Live Brightness/Contrast, Levels, Curves, Vibrance, and Hue/Saturation layers with density and feather masks.',
      headline: 'Tune exposure, tone, and color without touching underlying pixels.',
      about: 'Adjustment layers evaluate dynamically inside the compositing graph across 8-bit, 16-bit, and 32-bit float surfaces. Each layer carries an editable raster or vector mask with live Density and Feather controls.',
      preview: 'assets/photostrike-adjustments.png',
      plateCaption: 'Windows desktop · Brightness/Contrast mask',
      features: [
        { title: 'Live mask refinement', text: 'Adjust mask Density and Feather non-destructively while previewing composite results in real time.' },
        { title: 'High-bit-depth math', text: 'Generic sample pipelines preserve shadow and highlight headroom across 8, 16, and 32-bit float documents.' },
        { title: 'Multi-color-mode support', text: 'Adjustments evaluate natively across RGB, Grayscale, CMYK inks, and Lab channels.' },
      ],
      specs: {
        'Bit Depths': '8 / 16 / 32-bit float',
        'Mask Controls': 'Density, Feather, Invert',
        'Evaluation': 'Non-destructive graph',
        'Crates': 'compose · algo · doc',
      },
    },
    {
      id: 'photostrike-workspace',
      name: 'Brush & Paint Engine',
      category: 'Workspace & Tools',
      color: '#60A5FA',
      meta: 'crates/paint · Tablet & Stroke Smoothing',
      summary: 'Pressure-aware dabs, flow, opacity, stroke smoothing, and Wintab pen tablet input in a single desktop canvas.',
      headline: 'Responsive raster painting wired straight to native tablet drivers.',
      about: 'The paint engine pairs deterministic dab stamp rasterization with configurable flow, opacity, spacing, and real-time stroke smoothing. Windows stylus pressure and tilt integrate through craft-tablet Wintab bindings with zero unsafe code in app crates.',
      preview: 'assets/photostrike-workspace.png',
      plateCaption: 'Windows desktop · Brush & Color workspace',
      features: [
        { title: 'Live stroke controls', text: 'Adjust brush size, hardness, blend mode, opacity, flow, and smoothing straight from the top options bar.' },
        { title: 'Wintab tablet support', text: 'Native pen pressure and stylus input on Windows via craft-tablet without third-party browser wrappers.' },
        { title: 'Unified color tools', text: 'Color picker, swatches, gradients, patterns, and foreground/background toggles stay docked beside the canvas.' },
      ],
      specs: {
        'Brush Pipeline': 'Dabs, Dynamics, Smoothing',
        'Tablet Bridge': 'craft-tablet (Wintab)',
        'Color Panels': 'Color, Swatches, Gradients',
        'Crates': 'paint · engine-paint',
      },
    },
    {
      id: 'photostrike-curves',
      name: 'Curves & Color Grading',
      category: 'Workspace & Tools',
      color: '#38BDF8',
      meta: 'crates/compose · Live Histogram',
      summary: 'Per-channel RGB, CMYK, and Lab curves with live histograms, Vibrance, Levels, and color balance.',
      headline: 'Precision tonal shaping backed by live channel histograms.',
      about: 'Shape midtones, contrast, and individual channels with interactive spline curves overlaid directly on the active histogram. Pair Curves with Vibrance, Levels, and calibrated temperature/tint controls inside one live stack.',
      preview: 'assets/photostrike-curves.jpg',
      plateCaption: 'Engine preview · Curves, Vibrance & FX',
      features: [
        { title: 'Per-channel histograms', text: 'Inspect tonal distribution as you move curve points or black/mid/white Levels sliders.' },
        { title: 'Measured color response', text: 'Modern Vibrance and Temperature/Tint sliders use calibrated multi-grid response tables.' },
        { title: 'Clipping masks', text: 'Restrict any adjustment layer to the layer directly beneath it with one toggle.' },
      ],
      specs: {
        'Channels': 'RGB, Red, Green, Blue, CMYK, Lab',
        'Controls': 'Curves, Levels, Vibrance',
        'Preview': 'Live histogram + GPU composite',
        'Sample Art': 'Hokusai (Public Domain)',
      },
    },
    {
      id: 'photostrike-masks',
      name: 'Selections & Cutouts',
      category: 'Workspace & Tools',
      color: '#2563EB',
      meta: 'crates/algo · Select & Mask',
      summary: 'Marquee, lasso, selection brush, quick mask, and edge-refining cutouts feeding directly into layer masks.',
      headline: 'Clean isolations from quick selections to feathered masks.',
      about: 'Combine rectangular and elliptical marquees, polygonal lasso, selection brush, color range, and quick mask overlays to isolate subjects accurately and convert any selection straight into a live layer mask.',
      preview: 'assets/photostrike-masks.jpg',
      plateCaption: 'Engine preview · Selection & Hue/Sat mask',
      features: [
        { title: 'Marching-ants overlays', text: 'Tools emit lightweight overlay primitives rendered crisply over zoomed canvases.' },
        { title: 'Anti-aliased feathering', text: 'Control selection feathering and anti-aliasing before generating or refining masks.' },
        { title: 'One-click mask binding', text: 'Attach an active selection directly to new adjustment layers for localized color edits.' },
      ],
      specs: {
        'Selection Tools': 'Marquee, Lasso, Brush, Quick Mask',
        'Refinement': 'Select & Mask, Feather, Anti-alias',
        'Mask Targets': 'Pixel, Adjustment, Group layers',
        'Sample Art': 'Vermeer (Public Domain)',
      },
    },
    {
      id: 'photostrike-styles',
      name: 'Layer Styles & Type',
      category: 'Workspace & Tools',
      color: '#818CF8',
      meta: 'crates/text · Non-Destructive FX',
      summary: 'Live editable typography with OpenType shaping plus Stroke, Outer Glow, Inner Shadow, and Drop Shadow effects.',
      headline: 'Crisp desktop typography paired with live non-destructive layer effects.',
      about: 'Type layers use Parley, Skrifa, and HarfRust for OpenType shaping, tracking, leading, alignment, and system font discovery. Layer Styles add live Stroke, Bevel & Emboss, Inner/Outer Glow, Color/Gradient Overlay, and Drop Shadow.',
      preview: 'assets/photostrike-styles.jpg',
      plateCaption: 'Engine preview · Layer Style & Type inspector',
      features: [
        { title: 'Re-editable type layers', text: 'Edit font family, weight, size, tracking, and paragraph alignment at any time after saving.' },
        { title: 'Stackable layer effects', text: 'Toggle Stroke, Outer Glow, Inner Glow, Satin, Overlay, and Drop Shadow with blend modes and opacity.' },
        { title: 'PSD & ASL interoperability', text: 'Reads and writes .asl layer style libraries and preserves layer effects in PSD exchange.' },
      ],
      specs: {
        'Text Stack': 'parley · skrifa · harfrust',
        'Style Effects': 'Stroke, Glow, Shadow, Bevel, Overlay',
        'Style Presets': '.asl read / write',
        'Sample Art': 'NASA Apollo 8 (Public Domain)',
      },
    },

    // Category 2: Rust Architecture (6)
    {
      id: 'crate-ui-egui',
      name: 'photocraft-ui-egui',
      category: 'Rust Architecture',
      color: '#2F7BF5',
      meta: 'Rust Crate · egui / eframe / wgpu',
      summary: 'Immediate-mode desktop workspace, panels, menus, dialogs, and embedded PhotoStrike branding without a webview.',
      headline: 'Zero Electron overhead — one native Rust UI rendered straight on wgpu.',
      about: 'photocraft-ui-egui implements the full desktop shell: floating and docked panels, 628 mapped menu entries, customizable dark and light themes, schema-driven filter dialogs, and the embedded PhotoStrike icon and window title bar.',
      preview: 'assets/photostrike-workspace.png',
      plateCaption: 'crates/ui-egui · Native desktop shell',
      useRealLogo: true,
      features: [
        { title: 'No webview runtime', text: 'Compiles directly to native x64 machine code with egui and eframe on wgpu.' },
        { title: 'Schema-driven dialogs', text: 'Filter, adjustment, and export dialogs bind directly to typed engine parameter schemas.' },
        { title: 'Approved brand integration', text: 'Embeds the 512×512 PhotoStrike title-bar mark and routes links cleanly to Gerbzz/PhotoStrike.' },
      ],
      specs: {
        'UI Toolkit': 'egui 0.37 / eframe',
        'Renderer': 'wgpu hardware surface',
        'Safety Lint': '#![forbid(unsafe_code)]',
        'Path': 'crates/ui-egui',
      },
    },
    {
      id: 'crate-gpu',
      name: 'photocraft-gpu & compose',
      category: 'Rust Architecture',
      color: '#38BDF8',
      meta: 'Rust Crates · wgpu + CPU Oracle',
      summary: 'Hardware-accelerated wgpu compositing verified against the deterministic multi-threaded CPU compositor.',
      headline: 'GPU speed validated pixel-for-pixel against a deterministic CPU reference.',
      about: 'Every blend mode and adjustment shares a single #[repr(C)] parameter struct between the Rayon-parallel CPU reference compositor (photocraft-compose) and WGSL shaders in photocraft-gpu, verified within <= 1/255 tolerance.',
      preview: 'assets/photostrike-curves.jpg',
      plateCaption: 'crates/gpu + crates/compose',
      features: [
        { title: 'Shared parameter structs', text: 'CPU and GPU paths read identical bytemuck::Pod parameter structs so preview matches export.' },
        { title: 'Deterministic noise & filters', text: 'Coordinate-hashed math produces consistent results across CPU thread counts and GPUs.' },
        { title: 'Display color conversion', text: 'GPU display pipelines execute ICC matrix/shaper stages with 3D LUT fallback.' },
      ],
      specs: {
        'GPU Backend': 'wgpu / WGSL shaders',
        'CPU Reference': 'Rust + Rayon parallel tiles',
        'Parity Target': '≤ 1/255 CPU vs GPU',
        'Paths': 'crates/gpu · crates/compose',
      },
    },
    {
      id: 'crate-raster',
      name: 'photocraft-raster & doc',
      category: 'Rust Architecture',
      color: '#3B82F6',
      meta: 'Rust Crates · Copy-on-Write 256² Tiles',
      summary: 'Arc-shared sparse 256×256 tile store with 8/16/32-bit sample depths and O(layers) undo snapshots.',
      headline: 'Engineered from day one for high bit depths and PSB-scale canvases.',
      about: 'Instead of flat monolithic bitmaps, photocraft-raster stores sparse 256×256 Arc-shared tiles with 64-bit tile coordinates, mip pyramids, and damage tracking. Large metadata payloads in photocraft-doc are also Arc-shared.',
      preview: 'assets/photostrike-layers.png',
      plateCaption: 'crates/raster + crates/doc',
      features: [
        { title: 'Runtime PixelFormat', text: 'Supports U8, U16, F16, and F32 sample depths across dynamic channel counts and spot inks.' },
        { title: 'O(layers) snapshots', text: 'Taking a document snapshot for undo or autosave clones Arc handles rather than copying gigabytes of pixels.' },
        { title: '64-bit sparse coordinates', text: 'Supports canvases up to 300,000 × 300,000 px without requiring one contiguous allocation.' },
      ],
      specs: {
        'Tile Geometry': '256×256 sparse COW',
        'Sample Depths': 'U8 · U16 · F16 · F32',
        'Max Canvas': '300,000 × 300,000 px',
        'Paths': 'crates/raster · crates/doc',
      },
    },
    {
      id: 'crate-engine',
      name: 'photocraft-engine & ops',
      category: 'Rust Architecture',
      color: '#60A5FA',
      meta: 'Rust Crates · ~700 Typed Commands',
      summary: 'Headless command bus, reversible history transactions, shortcuts, and shared dispatch for GUI, CLI, and automation.',
      headline: 'Engine-first architecture where every action is a typed, reversible command.',
      about: 'The workspace splits session logic cleanly across photocraft-engine, engine-core, engine-paint, engine-vector, and ops. Menus, shortcuts, recorded .atn actions, the headless CLI, and automation all dispatch the same CommandId registry.',
      preview: 'assets/photostrike-adjustments.png',
      plateCaption: 'crates/engine + crates/ops',
      features: [
        { title: 'Unified CommandId bus', text: 'Roughly 700 registered typed commands power UI actions, macros, and headless batch execution.' },
        { title: 'Transactional history', text: 'Reversible operations in photocraft-ops group multi-step edits into clean undo/redo steps.' },
        { title: 'Photoshop Actions (.atn)', text: 'Reads and writes .atn action files with 145 mapped playback events.' },
      ],
      specs: {
        'Command Surface': '~700 typed CommandSpecs',
        'History Model': 'Reversible transactions',
        'Action Scripts': '.atn read / write',
        'Paths': 'crates/engine* · crates/ops',
      },
    },
    {
      id: 'crate-vector',
      name: 'photocraft-vector & algo',
      category: 'Rust Architecture',
      color: '#6366F1',
      meta: 'Rust Crates · Bezier, Filters & Warp',
      summary: 'Editable Bezier paths and vector shapes via vello_cpu/kurbo alongside Rayon-parallel filters, blur, heal, and warp.',
      headline: 'Vector precision and pixel processing in one pure-Rust core.',
      about: 'photocraft-vector rasterizes editable shape layers, strokes, Boolean path operations, and SVG geometry with kurbo and vello_cpu, while photocraft-algo implements filters, resampling, inpainting, healing, and perspective warp.',
      preview: 'assets/photostrike-styles.jpg',
      plateCaption: 'crates/vector + crates/algo',
      features: [
        { title: 'Editable SVG & shapes', text: 'Imports SVG artwork as editable shape layers or vector smart objects with path Boolean ops.' },
        { title: 'Parallel pixel filters', text: 'Gaussian/box/iris blur, sharpen, distort, twirl, halftone, and warp run across CPU cores via Rayon.' },
        { title: 'Zero unsafe core crates', text: 'Workspace Rust lints forbid unsafe code across PhotoStrike engine and algorithm crates.' },
      ],
      specs: {
        'Vector Engine': 'kurbo + vello_cpu',
        'Filter Parallelism': 'Rayon multi-core CPU',
        'Warp & Heal': 'Inpaint, Perspective, Cylinder',
        'Paths': 'crates/vector · crates/algo',
      },
    },
    {
      id: 'app-binaries',
      name: 'photostrike & photocraft-cli',
      category: 'Rust Architecture',
      color: '#2563EB',
      meta: 'Windows x64 Executables · Static CRT',
      summary: 'Native GUI executable and headless batch CLI compiled with embedded icons, HEIF decoding, and portable mode.',
      headline: 'Two native binaries shipped together in one portable Windows x64 ZIP.',
      about: 'apps/photocraft builds the GUI desktop executable photostrike.exe (Win32 GUI subsystem), while apps/photocraft-cli builds photocraft-cli.exe (console subsystem) for headless conversion, inspection, and batch automation.',
      preview: 'assets/photostrike-masks.jpg',
      plateCaption: 'apps/photocraft + apps/photocraft-cli',
      useRealLogo: true,
      features: [
        { title: 'Static CRT Windows builds', text: 'Compiled with +crt-static and thin LTO on Rust 1.100.0 so releases launch cleanly with no extra VC++ runtime setup.' },
        { title: 'Verified PE icon frames', text: 'CI validates COFF x64 headers, PE subsystems, and all 7 embedded PhotoStrike ICO sizes via scripts/check_windows_icon.py.' },
        { title: 'Headless batch CLI', text: 'Convert formats, strip metadata (--metadata none), inspect files, and run batch scripts directly from PowerShell.' },
      ],
      specs: {
        'GUI Binary': 'photostrike.exe (Win32 GUI)',
        'CLI Binary': 'photocraft-cli.exe (Console)',
        'Toolchain': 'Rust 1.100.0 · Edition 2024',
        'Release Zip': 'PhotoStrike-windows-x64.zip',
      },
    },

    // Category 3: Formats & Portability (6)
    {
      id: 'format-pstrike',
      name: '.pstrike & .pcraft Bundles',
      category: 'Formats & Portability',
      color: '#2F7BF5',
      meta: 'crates/format · Atomic Master Saves',
      summary: 'Native layered document format preserving masks, type, effects, and metadata with full .pcraft compatibility.',
      headline: 'Keep an editable master with atomic saves and crash recovery.',
      about: 'PhotoStrike registers .pstrike as its first-class editable project format while keeping direct read/write support for upstream .pcraft bundles across Open, Save As, batch operations, artboards, and automation.',
      preview: 'assets/photostrike-layers.png',
      plateCaption: 'Native master format · .pstrike',
      features: [
        { title: 'Full .pcraft compatibility', text: 'Open, edit, and save either .pstrike or .pcraft projects seamlessly with zero conversion step.' },
        { title: 'Atomic write safety', text: 'Atomic bundle writes and local crash-recovery autosaves protect work in progress.' },
        { title: 'Lossless metadata retention', text: 'Preserves layers, masks, type geometry, ICC profiles, guides, and XMP/EXIF records.' },
      ],
      specs: {
        'Extensions': '.pstrike · .pcraft',
        'Save Safety': 'Atomic writes + recovery',
        'Compatibility': 'Read & write both bundles',
        'Crates': 'format · io · engine-core',
      },
    },
    {
      id: 'format-psd',
      name: 'PSD & PSB Exchange',
      category: 'Formats & Portability',
      color: '#38BDF8',
      meta: 'craft-psd + crates/io · 1/8/16/32-bit',
      summary: 'Reads and writes layered PSD/PSB files with groups, masks, smart filters, spot channels, and 4 GB+ PSB switching.',
      headline: 'Broad clean-room PSD and PSB interoperability tested against oracle corpora.',
      about: 'Built on craft-psd and crates/io, PhotoStrike decodes and writes layered PSD and PSB documents including groups, vector masks, adjustment layers, smart objects, 53 mapped smart filters, spot channels, and verbatim unknown blocks.',
      preview: 'assets/photostrike-curves.jpg',
      plateCaption: 'PSD / PSB layered exchange',
      features: [
        { title: 'Automatic PSB switching', text: 'Automatically promotes documents above 2 GB to PSB format; tested up to 4.4 GB PSB fixtures.' },
        { title: 'Smart objects & filters', text: 'Round-trips smart object warps (including Cylinder) and 53 mapped PSD smart filters.' },
        { title: 'Honest alpha parity tracking', text: 'Continuously audited against Photoshop and psd-tools corpora; open edge cases are tracked transparently in docs/file-format-parity.md.' },
      ],
      specs: {
        'Color Modes': 'Bitmap, Gray, Indexed, RGB, CMYK, Lab',
        'Bit Depths': '1 / 8 / 16 / 32-bit',
        'Large Files': 'PSB auto-switch (> 2 GB)',
        'Crates': 'craft-psd · photocraft-io',
      },
    },
    {
      id: 'format-raw',
      name: 'Camera RAW & HEIF',
      category: 'Formats & Portability',
      color: '#60A5FA',
      meta: 'crates/raw + craft-heif · Pure Rust',
      summary: 'Decodes DNG, CR2, NEF, ARW, RAF, RW2, PEF, and HEIC/HEIF photos with .xmp sidecar crop support.',
      headline: 'Develop camera negatives and modern phone photos directly in Rust.',
      about: 'The pure-Rust raw decoder handles DNG (including lossy JPEG tiles), Canon CR2, Nikon NEF/NRW, Sony ARW, Fujifilm RAF (Bayer and X-Trans), Panasonic RW2, Pentax PEF, Olympus ORF, and Hasselblad 3FR/FFF, while official Windows releases enable craft-heif for 8/16-bit HEIC/HEIF photos.',
      preview: 'assets/photostrike-adjustments.png',
      plateCaption: 'Camera RAW & HEIF decode pipeline',
      features: [
        { title: 'Open-time RAW tuning', text: 'Adjust Exposure, Temperature, and Tint before opening into a 16-bit ProPhoto working document.' },
        { title: 'XMP sidecar awareness', text: 'Reads .xmp sidecar crop and development settings and preserves EXIF/XMP/IPTC metadata on export.' },
        { title: 'Built-in HEIF decoding', text: 'Windows releases compile with --features heif enabled for modern iPhone and camera HEIC images.' },
      ],
      specs: {
        'RAW Formats': 'DNG, CR2, NEF, ARW, RAF, RW2, PEF',
        'Modern Mobile': 'HEIC / HEIF (8/16-bit)',
        'Sidecars': '.xmp crop & develop sync',
        'Crates': 'raw · craft-heif · craft-develop',
      },
    },
    {
      id: 'format-open',
      name: 'Open & Studio Formats',
      category: 'Formats & Portability',
      color: '#818CF8',
      meta: 'crates/io · PNG, TIFF, WebP, SVG, PDF, Affinity',
      summary: 'Flat and layered codecs spanning PNG, JPEG, WebP, TIFF, OpenEXR, SVG, PDF, OpenRaster, Paint.NET, and Affinity import.',
      headline: 'Open studio handoffs and web deliverables without format friction.',
      about: 'Beyond .pstrike and PSD, PhotoStrike reads and writes PNG, JPEG, WebP (lossy & lossless), layered/BigTIFF, OpenEXR, Radiance HDR, DPX/Cineon, DDS textures, OpenRaster (.ora), ICO, and QOI, plus native import for SVG, PDF/EPS/AI, Paint.NET (.pdn), and Affinity (.afphoto/.afdesign/.afpub) documents.',
      preview: 'assets/photostrike-styles.jpg',
      plateCaption: 'Multi-format studio import & export',
      features: [
        { title: 'Affinity & PDN import', text: 'Opens Affinity container v8–12 artboards, shapes, masks, and type natively alongside Paint.NET (.pdn) and OpenRaster (.ora).' },
        { title: 'Print & cinema formats', text: 'Handles 16/32f TIFF with spot channels, OpenEXR/Cryptomatte, 10-bit DPX/Cineon, and spot-plate PDF export.' },
        { title: 'Live export sizing', text: 'Export As and JPEG Options show estimated file size and let you strip or retain XMP/EXIF metadata.' },
      ],
      specs: {
        'Web & Raster': 'PNG, JPEG, WebP, GIF, BMP, ICO, QOI',
        'Pro & Cinema': 'TIFF/BigTIFF, EXR, HDR, DPX, DDS, PDF',
        'Layered Import': 'ORA, PDN, Affinity .af*, SVG',
        'Crates': 'io · craft-image-codecs · craft-affinity',
      },
    },
    {
      id: 'color-icc',
      name: 'ICC Color Management',
      category: 'Formats & Portability',
      color: '#3B82F6',
      meta: 'crates/color + craft-cms · RGB / CMYK / Lab',
      summary: 'Document-level ICC profiles, gamma or linear compositing, and GPU display conversion across RGB, Gray, CMYK, and Lab.',
      headline: 'Color-managed from document working space to GPU display output.',
      about: 'Every PhotoStrike document carries an ICC color profile managed by craft-cms. Working-space compositing supports gamma or linear blending while keeping display profile transforms isolated in the final render pass.',
      preview: 'assets/photostrike-masks.jpg',
      plateCaption: 'ICC profile & multi-mode color engine',
      features: [
        { title: 'Built-in public-domain profiles', text: 'Ships sRGB, ProPhoto, and CMYK ICC profiles generated in pure Rust with CC0-1.0 dedication.' },
        { title: 'CMYK & Lab awareness', text: 'Stores and composites CMYK inks, Lab channels, and spot channels without forcing destructive RGB flattening.' },
        { title: 'Consistent print & web handoff', text: 'Preserves embedded ICC profiles and DPI resolution tags across PNG, JPEG, TIFF, and PDF exports.' },
      ],
      specs: {
        'CMS Engine': 'craft-cms (Pure Rust)',
        'Color Models': 'RGB, Gray, CMYK, Lab, Indexed, Spot',
        'Blending': 'Gamma or Linear per document',
        'Crates': 'color · craft-cms · gpu',
      },
    },
    {
      id: 'portable-isolation',
      name: 'Portable Mode & Data Isolation',
      category: 'Formats & Portability',
      color: '#2563EB',
      meta: 'Windows x64 · Zero External Updaters',
      summary: 'Isolated %APPDATA%\\PhotoStrike settings, crash recovery, portable PhotoStrikeData folder mode, and disabled upstream auto-updaters.',
      headline: 'Clean, predictable storage with zero surprise background updaters.',
      about: 'PhotoStrike keeps its configuration, brush presets, and crash recovery cleanly isolated from upstream PhotoCraft installations. Keep portable.txt beside photostrike.exe for a self-contained folder, or remove it to use standard Windows per-user AppData paths.',
      preview: 'assets/photostrike-workspace.png',
      plateCaption: 'Portable & per-user Windows isolation',
      useRealLogo: true,
      features: [
        { title: 'True portable ZIP', text: 'With portable.txt or PhotoStrike.portable beside the exe, all state stays inside PhotoStrikeData with zero AppData writes.' },
        { title: 'Isolated AppData paths', text: 'Standard mode stores settings in %APPDATA%\\PhotoStrike and recovery autosaves in %LOCALAPPDATA%\\PhotoStrike\\Recovery.' },
        { title: 'Offline-first release hygiene', text: 'Upstream auto-update checks are disabled in source, and releases publish SHA256SUMS.txt and build-manifest.json.' },
      ],
      specs: {
        'Portable Marker': 'portable.txt / PhotoStrike.portable',
        'Portable Data': '.\\PhotoStrikeData',
        'Standard Config': '%APPDATA%\\PhotoStrike',
        'Env Override': 'PHOTOSTRIKE_CONFIG_DIR',
      },
    },
  ],
};

// PhotoStrike • Interactive gallery, 3D orbital canvas, and project index
(() => {
  'use strict';

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let REDUCED_MOTION = motion.matches;
  let playRecordings = !motion.matches;
  motion.addEventListener('change', () => {
    REDUCED_MOTION = motion.matches;
    playRecordings = !motion.matches;
  });

  function hexToRgb(hex) {
    const clean = String(hex || '#2F7BF5').replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return [47, 123, 245];
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  }

  const SITE_META = window.STRIKE_SITE_DATA?.meta || {};
  const MODULES = (window.STRIKE_SITE_DATA?.modules || []).map((m, index) => ({
    ...m,
    index,
    plateNum: String(index + 1).padStart(2, '0'),
    rgb: hexToRgb(m.color || SITE_META.accent || '#2F7BF5'),
  }));
  const MODULE_BY_ID = new Map(MODULES.map((m) => [m.id, m]));
  const captures = window.STRIKE_SITE_DATA?.captures || [];
  const stills = new Map(captures.filter((item) => item.still).map((item) => [item.id, item.still]));
  const logo = SITE_META.logo || 'assets/app-logo.png';
  const accentRgb = hexToRgb(SITE_META.accent || '#2F7BF5');

  const TINT_COLORS = {
    obsidian: [7, 8, 12],
    slate: [11, 15, 23],
    prussian: [10, 22, 29],
    bronze: [22, 17, 13],
    indigo: [11, 16, 32],
  };

  const plateImageCache = new Map();
  const realLogoImg = new Image();
  realLogoImg.decoding = 'async';
  realLogoImg.src = logo;

  function getCachedImage(src) {
    if (!src) return realLogoImg;
    if (plateImageCache.has(src)) return plateImageCache.get(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    plateImageCache.set(src, img);
    return img;
  }

  for (const mod of MODULES) {
    mod.canvasPlate = stills.get(mod.id) || mod.preview;
    mod.iconUrl = mod.useRealLogo ? logo : mod.canvasPlate;
    mod.haloRgb = mod.rgb;
    getCachedImage(mod.canvasPlate);
  }

  function traceRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawStrikePlate(ctx, img, cx, cy, w, h, isHovered, hoverT) {
    const x = cx - w * 0.5;
    const y = cy - h * 0.5;
    const r = clamp(w * 0.085, 5, 12);

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
    ctx.shadowBlur = isHovered ? 24 : 14;
    ctx.shadowOffsetY = isHovered ? 10 : 6;

    // Dark obsidian backing frame
    traceRoundedRect(ctx, x, y, w, h, r);
    ctx.fillStyle = '#0b0e15';
    ctx.fill();
    ctx.restore();

    // Clipped real Strike screenshot (cover crop anchored near top HUD bar)
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      traceRoundedRect(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(3, r - 1));
      ctx.clip();

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = w / h;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      let sx = 0;
      let sy = 0;
      if (imgRatio > boxRatio) {
        sw = img.naturalHeight * boxRatio;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / boxRatio;
        sy = 0;
      }
      ctx.drawImage(img, sx, sy, sw, sh, x + 1, y + 1, w - 2, h - 2);

      // Subtle glass top highlight sheen
      const sheen = ctx.createLinearGradient(x, y, x, y + h * 0.4);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(x + 1, y + 1, w - 2, h * 0.4);
      ctx.restore();
    }

    // Crisp smoked-glass bezel border (glows PhotoStrike accent when hovered)
    ctx.save();
    traceRoundedRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r);
    ctx.strokeStyle = hoverT > 0.04
      ? `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(0.35 + 0.6 * hoverT).toFixed(3)})`
      : 'rgba(244, 241, 234, 0.22)';
    ctx.lineWidth = hoverT > 0.04 ? 1.5 : 1;
    ctx.stroke();

    if (hoverT > 0.04) {
      traceRoundedRect(ctx, x - 5, y - 5, w + 10, h + 10, r + 5);
      ctx.strokeStyle = `rgba(244, 241, 234, ${(0.75 * hoverT).toFixed(3)})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();
    }
    ctx.restore();
  }

  const IDLE_SPHERE_SPEED = 0.00084;

  class StrikeSpatialEngine {
    constructor(canvas, onSelectId) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.onSelectId = onSelectId;

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.bgRgb = [...TINT_COLORS.obsidian];
      this.targetBgRgb = [...TINT_COLORS.obsidian];

      this.scrollProgress = 0;
      this.heroCalm = 1;
      this.sphereWeight = 0;
      this.galleryWeight = 0;

      this.pointerX = 0;
      this.pointerY = 0;
      this.clientX = -999;
      this.clientY = -999;
      this.smoothPointerX = 0;
      this.smoothPointerY = 0;
      this.pointerOverInteractiveDom = false;

      this.rotY = 0.42;
      this.rotX = -0.16;
      this.velY = 0;
      this.velX = 0;
      this.sphereSpinSpeed = IDLE_SPHERE_SPEED;
      this.sphereTiltX = 0;
      this.sphereTiltY = 0;
      this.orbitPhase = 0;
      this.sphereCenterX = this.width * 0.65;
      this.sphereCenterY = this.height * 0.5;
      this.sphereRadius = Math.min(this.width * 0.275, this.height * 0.37);

      this.isDragging = false;
      this.dragMoved = false;
      this.dragCoast = false;
      this.lastDragX = 0;
      this.lastDragY = 0;
      this.lastFrameTime = 0;

      this.hitTargets = [];
      this.hoveredHit = null;
      this.pinnedSphereNode = null;
      this._lastTipId = '';

      this.tipEl = document.getElementById('nv-canvas-tip');
      this.tipDotEl = document.getElementById('nv-canvas-tip-dot');
      this.tipTitleEl = document.getElementById('nv-canvas-tip-title');
      this.tipSubEl = document.getElementById('nv-canvas-tip-sub');

      this._buildGalleryNodes();
      this._buildSphereNodes();
      this._resize();
      this._bindEvents();
    }

    _buildGalleryNodes() {
      // Keep the peripheral thumbnails out of the central capture.
      const slots = [
        { isLogo: true,  xNorm: -0.84, yNorm: -0.44, zBase: 0.55, size: 84 },
        { isLogo: false, xNorm:  0.86, yNorm: -0.38, zBase: 0.96, size: 158 },
        { isLogo: false, xNorm: -0.86, yNorm:  0.36, zBase: 1.42, size: 164 },
        { isLogo: true,  xNorm:  0.84, yNorm:  0.34, zBase: 1.88, size: 86 },
        { isLogo: false, xNorm: -0.80, yNorm: -0.14, zBase: 2.34, size: 162 },
        { isLogo: false, xNorm:  0.82, yNorm: -0.22, zBase: 2.82, size: 156 },
        { isLogo: false, xNorm: -0.84, yNorm:  0.44, zBase: 3.30, size: 156 },
        { isLogo: true,  xNorm:  0.85, yNorm:  0.40, zBase: 3.78, size: 84 },
        { isLogo: false, xNorm: -0.82, yNorm: -0.40, zBase: 4.26, size: 152 },
        { isLogo: false, xNorm:  0.84, yNorm:  0.08, zBase: 4.74, size: 166 },
        { isLogo: true,  xNorm: -0.84, yNorm:  0.14, zBase: 5.22, size: 82 },
        { isLogo: false, xNorm:  0.80, yNorm: -0.42, zBase: 5.70, size: 158 },
      ];
      const curated = slots.map((s, idx) => ({ ...s, id: (MODULES[idx % MODULES.length] || MODULES[0]).id }));

      this.galleryNodes = curated.map((c, i) => ({
        mod: MODULE_BY_ID.get(c.id) || MODULES[0],
        isLogo: c.isLogo,
        xNorm: c.xNorm,
        yNorm: c.yNorm,
        zBase: c.zBase,
        size: c.size,
        driftSeed: i * 1.43,
      }));

      this.ambientMotes = [];
      for (let i = 0; i < 18; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        this.ambientMotes.push({
          xNorm: side * (0.64 + ((i * 19) % 30) / 100),
          yNorm: -0.68 + ((i * 37) % 136) / 100,
          zBase: 0.45 + i * 0.42,
          r: 1.4 + (i % 3) * 0.7,
          warm: i % 3 === 0,
        });
      }
    }

    _buildSphereNodes() {
      this.sphereNodes = [];
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const count = MODULES.length;

      // 18 Strike modules orbiting as real framed Strike live captures + iconic Strike Orbital Badges
      for (let i = 0; i < count; i++) {
        const mod = MODULES[i];
        const isLogo = Boolean(mod.useRealLogo);
        const y = 1 - (i / Math.max(1, count - 1)) * 1.72 - 0.14;
        const r = Math.sqrt(Math.max(0.02, 1 - y * y));
        const theta = goldenAngle * i;
        this.sphereNodes.push({
          mod,
          isLogo,
          x: Math.cos(theta) * r,
          y,
          z: Math.sin(theta) * r,
          size: isLogo ? 52 : 76,
          hoverScale: 1,
          isPrimary: true,
          isStar: false,
          pinBlend: 0,
          pinX: 0,
          pinY: 0,
          pinSize: 0,
        });
      }

        const starCount = 46;
      for (let i = 0; i < starCount; i++) {
        const mod = MODULES[i % count];
        const y = 1 - ((i + 0.5) / starCount) * 1.92;
        const r = Math.sqrt(Math.max(0.01, 1 - y * y));
        const theta = goldenAngle * (i + count) + 0.45;
        const shellR = i % 3 === 0 ? 1.12 : 0.84;
        this.sphereNodes.push({
          mod,
          isLogo: false,
          x: Math.cos(theta) * r * shellR,
          y: y * shellR,
          z: Math.sin(theta) * r * shellR,
          size: i % 4 === 0 ? 22 : 16,
          warmStar: i % 4 === 0,
          hoverScale: 1,
          isPrimary: false,
          isStar: true,
          pinBlend: 0,
          pinX: 0,
          pinY: 0,
          pinSize: 0,
        });
      }
    }

    _resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.pinnedSphereNode = null;
    }

    _isInteractiveDom(target) {
      if (!target || !(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, dialog, video, details, summary, input, header, .nv-overlay-backdrop, .nv-about-card, .nv-chapters-drawer, .nv-scrubber, .nv-archive-section'
        )
      );
    }

    _bindEvents() {
      window.addEventListener('resize', () => this._resize(), { passive: true });

      window.addEventListener('pointermove', (e) => {
        this.clientX = e.clientX;
        this.clientY = e.clientY;
        this.pointerX = (e.clientX / (this.width || 1) - 0.5) * 2;
        this.pointerY = (e.clientY / (this.height || 1) - 0.5) * 2;
        this.pointerOverInteractiveDom = this._isInteractiveDom(e.target);

        if (this.isDragging) {
          const dx = e.clientX - this.lastDragX;
          const dy = e.clientY - this.lastDragY;
          if (Math.abs(dx) + Math.abs(dy) > 3) {
            this.dragMoved = true;
            this.pinnedSphereNode = null;
          }
          this.rotY += dx * 0.0062;
          this.rotX = clamp(this.rotX + dy * 0.0046, -1.12, 1.12);
          this.velY = dx * 0.0022;
          this.velX = dy * 0.0016;
          this.lastDragX = e.clientX;
          this.lastDragY = e.clientY;
        }

        this._updateHover(e.target);
      }, { passive: true });

      const clearPointer = () => {
        this.isDragging = false;
        this.dragMoved = false;
        document.body.classList.remove('is-sphere-grabbing');
        this.clientX = -999;
        this.clientY = -999;
        this.pointerOverInteractiveDom = false;
        this.hoveredHit = null;
        this.pinnedSphereNode = null;
        document.body.classList.remove('is-canvas-hover', 'is-sphere-grab');
        this._hideTip();
      };

      document.addEventListener('mouseleave', clearPointer);
      window.addEventListener('blur', clearPointer);
      window.addEventListener('pointercancel', clearPointer);

      window.addEventListener('pointerdown', (e) => {
        if (this.sphereWeight > 0.42 && !this._isInteractiveDom(e.target) && e.button === 0) {
          this.isDragging = true;
          this.dragMoved = false;
          this.dragCoast = false;
          this.lastDragX = e.clientX;
          this.lastDragY = e.clientY;
          document.body.classList.add('is-sphere-grabbing');
        }
      });

      window.addEventListener('pointerup', () => {
        if (this.isDragging) {
          this.isDragging = false;
          this.dragCoast = this.dragMoved && (Math.abs(this.velY) + Math.abs(this.velX) > 0.00045);
          document.body.classList.remove('is-sphere-grabbing');
        }
      });

      window.addEventListener('click', (e) => {
        if (this.dragMoved) {
          this.dragMoved = false;
          return;
        }
        if (this._isInteractiveDom(e.target)) return;
        const hit = this._hitTest(e.clientX, e.clientY);
        if (hit) {
          this.onSelectId(hit.mod.id);
        }
      });
    }

    _hitTest(x, y) {
      // Check currently pinned foreground plate/badge FIRST so orbiting background plates never steal focus
      if (this.sphereWeight > 0.35 && this.pinnedSphereNode && !this.dragMoved) {
        const pinned = this.pinnedSphereNode;
        const baseSize = pinned.pinSize || pinned.size;
        const drawW = baseSize * (pinned.hoverScale || 1);
        const drawH = pinned.isLogo ? drawW : drawW * 0.625;
        const halfW = Math.max(drawW * 0.5 + 10, 30);
        const halfH = Math.max(drawH * 0.5 + 10, 24);
        if (x >= pinned.pinX - halfW && x <= pinned.pinX + halfW && y >= pinned.pinY - halfH && y <= pinned.pinY + halfH) {
          return {
            mod: pinned.mod,
            node: pinned,
            cx: pinned.pinX,
            cy: pinned.pinY,
            size: baseSize,
            isSphere: true,
            isPinned: true,
          };
        }
      }

      for (let i = this.hitTargets.length - 1; i >= 0; i--) {
        const t = this.hitTargets[i];
        if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) {
          return t;
        }
      }
      return null;
    }

    _applyHoverHit(hit) {
      if (hit && hit.isSphere && hit.node && this.sphereWeight > 0.35 && !this.isDragging) {
        if (this.pinnedSphereNode !== hit.node) {
          hit.node.pinX = hit.cx;
          hit.node.pinY = hit.cy;
          hit.node.pinSize = hit.size;
          hit.node.pinBlend = 1;
          this.pinnedSphereNode = hit.node;
        }
      } else {
        this.pinnedSphereNode = null;
      }

      this.hoveredHit = hit;

      if (hit) {
        document.body.classList.add('is-canvas-hover');
        document.body.classList.remove('is-sphere-grab');
        if (this.tipEl && this.tipTitleEl && this.tipSubEl) {
          if (this._lastTipId !== hit.mod.id) {
            this._lastTipId = hit.mod.id;
            this.tipTitleEl.textContent = hit.mod.name;
            this.tipSubEl.textContent = `${hit.mod.category} · Click to inspect`;
            if (this.tipDotEl) {
              this.tipDotEl.style.background = hit.mod.color;
              this.tipDotEl.style.color = hit.mod.color;
            }
          }
          const tx = clamp(this.clientX + 16, 12, this.width - 256);
          const ty = clamp(this.clientY - 48, 12, this.height - 68);
          this.tipEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
          this.tipEl.classList.add('is-visible');
          this.tipEl.setAttribute('aria-hidden', 'false');
        }
      } else {
        document.body.classList.remove('is-canvas-hover');
        if (this.sphereWeight > 0.45 && !this.isDragging) {
          document.body.classList.add('is-sphere-grab');
        } else {
          document.body.classList.remove('is-sphere-grab');
        }
        this._hideTip();
      }
    }

    _updateHover(domTarget) {
      if (this._isInteractiveDom(domTarget)) {
        this.hoveredHit = null;
        this.pinnedSphereNode = null;
        document.body.classList.remove('is-canvas-hover', 'is-sphere-grab');
        this._hideTip();
        return;
      }
      this._applyHoverHit(this._hitTest(this.clientX, this.clientY));
    }

    _hideTip() {
      if (!this.tipEl) return;
      this._lastTipId = '';
      this.tipEl.classList.remove('is-visible');
      this.tipEl.setAttribute('aria-hidden', 'true');
    }

    setTargetTint(rgb) {
      this.targetBgRgb = rgb;
    }

    render(now) {
      const t = now * 0.001;
      const dt = this.lastFrameTime ? clamp((now - this.lastFrameTime) * 0.001, 0.001, 0.05) : 1 / 60;
      this.lastFrameTime = now;
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      const tintLerp = REDUCED_MOTION ? 1 : 0.075;
      this.bgRgb[0] = lerp(this.bgRgb[0], this.targetBgRgb[0], tintLerp);
      this.bgRgb[1] = lerp(this.bgRgb[1], this.targetBgRgb[1], tintLerp);
      this.bgRgb[2] = lerp(this.bgRgb[2], this.targetBgRgb[2], tintLerp);

      const bgCss = `rgb(${Math.round(this.bgRgb[0])}, ${Math.round(this.bgRgb[1])}, ${Math.round(this.bgRgb[2])})`;
      if (this.lastTint !== bgCss) {
        document.documentElement.style.setProperty('--nv-bg', bgCss);
        this.lastTint = bgCss;
      }
      ctx.clearRect(0, 0, w, h);

      const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.16, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(2, 3, 6, 0.42)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      const pLerp = REDUCED_MOTION ? 0 : 0.06;
      this.smoothPointerX = lerp(this.smoothPointerX, this.pointerX, pLerp);
      this.smoothPointerY = lerp(this.smoothPointerY, this.pointerY, pLerp);

      this.hitTargets = [];

      if (this.galleryWeight > 0.01) {
        this._renderSpatialGallery(ctx, w, h, t);
      }

      if (this.sphereWeight > 0.01) {
        this._renderOrbitSphere(ctx, w, h, dt);
      }

      if (this.clientX >= 0 && !this.isDragging && !this.pointerOverInteractiveDom && (this.sphereWeight > 0.35 || this.galleryWeight > 0.2)) {
        this._applyHoverHit(this._hitTest(this.clientX, this.clientY));
      } else if (!this.hitTargets.length || this.pointerOverInteractiveDom) {
        this._applyHoverHit(null);
      }
    }

    _renderSpatialGallery(ctx, w, h, t) {
      const isMobile = w < 640;
      const cameraZ = this.scrollProgress * 6.5;
      const focal = 1.46;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const parallaxX = this.smoothPointerX * (isMobile ? 0 : 28);
      const parallaxY = this.smoothPointerY * (isMobile ? 0 : 18);

      const centerKeepout = Math.max(520, w * 0.34);
      const heroFade = lerp(1, isMobile ? 0.25 : 0.64, this.heroCalm);

        ctx.save();
      for (const m of this.ambientMotes) {
        let relZ = (m.zBase - cameraZ) % 7.2;
        if (relZ < 0.18) relZ += 7.2;
        if (relZ > 6.0) continue;

        const persp = focal / (relZ + 0.55);
        const sx = cx + m.xNorm * w * (isMobile ? 0.84 : 0.62) * persp - parallaxX * (0.4 / relZ);
        const sy = cy + m.yNorm * h * 0.54 * persp - parallaxY * (0.4 / relZ);
        const radius = m.r * persp * (isMobile ? 0.7 : 1);

        const frameAperture = smoothstep(centerKeepout * 0.86, centerKeepout * 1.24, Math.abs(sx - cx));
        const depthAlpha = smoothstep(5.8, 2.0, relZ) * smoothstep(0.18, 0.72, relZ) * frameAperture;
        const alpha = depthAlpha * 0.3 * heroFade * this.galleryWeight;
        if (alpha < 0.015) continue;

        ctx.fillStyle = m.warm
          ? `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(alpha * 0.88).toFixed(3)})`
          : `rgba(244, 241, 234, ${(alpha * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.8, radius), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

        const projected = [];
      for (const node of this.galleryNodes) {
        let relZ = (node.zBase - cameraZ) % 6.6;
        if (relZ < 0.18) relZ += 6.6;
        if (relZ > 5.4) continue;

        const persp = focal / (relZ + 0.52);
        const floatY = REDUCED_MOTION ? 0 : Math.sin(t * 0.65 + node.driftSeed) * 6;
        const spreadX = isMobile ? 0.84 : lerp(0.64, 0.76, this.heroCalm);
        const sx = cx + node.xNorm * w * spreadX * persp - parallaxX * clamp(1 / relZ, 0.25, 1.5);
        const sy = cy + node.yNorm * h * 0.56 * persp + floatY - parallaxY * clamp(1 / relZ, 0.25, 1.5);
        const drawSize = node.size * persp * (isMobile ? 0.56 : 1);

        if (Math.abs(sx - cx) < 450 + drawSize * 0.55 || sy < 95) continue;
        const edge = Math.min(sx, w - sx) - drawSize * 0.55;
        if (edge < 0) continue;

        const edgeAperture = smoothstep(centerKeepout * 0.76, centerKeepout * 1.18, Math.abs(sx - cx));
        if (edgeAperture < 0.04) continue;

        const nearFade = smoothstep(0.18, 0.74, relZ);
        const farFade = smoothstep(5.2, 1.35, relZ);
        const focusFactor = nearFade * farFade * edgeAperture * smoothstep(0, 55, edge);

        projected.push({
          node,
          relZ,
          sx,
          sy,
          drawSize,
          alpha: focusFactor * heroFade * this.galleryWeight,
        });
      }

      projected.sort((a, b) => b.relZ - a.relZ);

      for (const p of projected) {
        if (p.alpha < 0.08) continue;
        const mod = p.node.mod;
        const [cr, cg, cb] = mod.haloRgb || accentRgb;
        const isHovered = this.hoveredHit && this.hoveredHit.mod.id === mod.id && this.sphereWeight < 0.4;
        const drawW = isHovered ? p.drawSize * 1.09 : p.drawSize;
        const drawH = p.node.isLogo ? drawW : drawW * 0.625;
        const x = p.sx - drawW * 0.5;
        const y = p.sy - drawH * 0.5;

        ctx.save();
        const haloRadius = Math.max(drawW, drawH) * (isHovered ? 1.25 : 0.92);
        const haloAlpha = clamp((isHovered ? 0.42 : 0.2) * p.alpha, 0, 0.48);
        const grad = ctx.createRadialGradient(p.sx, p.sy, drawH * 0.16, p.sx, p.sy, haloRadius);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${haloAlpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${cr}, ${cg}, ${cb}, ${(haloAlpha * 0.3).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = clamp(isHovered ? 1 : p.alpha * (p.node.isLogo ? 0.96 : 0.88), 0, 1);
        if (p.node.isLogo) {
          if (realLogoImg && realLogoImg.complete && realLogoImg.naturalWidth > 0) {
            ctx.drawImage(realLogoImg, x, y, drawW, drawH);
          }
        } else {
          const img = getCachedImage(mod.canvasPlate);
          drawStrikePlate(ctx, img, p.sx, p.sy, drawW, drawH, isHovered, isHovered ? 1 : 0);
        }
        ctx.restore();

        if (p.alpha > 0.16 && p.relZ < 3.9) {
          const hitPad = Math.max(6, drawH * 0.08);
          this.hitTargets.push({
            mod,
            x: x - hitPad,
            y: y - hitPad,
            w: drawW + hitPad * 2,
            h: drawH + hitPad * 2,
          });
        }
      }
    }

    _projectSpherePoint(x, y, z, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist) {
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const persp = cameraDist / (cameraDist - z2);
      return {
        sx: centerX + x1 * radius * persp,
        sy: centerY + y2 * radius * persp,
        z: z2,
        persp,
      };
    }

    _drawOrbitalRings(ctx, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist, weight) {
      ctx.save();
      const latitudes = [
        { lat: -0.68, color: 'rgba(244, 241, 234, 0.11)' },
        { lat: 0, color: `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, 0.34)` },
        { lat: 0.68, color: 'rgba(244, 241, 234, 0.11)' },
      ];

      for (const ring of latitudes) {
        const y = Math.sin(ring.lat);
        const rr = Math.cos(ring.lat);
        ctx.beginPath();
        for (let s = 0; s <= 72; s++) {
          const a = (s / 72) * Math.PI * 2;
          const pt = this._projectSpherePoint(Math.cos(a) * rr, y, Math.sin(a) * rr, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.globalAlpha = weight;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.lat === 0 ? 1.1 : 0.75;
        ctx.stroke();
      }

      for (let m = 0; m < 4; m++) {
        const lon = (m / 4) * Math.PI;
        const cosL = Math.cos(lon);
        const sinL = Math.sin(lon);
        ctx.beginPath();
        for (let s = 0; s <= 72; s++) {
          const a = (s / 72) * Math.PI * 2;
          const pt = this._projectSpherePoint(Math.cos(a) * cosL, Math.sin(a), Math.cos(a) * sinL, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.globalAlpha = weight * 0.85;
        ctx.strokeStyle = 'rgba(244, 241, 234, 0.08)';
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
      ctx.restore();
    }

    _renderOrbitSphere(ctx, w, h, dt) {
      const isMobile = w <= 760;
      const dtScale = clamp(dt * 60, 0.06, 3.0);

      const radius = isMobile ? Math.min(w * 0.36, h * 0.20) : Math.min(w * 0.23, h * 0.32);
      const centerX = isMobile ? w * 0.5 : w * 0.682;
      const centerY = isMobile ? h * 0.71 : h * 0.54;
      this.sphereRadius = radius;
      this.sphereCenterX = centerX;
      this.sphereCenterY = centerY;

      if (this.sphereWeight <= 0.35) {
        this.pinnedSphereNode = null;
      }

      if (!this.isDragging && !REDUCED_MOTION) {
        if (this.dragCoast) {
          const coastDamp = Math.pow(0.93, dtScale);
          this.velY *= coastDamp;
          this.velX *= coastDamp;
          if (Math.abs(this.velY) + Math.abs(this.velX) < 0.00025) this.dragCoast = false;
        } else {
          const damp = Math.pow(0.94, dtScale);
          this.velY *= damp;
          this.velX *= damp;
          if (Math.abs(this.velY) < 0.000006) this.velY = 0;
          if (Math.abs(this.velX) < 0.000006) this.velX = 0;
        }

        this.sphereSpinSpeed = lerp(this.sphereSpinSpeed, IDLE_SPHERE_SPEED, 1 - Math.pow(1 - 0.08, dtScale));
        this.rotY += (this.sphereSpinSpeed + this.velY) * dtScale;
        this.rotX = clamp(this.rotX + this.velX * dtScale, -1.08, 1.08);

        const tiltRate = 1 - Math.pow(1 - 0.06, dtScale);
        this.sphereTiltX = lerp(this.sphereTiltX, this.pointerX * 0.1, tiltRate);
        this.sphereTiltY = lerp(this.sphereTiltY, this.pointerY * 0.07, tiltRate);
        this.orbitPhase += dt * (this.sphereSpinSpeed / IDLE_SPHERE_SPEED);
      }

      const effRotY = this.rotY + this.sphereTiltX;
      const effRotX = this.rotX + this.sphereTiltY;
      this.canvas.dataset.sphereRotY = effRotY.toFixed(6);
      this.canvas.dataset.pinnedId = this.pinnedSphereNode ? this.pinnedSphereNode.mod.id : '';
      this.canvas.dataset.pinnedCoords = this.pinnedSphereNode
        ? `${this.pinnedSphereNode.pinX.toFixed(1)},${this.pinnedSphereNode.pinY.toFixed(1)}`
        : '';

      const cosY = Math.cos(effRotY);
      const sinY = Math.sin(effRotY);
      const cosX = Math.cos(effRotX);
      const sinX = Math.sin(effRotX);
      const cameraDist = 2.78;
      const settle = lerp(1.18, 1, smoothstep(0, 1, this.sphereWeight));

      const coreGrad = ctx.createRadialGradient(centerX, centerY, radius * 0.05, centerX, centerY, radius * 1.35);
      coreGrad.addColorStop(0, `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(0.13 * this.sphereWeight).toFixed(3)})`);
      coreGrad.addColorStop(0.45, `rgba(56, 189, 248, ${(0.045 * this.sphereWeight).toFixed(3)})`);
      coreGrad.addColorStop(1, 'rgba(7, 8, 12, 0)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, w, h);

      this._drawOrbitalRings(ctx, cosY, sinY, cosX, sinX, radius * settle, centerX, centerY, cameraDist, this.sphereWeight);

      const projected = [];
      const scaleLerp = 1 - Math.pow(1 - 0.28, dtScale);
      const releaseDecay = Math.exp(-8.5 * dt);

      for (const node of this.sphereNodes) {
        const pt = this._projectSpherePoint(node.x, node.y, node.z, cosY, sinY, cosX, sinX, radius * settle, centerX, centerY, cameraDist);
        const scale = pt.persp * (0.68 + (pt.z + 1) * 0.24);
        const size = node.size * scale * (isMobile ? 0.68 : 1);
        const isHovered = Boolean(this.pinnedSphereNode === node && !this.isDragging && this.sphereWeight >= 0.35);

        if (isHovered) {
          node.pinBlend = 1;
        } else if (node.pinBlend > 0) {
          node.pinBlend = REDUCED_MOTION ? 0 : node.pinBlend * releaseDecay;
          if (node.pinBlend < 0.004) node.pinBlend = 0;
        }

        const blend = node.pinBlend;
        const drawX = blend > 0 ? lerp(pt.sx, node.pinX, blend) : pt.sx;
        const drawY = blend > 0 ? lerp(pt.sy, node.pinY, blend) : pt.sy;
        const drawBaseSize = blend > 0 ? lerp(size, node.pinSize || size, blend) : size;
        const drawZ = blend > 0 ? lerp(pt.z, 1.0, blend) : pt.z;

        const targetHoverScale = isHovered ? 1.26 : 1;
        node.hoverScale = REDUCED_MOTION ? targetHoverScale : lerp(node.hoverScale, targetHoverScale, scaleLerp);
        if (Math.abs(node.hoverScale - targetHoverScale) < 0.001) node.hoverScale = targetHoverScale;

        projected.push({
          node,
          x: drawX,
          y: drawY,
          z: drawZ,
          size: drawBaseSize,
          isHovered,
          pinBlend: blend,
        });
      }

      projected.sort((a, b) => {
        if (a.isHovered !== b.isHovered) return a.isHovered ? 1 : -1;
        if ((a.pinBlend > 0.02) !== (b.pinBlend > 0.02)) return a.pinBlend > 0.02 ? 1 : -1;
        return a.z - b.z;
      });

      for (const p of projected) {
        const depthNorm = clamp((p.z + 1) * 0.5, 0, 1);
        const mod = p.node.mod;
        const [cr, cg, cb] = mod.haloRgb || accentRgb;

        if (p.node.isStar) {
          ctx.save();
          ctx.globalAlpha = (0.18 + depthNorm * 0.38) * this.sphereWeight;
          ctx.fillStyle = p.node.warmStar ? `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, 0.82)` : 'rgba(244, 241, 234, 0.72)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.1, p.size * 0.095), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        const baseAlpha = (0.32 + depthNorm * 0.68) * this.sphereWeight;
        if (baseAlpha < 0.04 && p.pinBlend <= 0.01) continue;

        const hoverT = clamp((p.node.hoverScale - 1) / 0.26, 0, 1);
        const drawW = p.size * p.node.hoverScale;
        const drawH = p.node.isLogo ? drawW : drawW * 0.625;
        const halfW = drawW * 0.5;
        const halfH = drawH * 0.5;

        ctx.save();
        const pulse = (REDUCED_MOTION || p.isHovered) ? 1 : (0.94 + Math.sin(this.orbitPhase * 1.6 + mod.index * 0.7) * 0.06);
        const haloR = Math.max(drawW, drawH) * lerp(0.88, 1.32, hoverT) * pulse;
        const haloA = clamp(lerp(0.26, 0.54, hoverT) * lerp(baseAlpha, 1, hoverT * 0.75), 0, 0.62);
        const grad = ctx.createRadialGradient(p.x, p.y, drawH * 0.12, p.x, p.y, haloR);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${haloA.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${cr}, ${cg}, ${cb}, ${(haloA * 0.34).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = clamp(lerp(baseAlpha, 1, hoverT), 0, 1);

        if (p.node.isLogo) {
          if (hoverT > 0.04) {
            ctx.strokeStyle = `rgba(244, 241, 234, ${(0.88 * hoverT).toFixed(3)})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(p.x, p.y, halfW + 7, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (realLogoImg && realLogoImg.complete && realLogoImg.naturalWidth > 0) {
            ctx.drawImage(realLogoImg, p.x - halfW, p.y - halfH, drawW, drawH);
          }
        } else {
          const img = getCachedImage(mod.canvasPlate);
          drawStrikePlate(ctx, img, p.x, p.y, drawW, drawH, p.isHovered, hoverT);
        }
        ctx.restore();

        if (p.node.isPrimary && p.z > -0.22 && this.sphereWeight > 0.35) {
          const hitPad = Math.max(6, (30 - drawH) * 0.35);
          this.hitTargets.push({
            mod,
            node: p.node,
            cx: p.x,
            cy: p.y,
            size: p.size,
            isSphere: true,
            x: p.x - halfW - hitPad,
            y: p.y - halfH - hitPad,
            w: drawW + hitPad * 2,
            h: drawH + hitPad * 2,
          });
        }
      }
    }
  }

  function renderCatalogueIndex(onSelectId) {
    const listEl = document.getElementById('nv-catalogue-list');
    const filterBar = document.getElementById('nv-filter-bar');
    if (!listEl) return;

    if (filterBar) {
      const counts = new Map();
      for (const mod of MODULES) {
        counts.set(mod.category, (counts.get(mod.category) || 0) + 1);
      }
      const categories = ['All', ...counts.keys()];
      filterBar.innerHTML = '';
      categories.forEach((cat, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `nv-filter-pill${idx === 0 ? ' is-active' : ''}`;
        pill.setAttribute('aria-pressed', String(idx === 0));
        pill.dataset.cat = cat;
        const count = cat === 'All' ? MODULES.length : counts.get(cat);
        pill.textContent = `${cat} (${count})`;
        filterBar.appendChild(pill);
      });
    }

    const drawList = (category) => {
      const filtered = category === 'All' ? MODULES : MODULES.filter((m) => m.category === category);
      listEl.innerHTML = '';
      const frag = document.createDocumentFragment();

      filtered.forEach((mod) => {
        const li = document.createElement('li');
        li.className = 'nv-cat-row';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nv-cat-btn';
        btn.style.setProperty('--row-color', mod.color);
        btn.innerHTML = `
          <span class="nv-cat-num">${mod.plateNum}</span>
          <span class="nv-cat-thumb${mod.useRealLogo ? ' is-logo' : ''}"><img src="${mod.iconUrl}" alt="" width="62" height="40" loading="lazy"></span>
          <span class="nv-cat-name">${mod.name}</span>
          <span class="nv-cat-summary">${mod.summary}</span>
          <span class="nv-cat-discipline">${mod.category}</span>
          <span class="nv-cat-inspect">Inspect</span>
        `;
        btn.addEventListener('click', () => onSelectId(mod.id));
        li.appendChild(btn);
        frag.appendChild(li);
      });

      listEl.appendChild(frag);
    };

    drawList('All');

    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const pill = e.target.closest('.nv-filter-pill');
        if (!pill) return;
        filterBar.querySelectorAll('.nv-filter-pill').forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
        drawList(pill.dataset.cat || 'All');
      });
    }
  }

  // ==========================================================================
  // Capture inspector
  // ==========================================================================
  function initPlateModal() {
    const dialog = document.getElementById('nv-plate-modal');
    if (!dialog) return { openById: () => {} };

    const matEl = document.getElementById('nv-modal-mat');
    const spotlightEl = document.getElementById('nv-modal-spotlight');
    const imgEl = document.getElementById('nv-modal-img');
    const toggleWrap = document.getElementById('nv-modal-media-toggle');
    const plateNoteEl = document.getElementById('nv-modal-plate-note');
    const indexEl = document.getElementById('nv-modal-index');
    const titleEl = document.getElementById('nv-modal-title');
    const metaEl = document.getElementById('nv-modal-meta');
    const headlineEl = document.getElementById('nv-modal-headline');
    const aboutEl = document.getElementById('nv-modal-about');
    const featuresEl = document.getElementById('nv-modal-features');
    const specsEl = document.getElementById('nv-modal-specs');
    const counterEl = document.getElementById('nv-modal-counter');
    const closeBtn = document.getElementById('nv-modal-close');
    const prevBtn = document.getElementById('nv-modal-prev');
    const nextBtn = document.getElementById('nv-modal-next');

    let currentIdx = 0;

    const setMediaView = (mod, view) => {
      const isWide = view === 'preview' && Boolean(mod.preview);
      matEl.classList.toggle('is-wide', isWide);
      imgEl.src = isWide ? (playRecordings ? mod.preview : mod.canvasPlate) : mod.iconUrl;
      zoomBtn.disabled = !isWide;
      const capture = captures.find((item) => item.id === mod.id);
      const hasAnimatedPreview = stills.has(mod.id) && mod.preview !== stills.get(mod.id);
      imgEl.alt = isWide ? (capture?.alt || `${SITE_META.name || 'PhotoStrike'} workspace for ${mod.name}`) : `${SITE_META.name || 'PhotoStrike'} badge`;
      plateNoteEl.textContent = isWide
        ? `${SITE_META.platformShort || 'Windows x64'} · ${hasAnimatedPreview && playRecordings ? 'Animated preview' : (mod.plateCaption || mod.meta || 'Workspace capture')}`
        : `${SITE_META.name || 'PhotoStrike'} Module ${mod.plateNum} · Native Rust (${SITE_META.platformShort || 'Windows x64'})`;

      toggleWrap.querySelectorAll('.nv-media-tab').forEach((tab) => {
        tab.classList.toggle('is-active', tab.dataset.view === (isWide ? 'preview' : 'icon'));
      });
    };

    motion.addEventListener('change', () => {
      if (dialog.open && matEl.classList.contains('is-wide')) {
        setMediaView(MODULES[currentIdx], 'preview');
      }
    });

    const render = (idx) => {
      resetZoom();
      dialog.querySelector('.nv-modal-body').scrollTop = 0;
      dialog.querySelector('.nv-modal-shell').scrollTop = 0;
      currentIdx = ((idx % MODULES.length) + MODULES.length) % MODULES.length;
      const mod = MODULES[currentIdx];

      spotlightEl.style.setProperty('--modal-color', mod.color);
      indexEl.textContent = `Module ${mod.plateNum} of ${MODULES.length} · ${mod.category}`;
      titleEl.textContent = mod.name;
      metaEl.textContent = mod.meta;
      headlineEl.textContent = mod.headline;
      aboutEl.textContent = mod.about;
      counterEl.textContent = `${mod.plateNum} / ${MODULES.length}`;

      featuresEl.innerHTML = '';
      (mod.features || []).forEach((f) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${f.title}</strong><br>${f.text}`;
        featuresEl.appendChild(li);
      });

      specsEl.innerHTML = '';
      Object.entries(mod.specs || {}).forEach(([k, v]) => {
        const wrap = document.createElement('div');
        wrap.innerHTML = `<dt>${k}</dt><dd>${v}</dd>`;
        specsEl.appendChild(wrap);
      });

      toggleWrap.hidden = !mod.useRealLogo;
      setMediaView(mod, 'preview');
    };

    let isZoomed = false;
    let zoomBtn = null;
    let fsBtn = null;

    const resetZoom = () => {
      isZoomed = false;
      matEl?.classList.remove('is-zoomed');
      if (imgEl) {
        imgEl.style.transform = '';
        imgEl.style.transformOrigin = 'center center';
      }
      if (zoomBtn) {
        zoomBtn.classList.remove('is-active');
        zoomBtn.textContent = 'Zoom 2.2×';
      }
    };

    const applyZoomOrigin = (e) => {
      if (!matEl || !imgEl) return;
      const r = matEl.getBoundingClientRect();
      const px = clamp(((e.clientX - r.left) / (r.width || 1)) * 100, 0, 100);
      const py = clamp(((e.clientY - r.top) / (r.height || 1)) * 100, 0, 100);
      imgEl.style.transformOrigin = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
    };

    const toggleZoom = (ev) => {
      if (!matEl?.classList.contains('is-wide')) return;
      isZoomed = !isZoomed;
      matEl.classList.toggle('is-zoomed', isZoomed);
      if (isZoomed) {
        if (ev && typeof ev.clientX === 'number') applyZoomOrigin(ev);
        if (imgEl) imgEl.style.transform = 'scale(2.2)';
        if (zoomBtn) {
          zoomBtn.classList.add('is-active');
          zoomBtn.textContent = 'Reset Zoom';
        }
      } else {
        resetZoom();
      }
    };

    const mediaCol = matEl?.parentElement;
    if (mediaCol && !mediaCol.querySelector('.nv-modal-zoom-bar')) {
      const bar = document.createElement('div');
      bar.className = 'nv-modal-zoom-bar';
      zoomBtn = document.createElement('button');
      zoomBtn.type = 'button';
      zoomBtn.className = 'nv-modal-zoom-btn';
      zoomBtn.textContent = 'Zoom 2.2×';
      zoomBtn.addEventListener('click', () => toggleZoom());

      fsBtn = document.createElement('button');
      fsBtn.type = 'button';
      fsBtn.className = 'nv-modal-zoom-btn';
      fsBtn.textContent = 'Full Screen';
      fsBtn.addEventListener('click', () => {
        const full = dialog.classList.toggle('is-fullscreen-view');
        resetZoom();
        fsBtn.classList.toggle('is-active', full);
        fsBtn.textContent = full ? 'Exit Full Screen' : 'Full Screen';
      });

      bar.appendChild(zoomBtn);
      bar.appendChild(fsBtn);
      mediaCol.insertBefore(bar, plateNoteEl);
    }

    matEl?.addEventListener('click', (e) => {
      if (!matEl.classList.contains('is-wide')) return;
      toggleZoom(e);
    });
    matEl?.addEventListener('pointermove', (e) => {
      if (isZoomed) applyZoomOrigin(e);
    }, { passive: true });

    toggleWrap.addEventListener('click', (e) => {
      const tab = e.target.closest('.nv-media-tab');
      if (!tab) return;
      resetZoom();
      setMediaView(MODULES[currentIdx], tab.dataset.view);
    });

    const resetView = () => {
      resetZoom();
      dialog.classList.remove('is-fullscreen-view');
      if (fsBtn) {
        fsBtn.classList.remove('is-active');
        fsBtn.textContent = 'Full Screen';
      }
      document.body.classList.remove('is-modal-open');
    };

    closeBtn.addEventListener('click', () => dialog.close());
    prevBtn.addEventListener('click', () => render(currentIdx - 1));
    nextBtn.addEventListener('click', () => render(currentIdx + 1));

    dialog.addEventListener('close', resetView);
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        render(currentIdx + (e.key === 'ArrowLeft' ? -1 : 1));
      }
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (e) => {
        if (e.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = rect.top <= e.clientY && e.clientY <= rect.top + rect.height && rect.left <= e.clientX && e.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }

    const openById = (id) => {
      const mod = MODULE_BY_ID.get(id) || MODULES[0];
      render(mod.index);
      document.body.classList.add('is-modal-open');
      if (!dialog.open) dialog.showModal();
      closeBtn.focus({ preventScroll: true });
    };

    document.querySelectorAll('[data-open-id]').forEach((el) => {
      el.addEventListener('click', () => openById(el.dataset.openId));
    });

    return { openById };
  }

  const byId = (id) => document.getElementById(id);

  function initDrawers() {
    const about = byId('nv-about-card');
    const chapters = byId('nv-chapters-drawer');
    const aboutButton = byId('nv-about-btn');
    const chapterButton = byId('nv-chapters-btn');
    const background = document.querySelectorAll('.nv-chrome, .nv-main, .nv-skip, .nv-progress-pill');
    let active;
    let opener;

    const close = () => {
      if (!active) return;
      active.panel.classList.remove('is-open');
      active.panel.inert = true;
      active.backdrop.classList.remove('is-open');
      active.button.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-drawer-open');
      active = null;
      background.forEach((el) => { el.inert = false; });
      opener.focus({ preventScroll: true });
    };

    const open = (panel, button, backdrop) => {
      if (active) close();
      else opener = button;
      active = { panel, button, backdrop };
      background.forEach((el) => { el.inert = true; });
      document.body.classList.add('is-drawer-open');
      panel.classList.add('is-open');
      panel.inert = false;
      backdrop.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      panel.querySelector('button').focus({ preventScroll: true });
    };

    const openChapters = () => open(chapters, chapterButton, byId('nv-chapters-backdrop'));
    aboutButton.addEventListener('click', () => open(about, aboutButton, byId('nv-about-backdrop')));
    chapterButton.addEventListener('click', openChapters);
    byId('nv-open-chapters-from-about').addEventListener('click', openChapters);

    document.querySelectorAll('.nv-overlay-backdrop, .nv-about-card a, #nv-about-close, #nv-chapters-close')
      .forEach((el) => el.addEventListener('click', close));
    document.querySelectorAll('[data-jump], #nv-open-index-btn').forEach((button) => {
      button.addEventListener('click', () => {
        close();
        location.hash = button.dataset.jump || '#ch-download';
      });
    });
    document.addEventListener('keydown', (e) => {
      if (!active) return;
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const items = active.panel.querySelectorAll('a, button');
      const end = items[items.length - 1];
      if (document.activeElement === (e.shiftKey ? items[0] : end)) {
        e.preventDefault();
        (e.shiftKey ? end : items[0]).focus();
      }
    });
  }

  function initGallery() {
    const section = byId('ch-timeline');
    const sticky = section.querySelector('.nv-timeline-sticky');
    const track = byId('nv-scrubber-track');
    const stops = [...document.querySelectorAll('.nv-scrub-stop')];
    const title = byId('nv-focal-title-link');
    const image = byId('nv-focal-img');
    const toggle = byId('nv-motion-toggle');
    const prev = byId('nv-scrub-prev');
    const next = byId('nv-scrub-next');
    const last = captures.length - 1;
    let current = -1;

    function show(index) {
      const item = captures[index];
      const mod = MODULE_BY_ID.get(item.id);
      current = index;
      prev.disabled = index === 0;
      next.disabled = index === last;
      const pct = (last > 0 ? (100 * index / last) : 0) + '%';
      byId('nv-scrubber-fill').style.width = pct;
      byId('nv-scrubber-thumb').style.left = pct;
      track.setAttribute('aria-valuenow', index + 1);
      track.setAttribute('aria-valuetext', item.title);
      stops.forEach((stop, i) => {
        stop.classList.toggle('is-active', i === index);
        stop.setAttribute('aria-pressed', i === index);
      });
      byId('nv-focal-vitrine').style.setProperty('--relic-color', mod.color);
      byId('nv-focal-btn').dataset.openId = item.id;
      title.dataset.openId = item.id;
      title.textContent = item.title;
      byId('nv-focal-narrative').textContent = item.description;
      image.src = playRecordings ? mod.preview : mod.canvasPlate;
      image.alt = item.alt;
      const hasMotion = Boolean(item.still && mod.preview && item.still !== mod.preview);
      toggle.hidden = !hasMotion;
      toggle.textContent = playRecordings ? 'Show still' : 'Play recording';
    }

    const pinned = () => getComputedStyle(sticky).position === 'sticky';
    function jump(i) {
      const index = clamp(i, 0, last);
      if (pinned()) {
        const span = section.offsetHeight - sticky.offsetHeight;
        window.scrollTo(0, section.offsetTop + (last > 0 ? span * index / last : 0));
      }
      show(index);
    }
    stops.forEach((button, i) => button.addEventListener('click', () => jump(i)));
    prev.addEventListener('click', () => jump(current - 1));
    next.addEventListener('click', () => jump(current + 1));
    toggle.addEventListener('click', () => {
      playRecordings = !playRecordings;
      show(current);
    });
    track.addEventListener('keydown', (e) => {
      const keys = {
        Home: 0, End: last, ArrowUp: current + 1, ArrowRight: current + 1,
        ArrowDown: current - 1, ArrowLeft: current - 1,
      };
      if (Object.hasOwn(keys, e.key)) {
        e.preventDefault();
        jump(keys[e.key]);
      }
    });
    const drag = (e) => {
      const rect = track.getBoundingClientRect();
      const index = Math.round(last * clamp((e.clientX - rect.left) / rect.width, 0, 1));
      if (index !== current) jump(index);
    };
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      track.setPointerCapture(e.pointerId);
      drag(e);
    });
    track.addEventListener('pointermove', (e) => {
      if (track.hasPointerCapture(e.pointerId)) drag(e);
    });
    motion.addEventListener('change', () => show(current));

    show(0);
    return () => {
      if (!pinned()) return;
      const span = section.offsetHeight - sticky.offsetHeight;
      const index = last > 0 && span > 0 ? Math.round(last * clamp((window.scrollY - section.offsetTop) / span, 0, 1)) : 0;
      if (current !== index) show(index);
    };
  }

  function initStage(engine) {
    const syncGallery = initGallery();
    const sections = [...document.querySelectorAll('[data-tint]')];
    const nav = [...document.querySelectorAll('.nv-links a')];
    const dots = [...document.querySelectorAll('[data-pill-ch]')];
    const items = [...document.querySelectorAll('[data-drawer-ch]')];
    const chrome = document.querySelector('.nv-chrome');
    const film = byId('ch-film') || byId('ch-demos') || byId('ch-ecosystem');
    const gallery = byId('ch-timeline');
    const ecosystem = byId('ch-ecosystem');
    let scheduled = false;
    let frame = 0;

    // Stop redrawing when the gallery is off screen or the visitor prefers stills.
    function tick(now) {
      frame = 0;
      engine.render(now);
      const moving = !REDUCED_MOTION && (engine.sphereWeight > 0 || engine.galleryWeight > 0);
      const fading = engine.bgRgb.some((v, i) => Math.abs(v - engine.targetBgRgb[i]) > 0.4);
      if (moving || fading) requestFrame();
    }

    function requestFrame() {
      if (engine && !frame) frame = requestAnimationFrame(tick);
    }

    function update() {
      scheduled = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const width = window.innerWidth;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = clamp(y / max, 0, 1);
      let section = sections[0];
      for (const el of sections) {
        if (el.offsetTop <= y + vh * 0.44) section = el;
      }
      const chapter = Math.max(1, Number(section.dataset.chapterId));
      const bounds = [gallery.offsetTop, film.offsetTop, ecosystem.offsetTop, max];
      chrome.classList.toggle('is-docked', y > 20);
      byId('nv-pill-fill').style.height = (progress * 100) + '%';
      dots.forEach((el, i) => el.classList.toggle('is-active', chapter === i + 1));
      items.forEach((el, i) => {
        el.classList.toggle('is-active', chapter === i + 1);
        const fraction = clamp((y - bounds[i]) / Math.max(1, bounds[i + 1] - bounds[i]), 0, 1);
        byId('nv-ch-bar-' + (i + 1)).style.width = (fraction * 100) + '%';
      });
      nav.forEach((a) => {
        if (a.hash === '#' + section.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
      syncGallery();

      if (!engine) return;
      const sphere = ecosystem.getBoundingClientRect();
      engine.setTargetTint(TINT_COLORS[section.dataset.tint]);
      engine.scrollProgress = progress;
      engine.heroCalm = clamp(1 - y / vh, 0, 1);
      engine.sphereWeight = smoothstep(vh * .86, vh * .07, sphere.top)
        * smoothstep(vh * .2, vh * .89, sphere.bottom);
      engine.galleryWeight = width >= 1200 && !REDUCED_MOTION
        ? smoothstep(0, gallery.offsetTop, y) * smoothstep(film.offsetTop, film.offsetTop - vh * .58, y)
        : 0;
      requestFrame();
    }

    function schedule() {
      if (!scheduled) requestAnimationFrame(update);
      scheduled = true;
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    if (engine) {
      window.addEventListener('pointermove', () => {
        if (REDUCED_MOTION && engine.sphereWeight > 0) requestFrame();
      }, { passive: true });
      for (const img of [realLogoImg, ...plateImageCache.values()]) {
        img.addEventListener('load', requestFrame, { once: true });
      }
    }
    motion.addEventListener('change', schedule);
    new ResizeObserver(schedule).observe(document.body);
    update();
  }

  function initFilm() {
    const video = byId('launch-video');
    if (!video) return;
    const jumps = [...document.querySelectorAll('[data-seek]')];
    const note = byId('nv-playback-note');
    const update = () => {
      let current = jumps[0];
      for (const button of jumps) {
        if (video.currentTime >= Number(button.dataset.seek)) current = button;
      }
      for (const button of jumps) {
        button.classList.toggle('is-active', current === button);
        if (current === button) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      }
    };
    function showError() {
      note.hidden = false;
      note.textContent = 'Playback is unavailable. Download the MP4 above or read the transcript below.';
    }
    video.addEventListener('error', showError);
    video.querySelector('source').addEventListener('error', showError);
    if (video.error || video.networkState === video.NETWORK_NO_SOURCE) showError();
    jumps.forEach((button) => button.addEventListener('click', async () => {
      try {
        video.currentTime = Number(button.dataset.seek);
        await video.play();
      } catch (error) {
        if (error.name !== 'AbortError') showError();
      }
    }));
    video.addEventListener('playing', () => { note.hidden = true; });
    video.addEventListener('timeupdate', update);
    video.addEventListener('seeking', update);
    video.addEventListener('seeked', update);
  }

  function initSetup() {
    const chips = [...document.querySelectorAll('[data-feature-chip], [data-cursor]')];
    const noteEl = byId('nv-feature-note') || byId('nv-cursor-note');
    if (chips.length && noteEl) {
      const select = (chip) => {
        chips.forEach((el) => {
          el.classList.toggle('is-active', el === chip);
          el.setAttribute('aria-pressed', el === chip);
        });
        const mod = MODULE_BY_ID.get(chip.dataset.featureChip) || MODULE_BY_ID.get('cursor-' + chip.dataset.cursor);
        noteEl.textContent = chip.dataset.note || (mod ? mod.summary : '');
      };
      chips.forEach((chip) => chip.addEventListener('click', () => select(chip)));
      select(chips[0]);
    }

    const copy = byId('copy-verify-btn');
    const command = byId('verify-cmd');
    let timer;
    if (copy && command) copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(command.textContent);
        copy.textContent = 'Copied';
      } catch {
        window.getSelection()?.selectAllChildren(command);
        copy.textContent = 'Copy selection';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { copy.textContent = 'Copy'; }, 2600);
    });
  }

  async function initRelease() {
    const repo = SITE_META.repo;
    if (!repo) return;
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) return;
      const release = await response.json();
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const winAsset =
        assets.find((item) => /windows.*x64.*\.(zip|msi|exe)$/i.test(item.name) && !/\.sha256$/i.test(item.name))
        || assets.find((item) => /\.(zip|msi|exe)$/i.test(item.name) && !/\.sha256$/i.test(item.name));
      if (!release.tag_name) return;
      if (winAsset && winAsset.browser_download_url) {
        const url = new URL(winAsset.browser_download_url);
        if (url.origin === 'https://github.com' && url.pathname.startsWith(`/${repo}/releases/download/`)) {
          for (const id of ['hero-download-btn', 'drawer-download-btn', 'closing-download-btn']) {
            const el = byId(id);
            if (el) el.href = url.href;
          }
          const verifyCmd = byId('verify-cmd');
          if (verifyCmd) verifyCmd.textContent = `Get-FileHash .\\${winAsset.name} -Algorithm SHA256`;
        }
      }
      const verEl = byId('nv-version');
      if (verEl) verEl.textContent = '  ·  ' + release.tag_name;
      const size = winAsset && winAsset.size ? ' · ' + (winAsset.size / 1048576).toFixed(1) + ' MiB' : '';
      const metaEl = byId('release-meta');
      if (metaEl) metaEl.textContent = `${release.tag_name} · ${SITE_META.platformShort || 'Windows x64'}${size} · ${SITE_META.licenseLabel || 'Open source'}`;
    } catch {
      // Leave stable GitHub Releases links intact when offline or rate-limited.
    }
  }

  initDrawers();
  const modal = initPlateModal();
  renderCatalogueIndex(modal.openById);
  initSetup();
  initFilm();
  initRelease();

  const canvas = byId('strike-canvas') || byId('sky-canvas');
  const engine = (canvas && canvas.getContext('2d')) ? new StrikeSpatialEngine(canvas, modal.openById) : null;
  initStage(engine);
})();
