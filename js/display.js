const upload = document.getElementById('upload');
const gallery = document.getElementById('gallery');
const viewer = document.getElementById('viewer');
const viewerImg = document.getElementById('viewerImg');

let images = [];
let currentIndex = 0;
let interval = null;

// Upload images
upload.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);

  files.forEach(file => {
    const reader = new FileReader();

    reader.onload = function(event) {
      const src = event.target.result;
      images.push(src);

      const img = document.createElement('img');
      img.src = src;

      img.addEventListener('click', () => {
        startSlideshow(images.indexOf(src));
      });

      gallery.appendChild(img);
    };

    reader.readAsDataURL(file);
  });
});

// Start slideshow
function startSlideshow(index) {
  if (images.length === 0) return;

  clearInterval(interval);

  currentIndex = index;
  viewer.classList.remove('hidden');
  showImage();

  interval = setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
  }, 3000);
}

// Show image
function showImage() {
  viewerImg.src = images[currentIndex];
}

// Exit fullscreen
viewer.addEventListener('click', () => {
  viewer.classList.add('hidden');
  clearInterval(interval);
});