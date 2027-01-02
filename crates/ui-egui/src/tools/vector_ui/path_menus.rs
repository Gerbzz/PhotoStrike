//! The Path operations, Path alignment and Path arrangement buttons of the vector tools' bars.

use craft::behavior::IconId;
use craft::ui::buttons::{IconButton, PopupMark};
use craft::ui::contract::{Bind, Entry, PopupKind, Props as _, Show as _, ShowContainer as _, Trigger};
use craft::ui::display::{Divider, Text};
use craft::ui::form::Field;
use craft::ui::layout_components::Row;
use craft::ui::menu::Menu;
use craft::ui::pickers::Select;
use craft::ui::popover::Popover;
use craft::ui::runtime::env::Label;
use serde_json::json;

use super::PhotocraftApp;
use super::pen::{PATH_OPS, merge_target, tool_in_shape_mode, tool_path_op};

/// Path alignment's Align entries: label and icon.
pub(crate) const PATH_ALIGN_ENTRIES: [(&str, &str); 6] = [
    ("Align Left Edges", "align_edge_left"),
    ("Align Horizontal Centers", "align-edge-hcenter"),
    ("Align Right Edges", "align-edge-right"),
    ("Align Top Edges", "align-edge-top"),
    ("Align Vertical Centers", "align-edge-vcenter"),
    ("Align Bottom Edges", "align-edge-bottom"),
];

/// Path alignment's Distribute entries.
pub(crate) const PATH_DISTRIBUTE_ENTRIES: [(&str, &str); 6] = [
    ("Distribute Left Edges", "distribute-left"),
    ("Distribute Horizontal Centers", "distribute-hcenter"),
    ("Distribute Right Edges", "distribute-right"),
    ("Distribute Top Edges", "distribute-top"),
    ("Distribute Vertical Centers", "distribute-vcenter"),
    ("Distribute Bottom Edges", "distribute-bottom"),
];

/// Path alignment's Distribute Spacing entries.
pub(crate) const PATH_SPACING_ENTRIES: [(&str, &str); 2] =
    [("Distribute Horizontally", "distribute-horizontal"), ("Distribute Vertically", "distribute-vertical")];

/// Path arrangement's entries, front to back.
pub(crate) const PATH_ARRANGE_ENTRIES: [&str; 4] = ["Bring Shape To Front", "Bring Shape Forward", "Send Shape Backward", "Send Shape To Back"];

const ALIGN_COMMANDS: [&str; 6] = [
    "layer.align.leftEdges",
    "layer.align.horizontalCenters",
    "layer.align.rightEdges",
    "layer.align.topEdges",
    "layer.align.verticalCenters",
    "layer.align.bottomEdges",
];

const DISTRIBUTE_COMMANDS: [&str; 6] = [
    "layer.distribute.leftEdges",
    "layer.distribute.horizontalCenters",
    "layer.distribute.rightEdges",
    "layer.distribute.topEdges",
    "layer.distribute.verticalCenters",
    "layer.distribute.bottomEdges",
];

const SPACING_COMMANDS: [&str; 2] = ["layer.distribute.horizontally", "layer.distribute.vertically"];

const ARRANGE_COMMANDS: [&str; 4] = ["layer.arrange.bringToFront", "layer.arrange.bringForward", "layer.arrange.sendBackward", "layer.arrange.sendToBack"];

/// A label from a translated string.
fn label(text: &str) -> Label {
    Label::from(text.to_string())
}

/// Whether the alignment popover is open, kept by the framework per viewer.
#[derive(Clone, Copy, Default)]
struct AlignOpen(bool);

/// What the operations menu picks.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
enum OpsPick {
    Op(&'static str),
    Merge,
}

/// What the Path Alignment popover's Align To dropdown offers, in `path_align_to` order.
const ALIGN_TO: [&str; 2] = ["Selection", "Canvas"];

/// Which alignment/distribution action was chosen in [`path_alignment_menu`].
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum PathAlignAction {
    Align(usize),
    Distribute(usize),
    Spacing(usize),
}

impl PathAlignAction {
    fn layer_command(self) -> &'static str {
        match self {
            Self::Align(i) => ALIGN_COMMANDS[i],
            Self::Distribute(i) => DISTRIBUTE_COMMANDS[i],
            Self::Spacing(i) => SPACING_COMMANDS[i],
        }
    }
}

