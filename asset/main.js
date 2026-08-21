document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       SCROLL REVEAL
    ========================================= */

    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        reveals.forEach((element) => {

            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add("active");
            }

        });
    }

    // تشغيل عند تحميل الصفحة
    revealOnScroll();

    // تشغيل أثناء Scroll
    window.addEventListener("scroll", revealOnScroll);


    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuBtn = document.getElementById("menubtn");
    const menu = document.getElementById("menu");

    if (!menuBtn || !menu) {
        console.error("Menu button or menu not found.");
        return;
    }

    menuBtn.addEventListener("click", (e) => {

        e.preventDefault();

        const isOpen = menu.classList.toggle("show");

        menuBtn.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-times", isOpen);
        }

    });


    /* =========================================
       CLOSE MENU AFTER CLICKING LINK
    ========================================= */

    menu.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            menu.classList.remove("show");

            menuBtn.setAttribute("aria-expanded", "false");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-times");
            }

        });

    });

});