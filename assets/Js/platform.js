
// const platformItems = document.querySelectorAll(".platformSection3Item");

// platformItems.forEach(item => {

//   const btn = item.querySelector(".platformSection3Title");

//   btn.addEventListener("click", () => {

//     item.classList.toggle("active");

//   });

// });


// const platformSection3Items =
// document.querySelectorAll(".platformSection3-item");

// platformSection3Items.forEach(item => {

//     const trigger =
//     item.querySelector(".platformSection3-trigger");

//     trigger.addEventListener("click", () => {

//         item.classList.toggle("active");

//         const icon =
//         item.querySelector(".platformSection3-icon");

//         icon.textContent =
//         item.classList.contains("active")
//         ? "−"
//         : "+";

//     });

// });

// section 3 
const platformSection3Items =
document.querySelectorAll(".platformSection3-item");

   platformSection3Items.forEach(item => {

    const trigger =
        item.querySelector(".platformSection3-trigger");

    const content =
        item.querySelector(".platformSection3-content");

    const icon =
        item.querySelector(".platformSection3-icon");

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


// secion 4

const timelineItems = document.querySelectorAll(".timeline-item");
const timelineLine = document.querySelector(".trustLine");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }

    });
  },
  {
    threshold: 0.2
  }
);

timelineItems.forEach((item) => {
  observer.observe(item);
});

/* Timeline Line Grow Animation */

window.addEventListener("scroll", () => {

  const timeline = document.querySelector(".trustTimeline");

  const rect = timeline.getBoundingClientRect();

  const visible = window.innerHeight - rect.top;

  const height = Math.min(
    visible,
    timeline.offsetHeight
  );

  timelineLine.style.height = `${height}px`;

});