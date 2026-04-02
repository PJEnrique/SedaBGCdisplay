// ===== Dashboard Access Security =====
const dashboardPassword = "Sedabgc2026"; // <-- set your dashboard password here

// Check session storage for authenticated user
if (!sessionStorage.getItem("authenticated")) {
  const enteredPassword = prompt("Enter dashboard password:");
  
  if (enteredPassword === null || enteredPassword !== dashboardPassword) {
    alert("Incorrect password! Access denied.");
    document.body.innerHTML = "<h1 style='text-align:center;margin-top:50px;'>Access Denied</h1>";
    throw new Error("Access denied: wrong password"); // stop script execution
  } else {
    sessionStorage.setItem("authenticated", "true");
  }
}

// ===== Existing Code Below =====

const upload = document.getElementById('upload');
const gallery = document.getElementById('gallery');
const overlay = document.getElementById('assignOverlay');

let tempImages = JSON.parse(localStorage.getItem('tempImages')) || []; // persistent uploaded images
let displays = JSON.parse(localStorage.getItem('displays')) || {
  "ABACA 1": [],
  "ABACA 2": [],
  "ABACA 3": [],
  "JUSI": [],
  "ABEL": []
};

let selectedImage = null; // image waiting to assign

// Load gallery: show all uploaded images and display assignments
function loadGallery() {
  gallery.innerHTML = '';

  tempImages.forEach(src => {
    const img = document.createElement('img');
    img.src = src;

    // Find which display it is assigned to
    let assignedDisplay = null;
    for (let d in displays) {
      if (displays[d][0] === src) assignedDisplay = d;
    }

    img.title = assignedDisplay ? `Assigned: ${assignedDisplay}` : "Click to assign display";

    // Click to assign
    img.addEventListener('click', () => {
      selectedImage = src;
      openOverlay();
    });

    // Right-click to delete image
    img.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      deleteImage(src);
    });

    gallery.appendChild(img);
  });
}

// Upload images
upload.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = function(event) {
      const src = event.target.result;
      if (!tempImages.includes(src)) {
        tempImages.push(src); // add to persistent pool
        localStorage.setItem('tempImages', JSON.stringify(tempImages)); // save
      }
      loadGallery();
    };
    reader.readAsDataURL(file);
  });

  upload.value = '';
});

// Overlay functions
function openOverlay() {
  overlay.classList.remove('hidden');
}

function closeOverlay() {
  overlay.classList.add('hidden');
  selectedImage = null;
}

// Assign image to a display (overwrite)
function assignDisplay(displayName) {
  if (!selectedImage) return;

  // Replace display image
  displays[displayName] = [selectedImage];

  // Save displays
  localStorage.setItem('displays', JSON.stringify(displays));
  loadGallery();
  closeOverlay();
}

// Delete image from all displays & temp pool
function deleteImage(src) {
  if (confirm("Delete this image?")) {
    tempImages = tempImages.filter(s => s !== src);
    for (let d in displays) {
      if (displays[d][0] === src) displays[d] = [];
    }
    localStorage.setItem('tempImages', JSON.stringify(tempImages));
    localStorage.setItem('displays', JSON.stringify(displays));
    loadGallery();
  }
}

// Clear all with password protection
function clearAll() {
  const adminPassword = "ITBGC2026"; // <-- same as dashboard password
  const enteredPassword = prompt("Enter admin password to clear all images:");

  if (enteredPassword === null) return; // user canceled

  if (enteredPassword !== adminPassword) {
    alert("Incorrect password! You are not authorized to clear all images.");
    return;
  }

  if (confirm("Are you sure you want to clear all images from all displays?")) {
    tempImages = [];
    displays = {
      "ABACA 1": [],
      "ABACA 2": [],
      "ABACA 3": [],
      "JUSI": [],
      "ABEL": []
    };
    localStorage.setItem('tempImages', JSON.stringify(tempImages));
    localStorage.setItem('displays', JSON.stringify(displays));
    loadGallery();
    alert("All images cleared successfully.");
  }
}

// Open display page
function openDisplay(name) {
  const fileName = name.replace(/\s+/g, "").toLowerCase() + ".html";
  window.open(fileName, "_blank");
}

// Initial load
loadGallery();