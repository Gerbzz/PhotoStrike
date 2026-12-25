//! The approved PhotoStrike butterfly mark at the left of the title bar.
//! The framework `Picture` stores the decoded image once and draws it at the
//! title bar's icon size.

use craft::ui::display::Picture;
use egui::Color32;
use photocraft_codecs::{ChannelLayout, SampleType};

/// The approved PhotoStrike runtime artwork; its source and decoded hashes live beside the PNG.
const ICON_PNG: &[u8] = include_bytes!("../../../../assets/branding/PhotoStrike-current.png");

/// The key the picture store keeps the decoded icon under.
const KEY: u64 = 0x7068_6f74_6f73_7472;

/// The icon's pixels (one transparent pixel if it couldn't be decoded, which a test rules out).
fn decode() -> egui::ColorImage {
    let rgba = photocraft_codecs::decode(ICON_PNG).ok().map(|img| img.convert(ChannelLayout::Rgba, SampleType::U8));
    match rgba {
        Some(img) if img.data().len() == img.width() as usize * img.height() as usize * 4 => {
            egui::ColorImage::from_rgba_unmultiplied([img.width() as usize, img.height() as usize], img.data())
        }
        _ => egui::ColorImage::filled([1, 1], Color32::TRANSPARENT),
    }
}

/// The brand mark as a decorative picture: the empty label keeps a screen reader from announcing it.
pub(crate) fn mark() -> Picture<'static> {
    Picture::new("", KEY, decode)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_icon_decodes_to_the_approved_512_px_tile() {
        let img = decode();
        assert_eq!(img.size, [512, 512]);
        // Transparent corners and preserved center alpha for PhotoStrike-current.png.
        assert_eq!(img.pixels[0].a(), 0);
        assert_eq!(img.pixels[256 * 512 + 256].a(), 253);
    }
}
