// section 1


document.addEventListener("DOMContentLoaded", () => {
    const visualContainer = document.querySelector('.science-page-section-1-hero-visual');
    const hubContainer = document.querySelector('.science-page-section-1-hub-container');
    const twinContainer = document.querySelector('.science-page-section-1-digital-twin-container');
    const nodes = document.querySelectorAll('.node');
    const canvas = document.getElementById('science-page-section-1-network-canvas');
    const ctx = canvas.getContext('2d');

    function getDynamicRadius() {
        if (window.innerWidth <= 500) return 90;   // Scaled down for mobile
        if (window.innerWidth <= 1024) return 130; // Scaled down for tablets
        return 160;                                // Scaled down for desktop (from 220)
    }

    function positionNodes() {
        const centerX = hubContainer.offsetWidth / 2;
        const centerY = hubContainer.offsetHeight / 2;
        const currentRadius = getDynamicRadius();

        nodes.forEach(node => {
            const angleDeg = parseFloat(node.getAttribute('data-angle'));
            const angleRad = (angleDeg * Math.PI) / 180;

            const x = centerX + currentRadius * Math.cos(angleRad) - (node.offsetWidth / 2);
            const y = centerY + currentRadius * Math.sin(angleRad) - (node.offsetHeight / 2);

            node.style.left = `${x}px`;
            node.style.top = `${y}px`;
        });
    }

    function drawNetworkConnections() {
        canvas.width = visualContainer.offsetWidth;
        canvas.height = visualContainer.offsetHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const parentRect = visualContainer.getBoundingClientRect();
        const hubRect = hubContainer.getBoundingClientRect();
        const twinRect = twinContainer.getBoundingClientRect();

        const hubCenterX = (hubRect.left + hubRect.width / 2) - parentRect.left;
        const hubCenterY = (hubRect.top + hubRect.height / 2) - parentRect.top;

        const twinCenterX = (twinRect.left + twinRect.width / 2) - parentRect.left;
        const twinCenterY = (twinRect.top + twinRect.height / 2) - parentRect.top;

        const currentRadius = getDynamicRadius();
        const innerHubRadius = window.innerWidth <= 500 ? 45 : 65;

        // 1. Draw left-side radiating rays
        nodes.forEach(node => {
            const angleDeg = parseFloat(node.getAttribute('data-angle'));
            const angleRad = (angleDeg * Math.PI) / 180;
            const nodeColor = node.style.getPropertyValue('--color') || '#6ed3eb';

            const dirX = Math.cos(angleRad);
            const dirY = Math.sin(angleRad);

            const offsets = [-3, 0, 3];
            offsets.forEach(offset => {
                ctx.beginPath();
                ctx.moveTo(hubCenterX + innerHubRadius * dirX - (dirY * offset), hubCenterY + innerHubRadius * dirY + (dirX * offset));
                ctx.lineTo(hubCenterX + currentRadius * dirX - (dirY * offset), hubCenterY + currentRadius * dirY + (dirX * offset));
                ctx.strokeStyle = nodeColor;
                ctx.globalAlpha = offset === 0 ? 0.35 : 0.12;
                ctx.lineWidth = 1;
                ctx.stroke();
            });
        });
        ctx.globalAlpha = 1.0;

        // 2. THE BRIDGE CONNECTION: Direct line passing context layer vectors behind twin axis orientation
        const isVerticalLayout = window.innerWidth <= 800;
        const startX = isVerticalLayout ? hubCenterX : hubCenterX + innerHubRadius;
        const startY = isVerticalLayout ? hubCenterY + innerHubRadius : hubCenterY;
        const endX = twinCenterX;
        const endY = twinCenterY;

        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(110, 211, 235, 0.6)';

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);

        let gradient = ctx.createLinearGradient(startX, startY, endX, endY);
        gradient.addColorStop(0, 'rgba(110, 211, 235, 0.8)');
        gradient.addColorStop(0.6, 'rgba(110, 211, 235, 0.5)');
        gradient.addColorStop(1, 'rgba(162, 142, 240, 0.0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
    }

    function init() {
        positionNodes();
        setTimeout(drawNetworkConnections, 60);
    }

    window.addEventListener('resize', init);
    init();
});



// section 1 end