/// Bounding box `[min_x, min_y, max_x, max_y]` of subpath range `range` in `path`.
fn component_bounds(path: &photocraft_doc::Path, range: std::ops::Range<usize>) -> Option<[f64; 4]> {
    let mut b: Option<[f64; 4]> = None;
    for sp in path.subpaths.get(range)? {
        for k in &sp.knots {
            for pt in [k.anchor, k.in_ctrl, k.out_ctrl] {
                if !pt.x.is_finite() || !pt.y.is_finite() {
                    continue;
                }
                b = Some(match b {
                    None => [pt.x, pt.y, pt.x, pt.y],
                    Some([x0, y0, x1, y1]) => [x0.min(pt.x), y0.min(pt.y), x1.max(pt.x), y1.max(pt.y)],
                });
            }
        }
    }
    b
}

/// Selected path components, or (when no subset is explicitly selected, e.g. under Pen tools) all
/// components of the active writable path.
fn target_components(app: &PhotocraftApp) -> Option<(crate::direct_select::PathRef, photocraft_doc::Path, Vec<usize>, bool)> {
    if let Some((r, path, heads)) = crate::path_components::selected(app) {
        return Some((r, path, heads, true));
    }
    let (r, path) = crate::direct_select::active_paths(app)
        .into_iter()
        .find(|(r, _)| *r != crate::direct_select::PathRef::Pen && crate::direct_select::writable(app, r))?;
    let heads: Vec<usize> = path.components().into_iter().map(|c| c.start).collect();
    (!heads.is_empty()).then_some((r, path, heads, false))
}

/// Whether `action` can run on the currently selected/active path components (or selected layers).
fn align_action_enabled(app: &PhotocraftApp, action: PathAlignAction) -> bool {
    if let Some((_, _, heads, _)) = target_components(app) {
        let count = heads.len();
        return match action {
            PathAlignAction::Align(_) => {
                if app.ui.path_align_to == 1 {
                    count >= 1
                } else {
                    count >= 2
                }
            }
            PathAlignAction::Distribute(_) | PathAlignAction::Spacing(_) => count >= 3,
        };
    }
    crate::menus::is_enabled(app, action.layer_command())
}

/// Applies `action` to selected/active path components (translating their knots via `path.moveAnchors`),
/// or falls back to the active layer(s) via the matching `layer.align.*` / `layer.distribute.*` command.
fn run_align_action(app: &mut PhotocraftApp, action: PathAlignAction) -> Result<(), String> {
    let Some((r, path, heads, _)) = target_components(app) else {
        return app.run(action.layer_command(), json!({})).map(|_| ());
    };
    let all_components = path.components();
    let mut items: Vec<(std::ops::Range<usize>, [f64; 4])> = Vec::new();
    for head in heads {
        if let Some(range) = all_components.iter().find(|c| c.start == head).cloned()
            && let Some(bounds) = component_bounds(&path, range.clone())
        {
            items.push((range, bounds));
        }
    }
    if items.is_empty() {
        return Ok(());
    }
    let canvas_bounds = app.session.active().map(|st| [0.0, 0.0, f64::from(st.doc.size.width), f64::from(st.doc.size.height)]).unwrap_or([0.0, 0.0, 0.0, 0.0]);
    let deltas = compute_component_deltas(&items, action, app.ui.path_align_to == 1, canvas_bounds);
    for ((range, _), [dx, dy]) in items.into_iter().zip(deltas) {
        if dx.abs() < 1e-6 && dy.abs() < 1e-6 {
            continue;
        }
        let mut anchors: Vec<[usize; 2]> = Vec::new();
        for s in range {
            if let Some(sp) = path.subpaths.get(s) {
                for k in 0..sp.knots.len() {
                    anchors.push([s, k]);
                }
            }
        }
        if anchors.is_empty() {
            continue;
        }
        let mut params = r.params(app);
        params["anchors"] = json!(anchors);
        params["move"] = json!([dx, dy]);
        crate::path_components::run_move(app, r, |app| app.run("path.moveAnchors", params))?;
    }
    Ok(())
}

