/**
 * UI Animation pipeline configured to match GeneSilico layouts
 */

document.addEventListener("DOMContentLoaded", () => {

    // --- Scroll Entry Animation Subsystem ---
    const observeOptions = {
        threshold: 0.05,
        rootMargin: "0px 0px -40px 0px"
    };

    const entryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                entryObserver.unobserve(entry.target);
            }
        });
    }, observeOptions);

    document.querySelectorAll(".resource-animate-up").forEach(el => entryObserver.observe(el));


    // --- 1. Intersection Observer: Timeline Row Revealer ---
    const rowOptions = {
        threshold: 0.25,
        rootMargin: "0px 0px -60px 0px"
    };

    const rowObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const card = entry.target.querySelector('.resource-timeline-card-content');
            if (entry.isIntersecting) {
                entry.target.classList.add('is-active');
                if (card) {
                    card.style.opacity = "1";
                    card.style.transform = "translateX(0) scale(1)";
                }
            }
        });
    }, rowOptions);

    document.querySelectorAll('.resource-timeline-row').forEach(row => rowObserver.observe(row));


    // --- 2. Smart Spine Line Filler ---
    const timelineContainer = document.querySelector('.resource-timeline-container');
    const progressBar = document.getElementById('timelineProgress');

    function calculateSpineGrowth() {
        if (!timelineContainer || !progressBar) return;
        const boundingBox = timelineContainer.getBoundingClientRect();
        const vh = window.innerHeight;
        const trackStart = boundingBox.top - (vh / 1.8);
        const totalHeight = boundingBox.height;
        if (trackStart < 0) {
            let pct = Math.abs(trackStart) / totalHeight * 100;
            if (pct > 100) pct = 100;
            progressBar.style.height = `${pct}%`;
        } else {
            progressBar.style.height = `0%`;
        }
    }

    window.addEventListener('scroll', calculateSpineGrowth, { passive: true });
    window.addEventListener('resize', calculateSpineGrowth);




    // --- 4. Subtle 3D Card Tilt (feature & glow cards) ---
    const tiltTargets = document.querySelectorAll('.resource-feature-gradient-card, .resource-glow-card, .resource-staggered-insight-card');

    tiltTargets.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            const rotX = dy * -4;
            const rotY = dx * 4;
            card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });


    // --- 5. Section Badge Counter: Animated Numbers ---
    // Targets any element with data-count attribute (extendable)
    const countEls = document.querySelectorAll('[data-count]');
    if (countEls.length) {
        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.count, 10);
                const duration = 1400;
                const start = performance.now();
                function tick(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(eased * target).toLocaleString();
                    if (progress < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
                countObserver.unobserve(el);
            });
        }, { threshold: 0.5 });

        countEls.forEach(el => countObserver.observe(el));
    }


    // --- 6. Timeline Date Node Pulse on Activation ---
    // Adds a ripple ring whenever a node becomes active
    document.querySelectorAll('.resource-timeline-row').forEach(row => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const node = entry.target.querySelector('.resource-date-node');
                if (!node || node.dataset.pulsed) return;
                node.dataset.pulsed = "1";

                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute; inset: -8px; border-radius: 18px;
                    border: 2px solid rgba(0, 212, 168, 0.6);
                    animation: nodeRipple 0.7s ease-out forwards;
                    pointer-events: none;
                `;
                node.style.position = 'relative';
                node.appendChild(ripple);
                setTimeout(() => ripple.remove(), 750);
            });
        }, { threshold: 0.5 });
        observer.observe(row);
    });

    // Inject ripple keyframe once
    if (!document.getElementById('gsAnimStyles')) {
        const style = document.createElement('style');
        style.id = 'gsAnimStyles';
        style.textContent = `
            @keyframes nodeRipple {
                from { opacity: 1; transform: scale(1); }
                to   { opacity: 0; transform: scale(1.4); }
            }
        `;
        document.head.appendChild(style);
    }
});