// section 3 js
document.addEventListener("DOMContentLoaded", () => {
    const scienceNodes = document.querySelectorAll(".science-page-section-2-node");
    const arrowChannels = document.querySelectorAll(".science-page-section-2-arrow-channel");
    const ambientGlow = document.getElementById("scienceSectionGlow");

    scienceNodes.forEach((node) => {
        const card = node.querySelector(".science-page-section-2-glass-card");
        const colorHex = node.getAttribute("data-color");
        const nodeIdx = parseInt(node.getAttribute("data-node-idx"));

        // --- 3D Floating Vector Matrix: Desktop Limit Check ---
        node.addEventListener("mousemove", (e) => {
            if (window.innerWidth <= 1025) return;

            const rect = node.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const tiltX = -(y - rect.height / 2) / 12;
            const tiltY = (x - rect.width / 2) / 12;

            card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.015)`;
        });

        // --- Active Laser Accelerator System ---
        const activateFlowElements = () => {
            if (ambientGlow) {
                ambientGlow.style.background = `radial-gradient(circle at center, ${colorHex}1a 0%, transparent 70%)`;
            }

            // Target previous incoming arrow vector
            if (nodeIdx > 0) {
                const prevArrow = arrowChannels[nodeIdx - 1];
                if (prevArrow) prevArrow.classList.add("active-boost");
            }

            // Target next outgoing arrow vector
            if (nodeIdx < scienceNodes.length - 1) {
                const nextArrow = arrowChannels[nodeIdx];
                if (nextArrow) nextArrow.classList.add("active-boost");
            }
        };

        const deactivateFlowElements = () => {
            if (window.innerWidth > 1025) {
                card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
            }

            if (ambientGlow) {
                ambientGlow.style.background = "radial-gradient(circle at center, rgba(56, 189, 248, 0.04) 0%, transparent 70%)";
            }

            arrowChannels.forEach(channel => channel.classList.remove("active-boost"));
        };

        // Desktop Listener Mapping
        node.addEventListener("mouseenter", activateFlowElements);
        node.addEventListener("mouseleave", deactivateFlowElements);

        // Mobile Safe Touch Mapping
        node.addEventListener("touchstart", () => {
            arrowChannels.forEach(channel => channel.classList.remove("active-boost"));
            activateFlowElements();
        }, { passive: true });
    });

    // (Legacy cascade removed in favor of Master Scroll Reveal Engine)
});
// section 3 js end


// section 4

// document.addEventListener("DOMContentLoaded", () => {
//     const flowContainer = document.querySelector('.science-page-section-3-flow-container');
//     const nodes = document.querySelectorAll('.science-page-section-3-step-node');
//     const arrows = document.querySelectorAll('.science-page-section-3-vector-arrow');
//     const ambientGlow = document.getElementById('scienceSection3Glow');

//     if (!flowContainer) return;

//     // 1. Configure initial states for entry performance cascade
//     nodes.forEach(node => {
//         node.style.opacity = "0";
//         node.style.transform = "scale(0.85) translateY(20px)";
//         node.style.transition = "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)";
//     });

//     arrows.forEach(arrow => {
//         arrow.style.opacity = "0";
//         arrow.style.transition = "opacity 0.5s ease";
//     });

//     // (Legacy observer removed in favor of Master Scroll Reveal Engine)

//     // 3. Optional interactive background ambient color engine tracking on node hovers
//     nodes.forEach(node => {
//         const structuralColorGlow = node.getAttribute('data-glow');

//         node.addEventListener('mouseenter', () => {
//             if (ambientGlow && structuralColorGlow) {
//                 ambientGlow.style.background = `radial-gradient(circle at center, ${structuralColorGlow} 0%, transparent 70%)`;
//             }
//         });

//         node.addEventListener('mouseleave', () => {
//             if (ambientGlow) {
//                 ambientGlow.style.background = "radial-gradient(circle at center, rgba(56, 189, 248, 0.04) 0%, transparent 70%)";
//             }
//         });
//     });
// });

document.addEventListener("DOMContentLoaded", () => {
    const flowContainer = document.querySelector('.science-page-section-3-flow-container');
    const nodes = document.querySelectorAll('.science-page-section-3-step-node');
    const arrows = document.querySelectorAll('.science-page-section-3-vector-arrow');
    const ambientGlow = document.getElementById('scienceSection3Glow');

    if (!flowContainer) return;

    // 1. Configure initial states for entry performance cascade
    nodes.forEach(node => {
        node.style.opacity = "0";
        // CHANGED: Changed translateX from a negative/zero to positive 30px so it drifts from right to left
        // Also adjusted translateY for a smoother combination
        node.style.transform = "scale(0.85) translateX(30px) translateY(10px)";
        // CHANGED: Increased duration from 0.7s to 1.4s to slow down the animation
        node.style.transition = "all 1.4s cubic-bezier(0.16, 1, 0.3, 1)";
    });

    arrows.forEach(arrow => {
        arrow.style.opacity = "0";
        // CHANGED: Increased duration from 0.5s to 1.0s to slow down the arrow fade-in
        arrow.style.transition = "opacity 1.0s ease";
    });

    // (Legacy observer removed in favor of Master Scroll Reveal Engine)

    // 3. Optional interactive background ambient color engine tracking on node hovers
    nodes.forEach(node => {
        const structuralColorGlow = node.getAttribute('data-glow');

        node.addEventListener('mouseenter', () => {
            if (ambientGlow && structuralColorGlow) {
                ambientGlow.style.background = `radial-gradient(circle at center, ${structuralColorGlow} 0%, transparent 70%)`;
            }
        });

        node.addEventListener('mouseleave', () => {
            if (ambientGlow) {
                ambientGlow.style.background = "radial-gradient(circle at center, rgba(56, 189, 248, 0.04) 0%, transparent 70%)";
            }
        });
    });
});
// section 5
// --- Section 4: Premium GSAP Card Carousel ---
/* Carousel disabled as per user request for static layout
const scienceSec4Deck = document.getElementById('science-page-sec-4-deck');
if (scienceSec4Deck) {
    ... (omitted for brevity in replacement chunk) ...
}
*/

// Master Scroll Reveal Engine
window.addEventListener('load', () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // 1. Single Reveals (Headings, Lead paragraphs, etc.)
        const reveals = [
            '.science-page-section-1-hero-content > *',
            '.science-page-section-2-header > *',
            '.science-page-section-3-header > *',
            '.science-page-sec-4-header > *',
            '.science-page-sec-5-reveal-element',
            '.science-page-sec-7-reveal',
            '.gs-reveal'
        ];

        reveals.forEach(selector => {
            gsap.utils.toArray(selector).forEach(el => {
                gsap.fromTo(el,
                    { opacity: 0, y: 30, visibility: "hidden" },
                    {
                        opacity: 1,
                        y: 0,
                        visibility: "visible",
                        duration: 0.7,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 105%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            });
        });

        // 2. Staggered Reveals (Cards, Grid Items, etc.)
        const staggerGroups = [
            { parent: '.science-page-section-2-container', items: '.science-page-section-2-node' },
            { parent: '.science-page-section-3-flow-container', items: '.science-page-section-3-step-node, .science-page-section-3-vector-arrow' },
            { parent: '.science-page-sec-4-deck-container', items: '.science-page-sec-4-card' },
            { parent: '.science-page-sec-6-list', items: '.science-page-sec-6-item' },
            { parent: '.science-page-sec-7-matrix-grid', items: '.science-page-sec-7-matrix-card' }
        ];

        staggerGroups.forEach(group => {
            const container = document.querySelector(group.parent);
            if (container) {
                gsap.fromTo(gsap.utils.toArray(group.items),
                    { opacity: 0, y: 40, visibility: "hidden" },
                    {
                        opacity: 1,
                        y: 0,
                        visibility: "visible",
                        duration: 0.8,
                        stagger: 0.08,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: container,
                            start: "top 105%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            }
        });

        // Special Case: Closed Loop Feedback Path Animation
        const feedbackLoop = document.querySelector('.science-page-section-3-loop-pulse');
        if (feedbackLoop) {
            gsap.fromTo(feedbackLoop,
                { strokeDashoffset: 1000, opacity: 0 },
                {
                    strokeDashoffset: 0,
                    opacity: 1,
                    duration: 3,
                    ease: "power1.inOut",
                    scrollTrigger: {
                        trigger: '.science-page-section-3-flow-container',
                        start: "top 50%"
                    }
                }
            );
        }
    }
});



// section 6

/* IntersectionObserver disabled in favor of Master Scroll Reveal Engine
document.addEventListener("DOMContentLoaded", () => {
    const revealTargets = document.querySelectorAll('.science-page-sec-5-reveal-element');
    ...
});
*/


// section 6

document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Dynamic Intersection Cascade Observer ---
    const cascadeTargets = document.querySelectorAll('.science-page-sec-6-scroll-reveal');

    const cascadeObserverOptions = {
        root: null,
        rootMargin: "0px 0px -60px 0px",
        threshold: 0.05
    };

    const cascadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('science-page-sec-6-triggered');
                observer.unobserve(entry.target);
            }
        });
    }, cascadeObserverOptions);

    cascadeTargets.forEach(target => cascadeObserver.observe(target));


    // --- 2. Interactive 3D Card Parallax Tilt Matrix ---
    const cards = document.querySelectorAll('.science-page-sec-6-item');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            // Only apply 3D tilt movement on desktop screens (> 800px) to prevent layout shifting on mobile touch
            if (window.innerWidth <= 800) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - y) / centerY) * 3;
            const rotateY = ((x - centerX) / centerX) * 3;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
});
// (Legacy observers consolidated into Master Scroll Reveal Engine)