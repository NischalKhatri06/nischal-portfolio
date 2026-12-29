const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const navigationLinks = document.querySelectorAll(".site-nav a");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        });
    });
}

const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navigationLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${entry.target.id}`;
                link.classList.toggle("active", isActive);
            });
        }
    });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));

const yearElement = document.querySelector("#current-year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const copyButton = document.querySelector(".copy-email");
const copyFeedback = document.querySelector(".copy-feedback");

if (copyButton && copyFeedback) {
    copyButton.addEventListener("click", async () => {
        const email = copyButton.dataset.email;

        try {
            await navigator.clipboard.writeText(email);
            copyFeedback.textContent = "Email address copied.";
        } catch {
            copyFeedback.textContent = email;
        }
    });
}

const revealItems = document.querySelectorAll(".content-section, .contact-section");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
    revealItems.forEach((item) => item.classList.add("reveal"));

    const revealObserver = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observerInstance.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealItems.forEach((item) => revealObserver.observe(item));
}
