/**
 * Platform Page Specific Functionality
 */
function platformPageInit() {
  /* ====================================
     PLATFORM HERO PROGRESS BAR
  ==================================== */
  const treatmentCard = document.querySelector(".platform-page-hero-card-treatment");

  if (treatmentCard) {
    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bars = treatmentCard.querySelectorAll(".platform-page-progress-fill");

          bars.forEach(bar => {
            const width = bar.dataset.width;
            bar.style.width = width + "%";
          });

          const counters = treatmentCard.querySelectorAll(".platform-page-percent");

          counters.forEach(counter => {
            const target = parseInt(counter.dataset.value);
            let count = 0;
            const interval = setInterval(() => {
              count++;
              counter.innerText = count + "%";
              if (count >= target) {
                clearInterval(interval);
              }
            }, 20);
          });

          progressObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });

    progressObserver.observe(treatmentCard);
  }

  /* ====================================
    PLATFORM SECTION 3 ACCORDION
 ==================================== */
  const platformSection3Items = document.querySelectorAll(".platform-page-section3-item");

  platformSection3Items.forEach(item => {
    const trigger = item.querySelector(".platform-page-section3-trigger");
    const content = item.querySelector(".platform-page-section3-content");
    const icon = item.querySelector(".platform-page-section3-icon");

    if (trigger && content && icon) {
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("active");

        if (isOpen) {
          item.classList.remove("active");
          content.style.maxHeight = null;
          icon.textContent = "+";
        } else {
          item.classList.add("active");
          content.style.maxHeight = content.scrollHeight + "px";
          icon.textContent = "−";
        }
      });
    }
  });

  /* ====================================
     TIMELINE ANIMATION
  ==================================== */
  const timelineItems = document.querySelectorAll(".platform-page-timeline-item");

  if (timelineItems.length > 0) {
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, {
      threshold: 0.2
    });

    timelineItems.forEach(item => {
      timelineObserver.observe(item);
    });
  }

  /* ====================================
     TIMELINE LINE GROW
  ==================================== */
  const timelineLine = document.querySelector(".platform-page-trust-line");
  if (timelineLine) {
    window.addEventListener("scroll", () => {
      const timeline = document.querySelector(".platform-page-trust-timeline");
      if (!timeline) return;

      const rect = timeline.getBoundingClientRect();
      const visible = window.innerHeight - rect.top;
      const height = Math.min(visible, timeline.offsetHeight);

      timelineLine.style.height = `${height}px`;
    });
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", platformPageInit);


/* ====================================
   SMOOTH SCROLL REVEAL
   Targets existing elements by class —
   zero changes to platform.html
==================================== */

(function () {

  /* Skip if user prefers reduced motion */
  if (window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches) return;

  /* ---- IntersectionObserver ---- */
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('sr-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px'
    }
  );

  /* ---- Helper: add class + optional delay, then observe ---- */
  function prep(el, animClass, delayMs) {
    if (!el) return;
    el.classList.add(animClass);
    if (delayMs) el.style.transitionDelay = delayMs + 'ms';
    observer.observe(el);
  }

  /* ---- Register all elements ---- */
  function initReveal() {

    /* === HERO CARDS SECTION === */
    document.querySelectorAll('.platformhero-card').forEach(function (card, i) {
      prep(card, 'sr-fade-up', i * 130);
    });

    /* === SECTION 2 === */
    prep(document.querySelector('.platformSection2-header'), 'sr-fade-up', 0);
    document.querySelectorAll('.platformSection2_card').forEach(function (card, i) {
      prep(card, 'sr-fade-up', i * 120);
    });

    /* === SECTION 3 === */
    prep(document.querySelector('.platformSection3-header'), 'sr-fade-left', 0);
    prep(document.querySelector('.platformSection3-accordion'), 'sr-fade-up', 160);
    prep(document.querySelector('.platformSection3-right'), 'sr-fade-right', 0);

    /* === SECTION 4 — TRUST STACK === */
    prep(document.querySelector('.trustStack-header'), 'sr-fade-up', 0);

    /* === SECTION 5 === */
    prep(document.querySelector('.platformSection5-heading'), 'sr-fade-up', 0);
    document.querySelectorAll('.platformSection5-item').forEach(function (item, i) {
      prep(item, 'sr-fade-up', i * 110);
    });

    /* === SECTION 6 === */
    prep(document.querySelector('.platformSection6-quote'), 'sr-fade-scale', 0);
    prep(document.querySelector('.platformSection6-author'), 'sr-fade-up', 220);

    /* === CTA === */
    prep(document.querySelector('.section5_container'), 'sr-fade-up', 0);

  }

  /* Run after DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }

}());



document.addEventListener("DOMContentLoaded", () => {
  const hoverCards = document.querySelectorAll(".hover-reveal");

  hoverCards.forEach(card => {
    // Desktop Pointer Enter / Leave Actions
    card.addEventListener("mouseenter", () => {
      card.classList.add("expanded");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("expanded");
    });

    // Mobile Tap Support
    card.addEventListener("click", (e) => {
      const isCurrentlyExpanded = card.classList.contains("expanded");

      // Clear out any other active opened cards on mobile viewports
      hoverCards.forEach(c => c.classList.remove("expanded"));

      if (!isCurrentlyExpanded) {
        card.classList.add("expanded");
      }
    });
  });

  // Flywheel Accordion-Diagram Interaction
  const flywheelAccordionItems = document.querySelectorAll(".flywheel-accordion-item");
  const flywheelCapsules = document.querySelectorAll(".flywheel-diagram-container .capsule");

  flywheelAccordionItems.forEach(item => {
    const header = item.querySelector(".flywheel-accordion-header");
    const icon = item.querySelector(".flywheel-accordion-icon");
    const stepNum = item.dataset.step;

    if (header) {
      header.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all items
        flywheelAccordionItems.forEach(i => {
          i.classList.remove("active");
          const ic = i.querySelector(".flywheel-accordion-icon");
          if (ic) ic.textContent = "+";
        });

        // Deactivate all capsules
        flywheelCapsules.forEach(cap => {
          cap.classList.remove("active");
        });

        // Open clicked item if it wasn't already active
        if (!isActive) {
          item.classList.add("active");
          if (icon) icon.textContent = "−";

          // Activate corresponding diagram capsule
          const activeCapsule = document.querySelector(`.flywheel-diagram-container .capsule[data-step="${stepNum}"]`);
          if (activeCapsule) {
            activeCapsule.classList.add("active");
          }
        }
      });
    }
  });

  // Capsule click highlights corresponding accordion item
  flywheelCapsules.forEach(capsule => {
    capsule.addEventListener("click", () => {
      const stepNum = capsule.dataset.step;
      const targetItem = document.querySelector(`.flywheel-accordion-item[data-step="${stepNum}"]`);
      if (targetItem) {
        const header = targetItem.querySelector(".flywheel-accordion-header");
        if (header) {
          header.click();
        }
      }
    });
  });
});