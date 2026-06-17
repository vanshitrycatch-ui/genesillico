

// const openBtn = document.querySelectorAll(".openVideoModal");
// const modal = document.getElementById("videoModal");
// const closeBtn = document.querySelector(".close-modal");
// const video = document.getElementById("modalVideo");

// // Open Modal
// openBtn.addEventListener("click", () => {
//   modal.classList.add("active");
//   video.currentTime = 0;
//   video.play();
// });

// // Close Modal
// function closeModal() {
//   modal.classList.remove("active");
//   video.pause();
//   video.currentTime = 0;
// }

// closeBtn.addEventListener("click", closeModal);

// // Close when clicking outside video
// modal.addEventListener("click", (e) => {
//   if (e.target === modal) {
//     closeModal();
//   }
// });

// // Close with ESC key
// document.addEventListener("keydown", (e) => {
//   if (e.key === "Escape" && modal.classList.contains("active")) {
//     closeModal();
//   }
// });


const openButtons = document.querySelectorAll(".openVideoModal");
const modal = document.getElementById("videoModal");
const closeBtn = document.querySelector(".close-modal");
const video = document.getElementById("modalVideo");

// Open Modal from any button
openButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    modal.classList.add("active");
    video.currentTime = 0;
    video.play();
  });
});

// Close Modal
function closeModal() {
  modal.classList.remove("active");
  video.pause();
  video.currentTime = 0;
}

closeBtn.addEventListener("click", closeModal);

// Click outside video
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});