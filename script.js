const photos = ["img.jpg", "img2.jpg"];
let current = 0;
const img = document.getElementById("profile");

function show(i) {
  current = (i + photos.length) % photos.length;
  img.src = photos[current];
}
document.getElementById("nextBtn").addEventListener("click", () => show(current + 1));
document.getElementById("prevBtn").addEventListener("click", () => show(current - 1));

img.addEventListener("click", () => show(current + 1));