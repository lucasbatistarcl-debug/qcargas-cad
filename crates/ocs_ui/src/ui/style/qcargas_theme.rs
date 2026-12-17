//! Os temas da marca QCargas CAD: preto e laranja, e branco e laranja.
//!
//! São `iced::Theme::Custom`, então só aparecem em [`crate::ui::prefs::all_themes`].

use iced::theme::palette::{Palette, Pair, Seed};
use iced::{Color, Theme};

/// Nomes gravados em `settings.json`: mudar o texto perde a escolha de quem já usa.
pub const PRETO_LARANJA: &str = "QCARGAS CAD Preto e Laranja";
pub const BRANCO_LARANJA: &str = "QCARGAS CAD Branco e Laranja";

/// Botões ativos em preto sobre laranja: o cálculo padrão daria texto claro com
/// pouco contraste no tema escuro e um laranja rosado no claro.
fn com_ativo(seed: Seed, laranja: Color) -> Palette {
    let mut palette = Palette::generate(seed);
    palette.primary.weak = Pair::new(laranja, Color::from_rgb8(0x14, 0x14, 0x14));
    palette
}

#[must_use]
pub fn preto_laranja() -> Theme {
    Theme::custom_with_fn(
        PRETO_LARANJA,
        Seed {
            background: Color::from_rgb8(0x14, 0x14, 0x14),
            text: Color::from_rgb8(0xF2, 0xF2, 0xF2),
            primary: Color::from_rgb8(0xFF, 0x7A, 0x1A),
            success: Color::from_rgb8(0x4C, 0xAF, 0x50),
            warning: Color::from_rgb8(0xFF, 0xC1, 0x07),
            danger: Color::from_rgb8(0xE5, 0x39, 0x35),
        },
        |seed| com_ativo(seed, Color::from_rgb8(0xD9, 0x66, 0x14)),
    )
}

/// O laranja é mais escuro que o da marca: a seleção precisa aparecer sobre a tela branca.
#[must_use]
pub fn branco_laranja() -> Theme {
    Theme::custom_with_fn(
        BRANCO_LARANJA,
        Seed {
            background: Color::from_rgb8(0xFF, 0xFF, 0xFF),
            text: Color::from_rgb8(0x1A, 0x1A, 0x1A),
            primary: Color::from_rgb8(0xE6, 0x5A, 0x00),
            success: Color::from_rgb8(0x2E, 0x7D, 0x32),
            warning: Color::from_rgb8(0x9A, 0x67, 0x00),
            danger: Color::from_rgb8(0xC6, 0x28, 0x28),
        },
        |seed| com_ativo(seed, Color::from_rgb8(0xFF, 0x7A, 0x1A)),
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::ui::prefs::{rgb_to_color, theme_canvas_background};
    use crate::ui::style::common::wcag_contrast;

    #[test]
    fn texto_legivel_e_laranja_visivel_na_area_de_desenho() {
        for theme in [preto_laranja(), branco_laranja()] {
            let p = theme.palette();
            for pair in [p.background.base, p.background.weak, p.background.strong, p.background.weakest, p.primary.weak] {
                assert!(wcag_contrast(pair.text, pair.color) >= 4.5, "{theme}: texto");
            }
            let tela = rgb_to_color(theme_canvas_background(&theme));
            assert!(wcag_contrast(p.primary.base.color, tela) >= 3.0, "{theme}: seleção");
        }
    }
}
