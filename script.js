// Store images in an array
const images = ["helmet1.jpg", "helmet2.jpg", "helmet4.jpg"];
let currentIndex = 0; // Start with the first image

// Get the image element and the arrow buttons
const imageElement = document.getElementById('helmet-image');
const leftArrow = document.querySelector('.arrow.left');
const rightArrow = document.querySelector('.arrow.right');

// Update the image based on the current index
function updateImage() {
  imageElement.src = images[currentIndex];
}

// Event listener for left arrow
leftArrow.addEventListener('click', () => {
  currentIndex = (currentIndex === 0) ? images.length - 1 : currentIndex - 1;
  updateImage();
});

// Event listener for right arrow
rightArrow.addEventListener('click', () => {
  currentIndex = (currentIndex === images.length - 1) ? 0 : currentIndex + 1;
  updateImage();
});


