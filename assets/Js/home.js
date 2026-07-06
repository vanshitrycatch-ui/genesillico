// Header

window.addEventListener("scroll", () => {
    const header = document.querySelector(".gs_header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    // Current Page Highlighting logic
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.gs_nav_link');

    // Get current filename (default to index.html if empty)
    let currentFile = currentPath.split('/').pop();
    if (!currentFile || currentFile === '') currentFile = 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        // Compare filenames
        if (currentFile === href || (currentFile === 'index.html' && href === '/')) {
            link.classList.add('active');
        }
    });

    // On-scroll reveal animation logic
    const revealElements = document.querySelectorAll(".home-page-gs-reveal");
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("home-page-gs-reveal-active");
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});



// section 5

const accordionItems = document.querySelectorAll(".home-page-section5-item");

accordionItems.forEach(item => {

    const button = item.querySelector(".home-page-section5-title");
    const icon = item.querySelector(".home-page-section5-icon");

    button.addEventListener("click", () => {

        item.classList.toggle("active");

        if (item.classList.contains("active")) {
            icon.textContent = "−";
        } else {
            icon.textContent = "+";
        }

    });

});

document.addEventListener("DOMContentLoaded", () => {

    const isMobile = window.matchMedia("(max-width: 800px)").matches;

    // On mobile: observe the card element directly so the animation fires
    // as soon as the progress-bar card enters the viewport.
    // On desktop: observe the whole section5 as before.
    const triggerEl = isMobile
        ? document.querySelector(".home-page-section5-card")
        : document.querySelector(".home-page-section5");

    if (!triggerEl) return;

    const runAnimation = () => {
        document.querySelectorAll(".home-page-section5-fill").forEach(bar => {
            const width = bar.dataset.width;
            bar.style.width = width + "%";
        });

        document.querySelectorAll(".home-page-section5-count").forEach(counter => {
            const target = +counter.dataset.target;
            let current = 0;
            const increment = target / 60;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + "%";
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + "%";
                }
            }, 20);
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            runAnimation();
            observer.unobserve(triggerEl);
        });
    }, {
        // Low threshold on mobile so it fires the moment the card appears
        threshold: isMobile ? 0.15 : 0.5
    });

    observer.observe(triggerEl);

});


window.addEventListener("DOMContentLoaded", () => {

    const statsGrid = document.querySelector(".home-page-statsGrid");
    if (!statsGrid) return;

    // On mobile/tablet (≤800 px) use a low threshold so the counter fires
    // as soon as the first card enters the viewport, and use a faster
    // increment so the numbers reach their target quickly.
    const isMobile = window.matchMedia("(max-width: 800px)").matches;
    const observerThreshold = isMobile ? 0.15 : 0.5;
    // Fewer animation frames on mobile = numbers count up much faster
    const frameDivisor = isMobile ? 30 : 80;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            document.querySelectorAll(".home-page-statCounter").forEach(counter => {

                const target = Number(counter.dataset.target);
                const suffix = counter.dataset.suffix || "";

                let current = 0;
                const increment = target / frameDivisor;

                const updateCounter = () => {

                    current += increment;

                    if (current < target) {

                        counter.textContent =
                            Math.floor(current) + suffix;

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.textContent =
                            target + suffix;
                    }
                };

                updateCounter();

            });

            observer.unobserve(statsGrid);

        });

    }, {
        threshold: observerThreshold
    });

    observer.observe(statsGrid);

});

// section 3 js
const particles = document.querySelectorAll(".home-page-homeSection3Particle");

particles.forEach((particle, index) => {

    particle.style.animationDelay = `${index * 0.3}s`;

});

// Validation Section JS
document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide icons if the library is loaded
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // Handlers for validation section CTA buttons
    const btnHowItWorks = document.getElementById("btn-how-it-works");
    const btnRequestDemo = document.getElementById("btn-request-demo");

    if (btnHowItWorks) {
        btnHowItWorks.addEventListener("click", () => {
            alert("Opening validation playbook breakdown sequence.");
        });
    }

    if (btnRequestDemo) {
        btnRequestDemo.addEventListener("click", () => {
            alert("Directing to live demo scheduler pipeline.");
        });
    }
});