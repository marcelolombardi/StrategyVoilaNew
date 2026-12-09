(function () {
    "use strict";

    var toggle = document.querySelector(".nav-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    function setOpen(open) {
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.classList.toggle("is-open", open);
        links.classList.toggle("is-open", open);
    }

    function isOpen() {
        return toggle.getAttribute("aria-expanded") === "true";
    }

    toggle.addEventListener("click", function () {
        setOpen(!isOpen());
    });

    // Close after choosing a section so the page isn't left covered.
    links.addEventListener("click", function (event) {
        if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (event) {
        if (isOpen() && !event.target.closest(".site-nav")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });

    // Back to the desktop layout: reset the state.
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (event) {
        if (event.matches) setOpen(false);
    });
})();
