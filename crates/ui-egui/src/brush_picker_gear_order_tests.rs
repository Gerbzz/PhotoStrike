//! The Brush Preset picker's gear menu exposes only live library rows (Import Brushes… before
//! Export Selected Brushes…) and omits unimplemented placeholder rows.

use egui_kittest::kittest::Queryable;

use super::rig::{canvas, click_at, names};
use crate::state::Tool;

#[test]
fn import_comes_before_export_selected_and_no_dead_placeholders_appear() {
    let mut h = canvas(Tool::Brush);
    let gear = h.get_by_label("Brush Preset Options").rect();
    click_at(&mut h, gear.center());
    let order = names(&h);
    let at = |name: &str| order.iter().position(|n| n == name).unwrap_or_else(|| panic!("{name} in the gear menu: {order:?}"));
    let (recent, import, export) = (at("Show Recent Brushes"), at("Import Brushes…"), at("Export Selected Brushes…"));
    assert!(recent < import && import < export, "Show Recent, Import, Export Selected: {order:?}");
    let top = |name: &str| h.get_by_label(name).rect().top();
    assert!(top("Import Brushes…") < top("Export Selected Brushes…"), "Import is drawn above Export Selected");
    for gone in [
        "New Brush Group…",
        "Show Additional Preset Info",
        "Append Default Brushes…",
        "Get More Brushes…",
        "Converted Legacy Tool Presets",
        "Legacy Brushes",
    ] {
        assert!(!order.iter().any(|n| n == gone), "{gone} must not appear as a dead placeholder: {order:?}");
    }
}
