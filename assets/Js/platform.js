

/* ====================================
   PLATFORM HERO PROGRESS BAR
==================================== */

const treatmentCard =
  document.querySelector(".platformhero-treatment-card");

if (treatmentCard) {

  const progressObserver =
    new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const bars =
            treatmentCard.querySelectorAll(
              ".platformhero-progress-fill"
            );

          bars.forEach(bar => {

            const width =
              bar.dataset.width;

            bar.style.width =
              width + "%";

          });

          const counters =
            treatmentCard.querySelectorAll(
              ".platformhero-percent"
            );

          counters.forEach(counter => {

            const target =
              parseInt(counter.dataset.value);

            let count = 0;

            const interval =
              setInterval(() => {

                count++;

                counter.innerText =
                  count + "%";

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

const platformSection3Items =
  document.querySelectorAll(
    ".platformSection3-item"
  );

platformSection3Items.forEach(item => {

  const trigger =
    item.querySelector(
      ".platformSection3-trigger"
    );

  const content =
    item.querySelector(
      ".platformSection3-content"
    );

  const icon =
    item.querySelector(
      ".platformSection3-icon"
    );

  trigger.addEventListener("click", () => {

    const isOpen =
      item.classList.contains("active");

    if (isOpen) {

      item.classList.remove("active");

      content.style.maxHeight = null;

      icon.textContent = "+";

    } else {

      item.classList.add("active");

      content.style.maxHeight =
        content.scrollHeight + "px";

      icon.textContent = "−";

    }

  });

});


/* ====================================
   TIMELINE ANIMATION
==================================== */

const timelineItems =
  document.querySelectorAll(".timeline-item");

const timelineLine =
  document.querySelector(".trustLine");

if (timelineItems.length > 0) {

  const timelineObserver =
    new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            "active"
          );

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

if (timelineLine) {

  window.addEventListener("scroll", () => {

    const timeline =
      document.querySelector(
        ".trustTimeline"
      );

    if (!timeline) return;

    const rect =
      timeline.getBoundingClientRect();

    const visible =
      window.innerHeight - rect.top;

    const height =
      Math.min(
        visible,
        timeline.offsetHeight
      );

    timelineLine.style.height =
      `${height}px`;

  });

}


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