/// Computes `[dx, dy]` per selected component for `action`.
fn compute_component_deltas(items: &[(std::ops::Range<usize>, [f64; 4])], action: PathAlignAction, to_canvas: bool, canvas: [f64; 4]) -> Vec<[f64; 2]> {
    let mut deltas = vec![[0.0, 0.0]; items.len()];
    let Some((_, first)) = items.first() else { return deltas };
    let target =
        if to_canvas { canvas } else { items.iter().fold(*first, |acc, (_, b)| [acc[0].min(b[0]), acc[1].min(b[1]), acc[2].max(b[2]), acc[3].max(b[3])]) };
    match action {
        PathAlignAction::Align(idx) => {
            for (d, (_, b)) in deltas.iter_mut().zip(items) {
                match idx {
                    0 => d[0] = target[0] - b[0],
                    1 => d[0] = (target[0] + target[2]) * 0.5 - (b[0] + b[2]) * 0.5,
                    2 => d[0] = target[2] - b[2],
                    3 => d[1] = target[1] - b[1],
                    4 => d[1] = (target[1] + target[3]) * 0.5 - (b[1] + b[3]) * 0.5,
                    _ => d[1] = target[3] - b[3],
                }
            }
        }
        PathAlignAction::Distribute(idx) if items.len() >= 3 => {
            let horizontal = idx < 3;
            let key = |b: [f64; 4]| match idx {
                0 => b[0],
                1 => (b[0] + b[2]) * 0.5,
                2 => b[2],
                3 => b[1],
                4 => (b[1] + b[3]) * 0.5,
                _ => b[3],
            };
            let mut order: Vec<usize> = (0..items.len()).collect();
            order.sort_by(|&a, &b| key(items[a].1).total_cmp(&key(items[b].1)));
            let first = key(items[order[0]].1);
            let last = key(items[order[order.len() - 1]].1);
            let step = (last - first) / (order.len() - 1) as f64;
            for (rank, &i) in order.iter().enumerate() {
                let want = first + step * rank as f64;
                let shift = want - key(items[i].1);
                if horizontal {
                    deltas[i][0] = shift;
                } else {
                    deltas[i][1] = shift;
                }
            }
        }
        PathAlignAction::Spacing(idx) if items.len() >= 3 => {
            let axis = usize::from(idx != 0);
            let lo = |i: usize| items[i].1[axis];
            let hi = |i: usize| items[i].1[axis + 2];
            let mut order: Vec<usize> = (0..items.len()).collect();
            order.sort_by(|&a, &b| lo(a).total_cmp(&lo(b)));
            let mut cursor = lo(order[0]);
            let total_span = hi(order[order.len() - 1]) - cursor;
            let sizes: f64 = order.iter().map(|&i| hi(i) - lo(i)).sum();
            let gap = (total_span - sizes) / (order.len() - 1) as f64;
            for i in order {
                deltas[i][axis] = cursor - lo(i);
                cursor += (hi(i) - lo(i)) + gap;
            }
        }
        _ => {}
    }
    deltas
}

/// Computes the reordered subpath ranges for a component arrangement action (0 = Front, 1 = Forward, 2 = Backward, 3 = Back).
/// Returns `None` when the action would not change the component order.
fn reorder_components(components: &[std::ops::Range<usize>], selected_heads: &[usize], action: usize) -> Option<Vec<std::ops::Range<usize>>> {
    if components.len() < 2 || selected_heads.is_empty() {
        return None;
    }
    let is_sel = |c: &std::ops::Range<usize>| selected_heads.contains(&c.start);
    let mut order: Vec<std::ops::Range<usize>> = components.to_vec();
    match action {
        0 => {
            // Bring To Front (end of subpath list).
            let (sel, rest): (Vec<_>, Vec<_>) = order.into_iter().partition(is_sel);
            order = rest.into_iter().chain(sel).collect();
        }
        1 => {
            // Bring Forward (+1 toward end).
            for i in (0..order.len().saturating_sub(1)).rev() {
                if is_sel(&order[i]) && !is_sel(&order[i + 1]) {
                    order.swap(i, i + 1);
                }
            }
        }
        2 => {
            // Send Backward (-1 toward start).
            for i in 1..order.len() {
                if is_sel(&order[i]) && !is_sel(&order[i - 1]) {
                    order.swap(i - 1, i);
                }
            }
        }
        _ => {
            // Send To Back (start of subpath list).
            let (sel, rest): (Vec<_>, Vec<_>) = order.into_iter().partition(is_sel);
            order = sel.into_iter().chain(rest).collect();
        }
    }
    (order != components).then_some(order)
}

fn arrange_heads(components: &[std::ops::Range<usize>], heads: &[usize], explicit: bool, action: usize) -> Vec<usize> {
    if explicit {
        return heads.to_vec();
    }
    if components.len() < 2 {
        return Vec::new();
    }
    // Without an explicit component selection (e.g. Pen tools), bring the backmost shape forward/front
    // or send the frontmost shape backward/back so every arrangement entry performs a real reorder.
    if action <= 1 { vec![components[0].start] } else { vec![components[components.len() - 1].start] }
}

