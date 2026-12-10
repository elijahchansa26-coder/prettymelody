
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// PHOTO LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const closeButton = document.getElementById("lightboxClose");
const nextButton = document.getElementById("lightboxNext");
const prevButton = document.getElementById("lightboxPrev");

const photos = [...document.querySelectorAll(".photo-card img")];

let currentPhoto = 0;
let previousFocus = null;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;

  const photo = photos[currentPhoto];
  const card = photo.closest(".photo-card");

  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;

  lightboxCaption.textContent =
    card.querySelector(".photo-caption").innerText;

}

function openLightbox(index) {
  previousFocus = document.activeElement;

  showPhoto(index);

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";
  document.body.style.overflow = "";

  if (previousFocus) {
    previousFocus.focus();
  }
}

// OPEN PHOTO WHEN CLICKED
photos.forEach((photo, index) => {
  photo.addEventListener("click", () => {
    openLightbox(index);
  });
});

// NEXT PHOTO
nextButton.addEventListener("click", () => {
  showPhoto(currentPhoto + 1);
});

// PREVIOUS PHOTO
prevButton.addEventListener("click", () => {
  showPhoto(currentPhoto - 1);
});

// CLOSE PHOTO
closeButton.addEventListener("click", closeLightbox);

// CLOSE WHEN CLICKING OUTSIDE THE IMAGE
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// KEYBOARD CONTROLS
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("active")) return;

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowRight") {
    showPhoto(currentPhoto + 1);
  }

  if (event.key === "ArrowLeft") {
    showPhoto(currentPhoto - 1);
  }
});
