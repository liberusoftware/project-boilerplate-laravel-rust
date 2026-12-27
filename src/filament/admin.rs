use filament::{Heroicon, Panel};
use crate::models::User;

pub fn panel() -> Panel<User> {
    Panel::new("admin")
        .brand_name("Liberu Admin")
        .login::<User>()
        .vite_theme("resources/css/filament/admin/theme.css")
        .navigation_icon(Heroicon::OutlinedHome)
}
