/* =====================================================
   products.js — Premium Interactions & Scroll Logic
   ===================================================== */

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ── DOM Selectors ────────────────────────────────── */
const scrollTrack = document.querySelector('.section2_scroll_track');
const tabs = document.querySelectorAll('.section2_tab');
const panels = document.querySelectorAll('.section2_panel');
let currentTabIndex = 0;

/* ── GSAP ScrollTrigger Setup (Section 2 Tabs) ────── */
function initScrollTabs() {
    if (window.innerWidth <= 800 || !scrollTrack) return;

    // Clear existing triggers to prevent conflicts on resize
    ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === scrollTrack) st.kill();
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: scrollTrack,
            start: "top top",
            end: () => {
                let totalOverflow = 0;
                panels.forEach(p => {
                    const inner = p.querySelector('.section2_panel_inner');
                    const overflow = Math.max(0, inner.offsetHeight - p.offsetHeight);
                    totalOverflow += (overflow / window.innerHeight) * 100;
                });
                return `+=${200 + totalOverflow}%`;
            },
            pin: ".section2_sticky_inner",
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    panels.forEach((panel, i) => {
        const inner = panel.querySelector('.section2_panel_inner');
        const label = `tab-${i}`;

        tl.addLabel(label);

        // UI Update hook
        tl.add(() => {
            activateTabState(i);
        }, "+=0");

        // Overlapping Cross-fade
        tl.to(panel, {
            autoAlpha: 1,
            duration: 0.25,
            ease: "none"
        }, label);

        // Internal Content Scroll
        const getOverflow = () => Math.max(0, inner.offsetHeight - panel.offsetHeight);
        tl.to(inner, {
            y: () => -getOverflow(),
            duration: () => {
                const ov = getOverflow();
                return ov > 0 ? (ov / 1000) + 0.3 : 0.05;
            },
            ease: "none"
        });

        // Retention Pause
        tl.to({}, { duration: 0.1 });

        // Fade out unless it's the last panel
        if (i < panels.length - 1) {
            tl.to(panel, {
                autoAlpha: 0,
                duration: 0.25,
                ease: "none"
            });
        }
    });

    function activateTabState(index) {
        currentTabIndex = index;
        tabs.forEach(t => t.classList.remove('section2_tab_active'));
        if (tabs[index]) tabs[index].classList.add('section2_tab_active');
    }
}

/* ── Global Scroll Reveal (Smooth & One-Time) ─────── */
function initGlobalReveal() {
    const revealTargets = [
        '.products_section1_left > *',
        '.section2_heading > *',
        '.section3_content > *',
        '.section3_js_card',
        '.section3_button_wrapper',
        '.section4_heading > *',
        '.section4_card',
        '.section5_content > *'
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
function initCardInteractions() {
    // Section 3: 3D Tilt & Shine
    const s3Cards = document.querySelectorAll(".section3_js_card");
    s3Cards.forEach((card, index) => {
        const shine = card.querySelector(".card-shine");
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            gsap.to(card, {
                scale: 1.04,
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
    const s4Cards = document.querySelectorAll(".section4_card");
    s4Cards.forEach((card) => {
        const shineLayer = card.querySelector(".section4_card_shine");
        card.addEventListener("mousemove", (e) => {
            if (!shineLayer) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            shineLayer.style.background = `radial-gradient(circle 200px at ${x}px ${y}px, var(--spot-color), transparent 100%)`;
        });
    });
}

/* ── Navigation Actions ───────────────────────────── */
function initNavigation() {
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            if (window.innerWidth > 800 && scrollTrack) {
                const st = ScrollTrigger.getAll().find(t => t.trigger === scrollTrack);
                if (st) {
                    const label = `tab-${index}`;
                    const targetScroll = st.labelToScroll(label);
                    gsap.to(window, {
                        scrollTo: targetScroll,
                        duration: 0.8,
                        ease: "power3.inOut",
                        overwrite: true
                    });
                }
            } else {
                // Mobile behavior: direct toggle
                tabs.forEach(t => t.classList.remove('section2_tab_active'));
                panels.forEach(p => p.classList.remove('section2_panel_active'));
                tab.classList.add('section2_tab_active');
                if (panels[index]) panels[index].classList.add('section2_panel_active');
            }
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (window.innerWidth <= 800 || !scrollTrack) return;
        const st = ScrollTrigger.getAll().find(t => t.trigger === scrollTrack);
        if (!st || !st.isActive) return;

        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const next = Math.min(currentTabIndex + 1, tabs.length - 1);
            tabs[next]?.click();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = Math.max(currentTabIndex - 1, 0);
            tabs[prev]?.click();
        }
    });
}

/* ── Lifecycle Initialization ─────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    initScrollTabs();
    initGlobalReveal();
    initCardInteractions();
    initNavigation();
});

// Final refresh to ensure dimensions are correct after all media (logos/images) load
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// Dynamic refresh on substantial viewport resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});