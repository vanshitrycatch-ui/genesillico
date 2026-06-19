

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

