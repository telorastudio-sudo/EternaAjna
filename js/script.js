/* ===========================
   EternaAjna - Main Script
   FAQ Accordion + Scroll Reveal + Counter Animation
=========================== */

/* ---- FAQ Accordion ---- */

const faqs = document.querySelectorAll(".faq-item");

faqs.forEach(faq => {

    const question = faq.querySelector(".faq-question");

    question.addEventListener("click", () => {

        const isActive = faq.classList.contains("active");

        // Close all open items
        faqs.forEach(item => {
            item.classList.remove("active");
            const ans = item.querySelector(".faq-answer");
            const icon = item.querySelector(".faq-icon");
            if (ans) ans.style.maxHeight = null;
            if (icon) icon.textContent = "+";
            const btn = item.querySelector(".faq-question");
            if (btn) btn.setAttribute("aria-expanded","false");
        });

        // Open clicked if it was not already active
        if (!isActive) {
            faq.classList.add("active");
            const answer = faq.querySelector(".faq-answer");
            const icon = faq.querySelector(".faq-icon");
            if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
            if (icon) icon.textContent = "−";
            question.setAttribute("aria-expanded", "true");
        }

    });

});

/* ---- Scroll Reveal ---- */

const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });

revealEls.forEach(el => revealObserver.observe(el));

/* ---- Counter Animation ---- */

function animateCounter(el) {

    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 1800;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {

        current += increment;

        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current);
        }

    }, stepTime);

}

const counterEls = document.querySelectorAll(".stat-number[data-target]");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }

    });

}, { threshold: 0.5 });

counterEls.forEach(el => counterObserver.observe(el));