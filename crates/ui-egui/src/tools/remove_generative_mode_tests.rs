//! #12558: the Remove tool's options bar has the Generative AI mode button between the brushed-area
//! pair and Sample all layers, labelled with the current mode (Generative AI off by default and after
//! Reset Tool). Its popup lists Mode (Auto, Generative AI on, Generative AI off) and Generative AI
//! processing (Cloud, Device), the processing greyed while the mode is Off. No generative fill is
//! wired, so Auto and On are greyed with the reason, and every mode keeps today's `paint.remove`.

use egui::accesskit::Role;
use egui::vec2;
use egui_kittest::Harness;
use egui_kittest::kittest::{NodeT, Queryable};
use serde_json::json;

use crate::PhotocraftApp;
use crate::canvas::{ToolEvent, tool_event};
use crate::state::{GenerativeMode, Tool};

const OFF: &str = "Generative AI off";
const ON: &str = "Generative AI on";
const AUTO: &str = "Auto";

fn app() -> Box<PhotocraftApp> {
    let mut app = PhotocraftApp::new(photocraft_engine::Session::new(), crate::Services::default());
    app.run("file.new", json!({"width": 100, "height": 60})).unwrap();
    app.ui.tool = Tool::Remove;
    app
}

/// A settled options bar of `app`.
fn bar(app: Box<PhotocraftApp>) -> Harness<'static, Box<PhotocraftApp>> {
    let mut h = Harness::builder().with_context(app.ctx().clone()).with_size(vec2(1600.0, 400.0)).with_step_dt(1.0 / 60.0).build_ui_state(
        |ui, app: &mut Box<PhotocraftApp>| {
            if !ui.ctx().fonts(|f| f.families().contains(&egui::FontFamily::Name("medium".into()))) {
                return;
            }
            crate::panels::options_bar(app, ui);
        },
        app,
    );
    PhotocraftApp::setup_context(&h.ctx, crate::theme::AppTheme::pro());
    h.run_steps(4);
    h
}

/// The node named `label` with `role`.
fn node<'a>(h: &'a Harness<'static, Box<PhotocraftApp>>, label: &'a str, role: Role) -> egui_kittest::Node<'a> {
    h.query_all_by_label(label).find(|n| n.accesskit_node().role() == role).unwrap_or_else(|| panic!("no {role:?} named {label:?}"))
}

#[test]
fn remove_options_bar_omits_dead_generative_ai_controls() {
    let h = bar(app());
    for label in [OFF, ON, AUTO] {
        assert!(
            h.query_all_by_label(label).find(|n| n.accesskit_node().role() == Role::Button).is_none(),
            "dead generative AI button {label:?} must not be rendered"
        );
    }
    let subtract = h.query_all_by_label("Subtract from brushed area").find(|n| n.accesskit_node().role() != Role::Label).unwrap().rect();
    let sample_all = node(&h, "Sample all layers", Role::CheckBox).rect();
    assert!(subtract.right() <= sample_all.left(), "Sample all layers follows brushed-area pair: {subtract:?} then {sample_all:?}");
}

#[test]
fn reset_tool_and_fresh_settings_give_generative_ai_off() {
    assert_eq!(crate::state::ToolOptions::default().remove_generative.mode, GenerativeMode::Off);
    // Settings written before #12558 have no such field and load as Off.
    let mut old = serde_json::to_value(crate::state::ToolOptions::default()).unwrap();
    old.as_object_mut().unwrap().remove("remove_generative");
    let loaded: crate::state::ToolOptions = serde_json::from_value(old).unwrap();
    assert_eq!(loaded.remove_generative.mode, GenerativeMode::Off);
    let mut h = bar(app());
    h.state_mut().ui.tool_options.remove_generative.mode = GenerativeMode::Auto;
    let ctx = h.ctx.clone();
    crate::menus::invoke(h.state_mut(), &ctx, "tool.reset", json!({})).unwrap();
    h.run_steps(2);
    assert_eq!(h.state().ui.tool_options.remove_generative.mode, GenerativeMode::Off, "Reset Tool restores Off");
}

#[test]
fn the_mode_is_readable_through_the_control_channel() {
    let mut app = app();
    let ctx = app.ctx().clone();
    let (req, _rx) = crate::control::ControlRequest::new("ui.inspect", json!({}));
    let crate::control::Reply::Done(v) = crate::control::handle(&mut app, &ctx, &req) else { panic!("ui.inspect answers at once") };
    let mode = v.pointer("/result/toolOptions/remove_generative/mode").or_else(|| v.pointer("/toolOptions/remove_generative/mode"));
    assert_eq!(mode, Some(&json!("Off")), "ui.inspect reports the mode: {v}");
}

/// Whatever the mode holds, `paint.remove` gets today's params and fills alike.
#[test]
fn every_mode_keeps_todays_remove_params_and_fill() {
    let mut o = crate::state::ToolOptions::default();
    let off = super::remove_params(&o, true, false);
    assert_eq!(off, json!({"sampleAllLayers": false, "newLayer": false}));
    for mode in [GenerativeMode::Auto, GenerativeMode::On] {
        o.remove_generative.mode = mode;
        assert_eq!(super::remove_params(&o, true, false), off, "{mode:?} sends the params Off sends");
    }
    let fill = |mode: GenerativeMode| {
        let mut app = app();
        app.run("paint.pencil", json!({"points": [[0, 30], [100, 30]], "size": 200, "color": "#808080"})).unwrap();
        app.run("paint.pencil", json!({"points": [[50, 15], [50, 45]], "size": 4, "color": "#000000"})).unwrap();
        crate::paint_mouse::sync_tool_brush(&mut app);
        app.run("tools.setBrush", json!({"brush": {"size": 12.0, "hardness": 1.0}})).unwrap();
        app.ui.tool_options.remove_generative.mode = mode;
        // The stroke waits and ↩ applies it inline, as `paint.remove` with the bar's params.
        app.ui.tool_options.remove_after_each_stroke = false;
        let none = egui::Modifiers::NONE;
        tool_event(&mut app, ToolEvent::Down { x: 50.0, y: 15.0, pressure: 1.0 }, none);
        tool_event(&mut app, ToolEvent::Move { x: 50.0, y: 30.0, pressure: 1.0 }, none);
        tool_event(&mut app, ToolEvent::Move { x: 50.0, y: 45.0, pressure: 1.0 }, none);
        tool_event(&mut app, ToolEvent::Up { x: 50.0, y: 45.0 }, none);
        assert!(super::remove_pending_commit(&mut app), "the stroke waited");
        assert!(!app.ui.status_error, "{}", app.ui.status);
        let st = app.session.active().unwrap();
        let layer = st.active_layer.and_then(|id| st.doc.layer(id)).unwrap();
        let surface = layer.surface().unwrap();
        (0..60).flat_map(|y| (0..100).map(move |x| (x, y))).map(|(x, y)| surface.rgba(x, y)).collect::<Vec<_>>()
    };
    let today = fill(GenerativeMode::Off);
    assert_ne!(today[30 * 100 + 50][0], 0.0, "the Off stroke removed the dark mark");
    assert_eq!(fill(GenerativeMode::On), today, "On fills as Off does");
    assert_eq!(fill(GenerativeMode::Auto), today, "Auto fills as Off does");
}
