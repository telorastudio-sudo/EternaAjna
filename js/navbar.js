/* ===========================
   EternaAjna - Navbar Script
   Active link + mobile menu + scroll-aware header
=========================== */

document.addEventListener("DOMContentLoaded", () => {

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const checkHeaderLoaded = setInterval(() => {

        const links     = document.querySelectorAll(".nav-links a");
        const menuBtn   = document.querySelector(".menu-btn");
        const navLinks  = document.querySelector(".nav-links");
        const header    = document.querySelector(".header");

        if (links.length > 0 && menuBtn && navLinks) {

            /* --- Active page highlight --- */
            links.forEach(link => {
                if (link.getAttribute("href") === currentPage) {
                    link.classList.add("active");
                }
            });

            /* --- Mobile menu toggle --- */
            menuBtn.addEventListener("click", () => {

                navLinks.classList.toggle("active");

                const icon = menuBtn.querySelector("i");

                if (navLinks.classList.contains("active")) {
                    icon.classList.replace("fa-bars", "fa-xmark");
                    menuBtn.setAttribute("aria-label", "Close menu");
                } else {
                    icon.classList.replace("fa-xmark", "fa-bars");
                    menuBtn.setAttribute("aria-label", "Open menu");
                }

            });

            /* --- Close mobile menu when a link is clicked --- */
            links.forEach(link => {
                link.addEventListener("click", () => {
                    navLinks.classList.remove("active");
                    const icon = menuBtn.querySelector("i");
                    icon.classList.replace("fa-xmark", "fa-bars");
                });
            });

            /* --- Scroll-aware header --- */
            if (header) {

                const onScroll = () => {
                    if (window.scrollY > 40) {
                        header.classList.add("scrolled");
                    } else {
                        header.classList.remove("scrolled");
                    }
                };

                window.addEventListener("scroll", onScroll, { passive: true });
                onScroll(); // run once on load
            }

            clearInterval(checkHeaderLoaded);

        }

    }, 50);

});