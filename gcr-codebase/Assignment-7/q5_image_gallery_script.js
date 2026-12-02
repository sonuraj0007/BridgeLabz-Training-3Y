// Q5 – Open a modal preview for the image that was clicked.
const gallery = document.querySelector("#gallery");
const imageModal = document.querySelector("#imageModal");
const modalContent = document.querySelector("#modalContent");
const largeImage = document.querySelector("#largeImage");
const closeModalButton = document.querySelector("#closeModal");

gallery.addEventListener("click", (event) => {
  if (event.target.tagName !== "IMG") return;
  largeImage.src = event.target.src.replace("/500/350", "/1200/800");
  largeImage.alt = event.target.alt;
  imageModal.classList.add("open");
  imageModal.setAttribute("aria-hidden", "false");
});

// Stop clicks inside the modal content from reaching the overlay.
modalContent.addEventListener("click", (event) => event.stopPropagation());

function closeModal() {
  imageModal.classList.remove("open");
  imageModal.setAttribute("aria-hidden", "true");
  largeImage.src = "";
}

imageModal.addEventListener("click", closeModal);
closeModalButton.addEventListener("click", closeModal);