fn arrange_action_enabled(app: &PhotocraftApp, action: usize) -> bool {
    if let Some((r, path, heads, explicit)) = target_components(app)
        && matches!(r, crate::direct_select::PathRef::Work | crate::direct_select::PathRef::Saved(_))
    {
        let components = path.components();
        let chosen = arrange_heads(&components, &heads, explicit, action);
        return reorder_components(&components, &chosen, action).is_some();
    }
    crate::menus::is_enabled(app, ARRANGE_COMMANDS[action])
}

fn run_arrange_action(app: &mut PhotocraftApp, action: usize) -> Result<(), String> {
    if let Some((r, mut path, heads, explicit)) = target_components(app)
        && matches!(r, crate::direct_select::PathRef::Work | crate::direct_select::PathRef::Saved(_))
    {
        let components = path.components();
        let chosen = arrange_heads(&components, &heads, explicit, action);
        let Some(reordered) = reorder_components(&components, &chosen, action) else {
            return Ok(());
        };
        let mut next_subpaths = Vec::with_capacity(path.subpaths.len());
        for range in reordered {
            if let Some(slice) = path.subpaths.get(range) {
                next_subpaths.extend_from_slice(slice);
            }
        }
        path.subpaths = next_subpaths;
        let mut params = r.params(app);
        params["path"] = serde_json::to_value(&path).map_err(|e| e.to_string())?;
        return app.run("path.set", params).map(|_| ());
    }
    app.run(ARRANGE_COMMANDS[action], json!({})).map(|_| ())
}

/// The Path Operations button of the Pen, Freeform Pen, Curvature Pen, Path Selection and Direct
/// Selection, Photoshop's: the operation of the selected path components, or with none selected how the next
/// path combines with the shape or path it is drawn into; and Merge Shape Components. Its icon
/// shows the selected components' operation, else the tool's.
pub(super) fn path_operations_menu(app: &mut PhotocraftApp, ui: &mut egui::Ui) {
    // New Layer makes a shape layer: Path mode, Path Selection and Direct Selection have none.
    let shape = tool_in_shape_mode(app);
    let current = crate::path_components::selected_op(app)
        .or_else(|| tool_path_op(app))
        .map_or(if shape { "newLayer" } else { "combine" }, |op| if op == "newLayer" && !shape { "combine" } else { op });
    // PLAN: icon ids assumed registered under the PATH_OPS glyph names.
    let icon = PATH_OPS.iter().find(|(v, ..)| *v == current).map_or("path-op-combine", |(.., i)| *i);
    let merge = merge_target(app).filter(|(.., n)| *n > 1);
    let mut entries: Vec<Entry<OpsPick>> = PATH_OPS
        .iter()
        .map(|(value, name, glyph)| {
            Entry::new(OpsPick::Op(value), label(tl!(name))).icon(IconId::new(glyph)).checked(*value == current).enabled(shape || *value != "newLayer")
        })
        .collect();
    entries.push(Entry::separator());
    entries.push(Entry::new(OpsPick::Merge, label(tl!("Merge Shape Components"))).icon(IconId::new("path-op-merge")).enabled(merge.is_some()));
    let button = IconButton::new(IconId::new(icon)).label(label(tl!("Path operations"))).popup(PopupKind::Menu).popup_mark(PopupMark::Menu).show(ui).response;
    let picked = Menu::new(label(tl!("Path operations"))).opened_by(&button, Trigger::Click).pick(ui, &entries).picked;
    let result = match picked {
        Some(OpsPick::Op(op)) => crate::path_components::set_op(app, op),
        Some(OpsPick::Merge) => match merge {
            Some((command, params, _)) => app.run(command, params).map(|_| ()),
            None => Ok(()),
        },
        None => Ok(()),
    };
    if let Err(e) = result {
        app.ui.status = e;
        app.ui.status_error = true;
    }
}

