/* =====================================================
   products.js — Premium Interactions & Scroll Logic
   ===================================================== */

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ── DOM Selectors ────────────────────────────────── */
const productPageScrollTrack = document.querySelector('.product-page-section2_scroll_track');
const productPageScrollTabs = document.querySelectorAll('.product-page-section2_scroll_track .product-page-section2_tab');
const productPageScrollPanels = document.querySelectorAll('.product-page-section2_scroll_track .product-page-section2_panel');
let productPageCurrentTabIndex = 0;
let productPageIsProgrammaticScrolling = false;


/* ── Global Scroll Reveal (Smooth & One-Time) ─────── */
function productPageInitGlobalReveal() {
    const revealTargets = [
        '.product-page-products_section1_left > *',
        '.product-page-section2_heading > *',
        '.product-page-section3_content > *',
        '.product-page-section3_js_card',
        '.product-page-section3_button_wrapper',
        '.product-page-section4_heading > *',
        '.product-page-section4_card',
        '.product-page-section5_content > *'
    ];

    revealTargets.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 92%",
                    toggleActions: "play none none none", // Trigge once and stay visible
                    once: true // Robustness check
                },
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: "expo.out",
                clearProps: "all"
            });
        });
    });
}

/* ── Matrix & Laser Card Interactions ──────────────── */
function productPageInitCardInteractions() {
    // Section 3: 3D Tilt & Shine
    const s3Cards = document.querySelectorAll(".product-page-section3_js_card");
    s3Cards.forEach((card, index) => {
        const shine = card.querySelector(".product-page-card-shine");
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
            const rotateY = ((x - centerX) / centerX) * 10; // Max 10 deg

            gsap.to(card, {
                scale: 1.04,
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.4,
                ease: "power2.out",
                overwrite: "auto"
            });

            if (shine) {
                shine.style.left = `${x}px`;
                shine.style.top = `${y}px`;
            }
        });

        card.addEventListener("mouseleave", () => {
            const defaultY = (window.innerWidth > 1200 && index % 2 !== 0) ? 25 : 0;
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                y: defaultY,
                duration: 0.6,
                ease: "elastic.out(1, 0.75)",
                overwrite: "auto"
            });
        });
    });

    // Section 4: Laser Shine
    const s4Cards = document.querySelectorAll(".product-page-section4_card");
    s4Cards.forEach((card) => {
        const shineLayer = card.querySelector(".product-page-section4_card_shine");
        card.addEventListener("mousemove", (e) => {
            if (!shineLayer) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            shineLayer.style.background = `radial-gradient(circle 200px at ${x}px ${y}px, var(--spot-color), transparent 100%)`;
        });
    });
}


/* ── Click-Only Version Smooth Toggle ──────────────── */
window.productPageSwitchTabClickOnly = function (index) {
    const mainContainer = document.querySelector('.product-page-section2_tabs_main');
    if (!mainContainer) return;

    const coTabs = mainContainer.querySelectorAll('.product-page-section2_tab');
    const coPanels = mainContainer.querySelectorAll('.product-page-section2_panel');

    // Update Tab UI
    coTabs.forEach(t => t.classList.remove('product-page-section2_tab_active'));
    coTabs[index].classList.add('product-page-section2_tab_active');

    // Smooth Panel Transition
    const currentPanel = mainContainer.querySelector('.product-page-section2_panel_active');
    const targetPanel = coPanels[index];

    if (currentPanel === targetPanel) return;

    // Use GSAP for smooth cross-fade
    const tl = gsap.timeline();

    if (currentPanel) {
        tl.to(currentPanel, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.inOut",
            onComplete: () => {
                currentPanel.classList.remove('product-page-section2_panel_active');
                gsap.set(currentPanel, { visibility: "hidden" });
            }
        });
    }

    tl.fromTo(targetPanel,
        { opacity: 0, visibility: "visible" },
        {
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
            onStart: () => {
                targetPanel.classList.add('product-page-section2_panel_active');
            }
        },
        "-=0.1"
    );
}


function productPageInitNavigation() {
    productPageScrollTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => productPageSwitchTabClickOnly(index));
    });
}

/* ── Lifecycle Initialization ─────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    productPageInitGlobalReveal();
    productPageInitCardInteractions();
    productPageInitNavigation();

    // Initial state
    productPageSwitchTabClickOnly(0);
});

// Final refresh to ensure dimensions are correct after all media (logos/images) load
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// Dynamic refresh on substantial viewport resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});