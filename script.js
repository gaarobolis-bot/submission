
// Store the two images
const images = [
    "photo1.jpg",
    "photo2.jpg"
];

// Start with the first image
let currentImage = 0;

// Function to display the next image
function nextImage() {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    document.getElementById("myPhoto").src =
        images[currentImage];
}

// Function to display the previous image
function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    document.getElementById("myPhoto").src =
        images[currentImage];
}
