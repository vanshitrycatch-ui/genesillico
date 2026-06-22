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
          // Close other items
          platformSection3Items.forEach(otherItem => {
            otherItem.classList.remove("active");
            const otherContent = otherItem.querySelector(".platform-page-section3-content");
            const otherIcon = otherItem.querySelector(".platform-page-section3-icon");
            if (otherContent) otherContent.style.maxHeight = null;
            if (otherIcon) otherIcon.textContent = "+";
          });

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

