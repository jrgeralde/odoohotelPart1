/** @odoo-module **/

function disableSeparatorMenuItems() {
    document.querySelectorAll(".o_menu_sections a, .o_menu_sections button, .o_dropdown_item, .o_nav_entry").forEach((el) => {
        const text = el.textContent.trim();
        if (/^[─━═\u2500-\u257F]+$/.test(text)) {
            el.style.pointerEvents = "none";
            el.style.cursor = "default";
            el.style.opacity = "1";
        }
    });
}

const observer = new MutationObserver(() => {
    disableSeparatorMenuItems();
});

observer.observe(document.body, { childList: true, subtree: true });