/// The Path alignment button of the Shape and Pen tools: aligns or distributes selected path
/// components (or selected shape/pixel layers when no path components are selected).
pub(super) fn path_alignment_menu(app: &mut PhotocraftApp, ui: &mut egui::Ui) {
    let align_to: Vec<Entry<usize>> = ALIGN_TO.iter().enumerate().map(|(i, name)| Entry::new(i, label(tl!(name)))).collect();
    let align_enabled: [bool; 6] = std::array::from_fn(|i| align_action_enabled(app, PathAlignAction::Align(i)));
    let dist_enabled: [bool; 6] = std::array::from_fn(|i| align_action_enabled(app, PathAlignAction::Distribute(i)));
    let space_enabled: [bool; 2] = std::array::from_fn(|i| align_action_enabled(app, PathAlignAction::Spacing(i)));
    let mut picked: Option<PathAlignAction> = None;
    let mut choice = app.ui.path_align_to;
    Row::new().show(ui, |ui, cx| {
        let open = &mut cx.memory.shown::<AlignOpen>(cx.id).0;
        let button = IconButton::new(IconId::new("align_edge_left"))
            .label(label(tl!("Path alignment")))
            .popup(PopupKind::Dialog)
            .popup_mark(PopupMark::Menu)
            .expanded(*open)
            .show(ui)
            .response;
        if craft::ui::contract::clicked(&button) {
            *open = !*open;
        }
        Popover::new(label(tl!("Path alignment")), Bind::bound(open)).opened_by(&button).show(ui, |ui, _| {
            Text::new(label(tl!("Align:"))).show(ui);
            for (i, (name, _glyph)) in PATH_ALIGN_ENTRIES.iter().enumerate() {
                if craft::ui::buttons::Button::new(label(tl!(name))).enabled(align_enabled[i]).show(ui).clicked() {
                    picked = Some(PathAlignAction::Align(i));
                }
            }
            Divider::horizontal().show(ui);
            Text::new(label(tl!("Distribute:"))).show(ui);
            for (i, (name, _glyph)) in PATH_DISTRIBUTE_ENTRIES.iter().enumerate() {
                if craft::ui::buttons::Button::new(label(tl!(name))).enabled(dist_enabled[i]).show(ui).clicked() {
                    picked = Some(PathAlignAction::Distribute(i));
                }
            }
            Divider::horizontal().show(ui);
            Text::new(label(tl!("Distribute Spacing:"))).show(ui);
            for (i, (name, _glyph)) in PATH_SPACING_ENTRIES.iter().enumerate() {
                if craft::ui::buttons::Button::new(label(tl!(name))).enabled(space_enabled[i]).show(ui).clicked() {
                    picked = Some(PathAlignAction::Spacing(i));
                }
            }
            Divider::horizontal().show(ui);
            Field::new(label(tl!("Align To:"))).show(ui, |ui, _| {
                Select::new(label(tl!("Align To:")), Bind::bound(&mut choice), &align_to).show(ui);
            });
        });
    });
    app.ui.path_align_to = choice;
    if let Some(action) = picked
        && let Err(e) = run_align_action(app, action)
    {
        app.ui.status = e;
        app.ui.status_error = true;
    }
}

/// The Path arrangement button of the Shape and Pen tools: reorders selected path components
/// (or the active layer stack when no path components are selected).
pub(super) fn path_arrangement_menu(app: &mut PhotocraftApp, ui: &mut egui::Ui) {
    let entries: Vec<Entry<usize>> =
        PATH_ARRANGE_ENTRIES.iter().enumerate().map(|(i, name)| Entry::new(i, label(tl!(name))).enabled(arrange_action_enabled(app, i))).collect();
    let button =
        IconButton::new(IconId::new("layers")).label(label(tl!("Path arrangement"))).popup(PopupKind::Menu).popup_mark(PopupMark::Menu).show(ui).response;
    if let Some(action) = Menu::new(label(tl!("Path arrangement"))).opened_by(&button, Trigger::Click).pick(ui, &entries).picked
        && let Err(e) = run_arrange_action(app, action)
    {
        app.ui.status = e;
        app.ui.status_error = true;
    }
}

#[cfg(test)]
mod tests {
    use super::{PathAlignAction, compute_component_deltas};

    #[test]
    fn unequal_path_components_distribute_by_edge_or_by_gap_in_either_axis() {
        // Middle, first, last in stacking order. Moving one axis must leave the other alone.
        let items = [(0..1, [20., 30., 25., 40.]), (1..2, [0., 0., 10., 4.]), (2..3, [50., 64., 70., 70.])];
        for (action, shift) in [
            (PathAlignAction::Distribute(0), [5., 0.]),
            (PathAlignAction::Distribute(5), [0., -3.]),
            (PathAlignAction::Spacing(0), [7.5, 0.]),
            (PathAlignAction::Spacing(1), [0., -1.]),
        ] {
            assert_eq!(compute_component_deltas(&items, action, false, [0.; 4]), [shift, [0.; 2], [0.; 2]]);
            assert_eq!(compute_component_deltas(&items[..2], action, false, [0.; 4]), [[0.; 2]; 2]);
            assert!(compute_component_deltas(&[], action, false, [0.; 4]).is_empty());
        }
    }
}
