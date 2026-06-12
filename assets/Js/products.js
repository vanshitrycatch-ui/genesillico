/* =====================================================
   products.js — Premium Interactions & Scroll Logic
   ===================================================== */

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ── DOM Selectors ────────────────────────────────── */
const scrollTrack = document.querySelector('.section2_scroll_track');
// Narrow selectors to only target the scroll-driven version
const scrollTabs = document.querySelectorAll('.section2_scroll_track .section2_tab');
const scrollPanels = document.querySelectorAll('.section2_scroll_track .section2_panel');
let currentTabIndex = 0;
let isProgrammaticScrolling = false;

/* ── GSAP ScrollTrigger Setup (Section 2 Tabs) ────── */
function initScrollTabs() {
    if (window.innerWidth <= 1024 || !scrollTrack) return;

    // Clear existing triggers to prevent conflicts on resize
    ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === scrollTrack) st.kill();
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: scrollTrack,
            start: "top top",
            end: () => `+=${scrollPanels.length * 85}%`, // Reduced from 100% to tighten scroll distance
            pin: ".section2_sticky_inner",
            scrub: 0.3, // Snappier response
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    scrollPanels.forEach((panel, i) => {
        const inner = panel.querySelector('.section2_panel_inner');
        const label = `tab-${i}`;

        // Panel Fade-In (overlaps with previous fade-out)
        tl.to(panel, {
            autoAlpha: 1,
            duration: 0.35,
            ease: "power2.inOut"
        }, i === 0 ? 0 : "-=0.2");

        // UI Update + Label (Placed AFTER fade-in for visibility)
        tl.addLabel(label);
        tl.add(() => {
            if (!isProgrammaticScrolling) {
                activateTabState(i);
            }
        }, label);

        // Internal Content Scroll (sticky duration)
        const getOverflow = () => Math.max(0, inner.offsetHeight - panel.offsetHeight);
        if (getOverflow() > 0) {
            tl.to(inner, {
                y: () => -getOverflow(),
                duration: () => (getOverflow() / 1000) + 0.4,
                ease: "none"
            });
        }

        // Retention Pause — keeps content visible
        tl.to({}, { duration: 0.2 });

        // Fade out unless it's the last panel
        if (i < scrollPanels.length - 1) {
            tl.to(panel, {
                autoAlpha: 0,
                duration: 0.3,
                ease: "power2.inOut"
            });
        }
    });

    function activateTabState(index) {
        currentTabIndex = index;
        scrollTabs.forEach(t => t.classList.remove('section2_tab_active'));
        if (scrollTabs[index]) scrollTabs[index].classList.add('section2_tab_active');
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
window.switchTab = function (index) {
    if (window.innerWidth > 1024 && scrollTrack) {
        const st = ScrollTrigger.getAll().find(t => t.trigger === scrollTrack);
        if (st) {
            const label = `tab-${index}`;
            const targetScroll = st.labelToScroll(label);

            isProgrammaticScrolling = true;

            // Immediately update tab state for feel of "directness"
            scrollTabs.forEach(t => t.classList.remove('section2_tab_active'));
            scrollTabs[index].classList.add('section2_tab_active');

            gsap.to(window, {
                scrollTo: { y: targetScroll, autoKill: false },
                duration: 0.8, // Slightly faster for responsiveness
                ease: "expo.inOut",
                overwrite: "auto",
                onUpdate: () => {
                    // Critical: Update ScrollTrigger to force the timeline to sync 
                    // this removes the "white screen" delay
                    st.update();
                },
                onComplete: () => {
                    isProgrammaticScrolling = false;
                    currentTabIndex = index;
                    // Ensure final state is correct
                    ScrollTrigger.refresh();
                }
            });
        }
    } else {
        // Mobile behavior: direct toggle
        scrollTabs.forEach(t => t.classList.remove('section2_tab_active'));
        scrollPanels.forEach(p => p.classList.remove('section2_panel_active'));
        scrollTabs[index].classList.add('section2_tab_active');
        if (scrollPanels[index]) scrollPanels[index].classList.add('section2_panel_active');
    }
}

/* ── Click-Only Version Smooth Toggle ──────────────── */
window.switchTabClickOnly = function (index) {
    const clickOnlyContainer = document.querySelector('.section2_clickonly');
    if (!clickOnlyContainer) return;

    const coTabs = clickOnlyContainer.querySelectorAll('.section2_tab');
    const coPanels = clickOnlyContainer.querySelectorAll('.section2_panel');

    // Update Tab UI
    coTabs.forEach(t => t.classList.remove('section2_tab_active'));
    coTabs[index].classList.add('section2_tab_active');

    // Smooth Panel Transition
    const currentPanel = clickOnlyContainer.querySelector('.section2_panel_active');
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
                currentPanel.classList.remove('section2_panel_active');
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
                targetPanel.classList.add('section2_panel_active');
            }
        },
        "-=0.1"
    );
}

function initNavigation() {
    scrollTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => switchTab(index));
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (window.innerWidth <= 1024 || !scrollTrack) return;
        const st = ScrollTrigger.getAll().find(t => t.trigger === scrollTrack);
        if (!st || !st.isActive) return;

        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const next = Math.min(currentTabIndex + 1, scrollTabs.length - 1);
            switchTab(next);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = Math.max(currentTabIndex - 1, 0);
            switchTab(prev);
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