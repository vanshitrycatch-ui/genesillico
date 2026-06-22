

const openButtons = document.querySelectorAll(".home-page-openVideoModal");
const modal = document.getElementById("home-page-videoModal");
const closeBtn = document.querySelector(".home-page-close-modal");
const video = document.getElementById("home-page-modalVideo");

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