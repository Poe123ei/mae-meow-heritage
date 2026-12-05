

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");
        const isExpanded = !mobileMenu.classList.contains("hidden");

        menuBtn.setAttribute("aria-expanded", isExpanded);

    
        menuBtn.textContent = isExpanded ? "✕" : "☰";

    });

}


// MENU PAGE: filter menu items by category
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        // Show only the items in the chosen category
        menuItems.forEach((item) => {
            if (filter === "all") {
                // Some items (marked data-hide-in-all) only appear in their own category
                item.hidden = item.hasAttribute("data-hide-in-all");
            } else {
                item.hidden = item.dataset.category !== filter;
            }
        });

        // Highlight the active button
        filterButtons.forEach((btn) => {
            const isActive = btn === button;
            btn.setAttribute("aria-pressed", isActive);
            btn.classList.toggle("bg-green", isActive);
            btn.classList.toggle("text-cream", isActive);
            btn.classList.toggle("bg-cream", !isActive);
            btn.classList.toggle("text-green", !isActive);
        });

    });

});
