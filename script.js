function animateCounter(counter){
    let target = +counter.getAttribute('data-target');
    let count = 0;
    let step = target / 200;

    let updateCounter = setInterval(() =>{
        count += step;
        if (count >= target){
            counter.textContent = target.toLocaleString();
            clearInterval(updateCounter);
        } else {
            counter.textContent = Math.floor(count);
        }
    }, 10);
}
// Scroll Detection
let counters = document.querySelectorAll('.counter');
let started = false;

window.addEventListener('scroll', () => {
    let section = document.querySelector('.stats');
    let position = section.getBoundingClientRect().top;

    if (!started && position < window.innerHeight){
        counters.forEach(counter => animateCounter(counter));
        started = true;
    }
});

const leftArrow = document.querySelector(".left-arrow"); const rightArrow = document.querySelector(".right-arrow"); const galleryWrapper = document.querySelector(".gallery-wrapper"); const scrollAmount = 300; leftArrow.addEventListener("click", () => { galleryWrapper.scrollBy({ left: -scrollAmount, behavior: "smooth", }); }); rightArrow.addEventListener("click", () => { galleryWrapper.scrollBy({ left: scrollAmount, behavior: "smooth", }); });

const brandsLeftArrow = document.querySelector(".brands-left-arrow");
const brandsRightArrow = document.querySelector(".brands-right-arrow");
const brandsGalleryWrapper = document.querySelector(".brands-gallery-wrapper");

const brandsScrollAmount = 300;

brandsLeftArrow.addEventListener("click", () => {
  brandsGalleryWrapper.scrollBy({ left: -brandsScrollAmount, behavior: "smooth" });
});

brandsRightArrow.addEventListener("click", () => {
  brandsGalleryWrapper.scrollBy({ left: brandsScrollAmount, behavior: "smooth" });
});




var map = L.map('map').setView([30.3753, 69.3451], 5); // Pakistan center

// Base layer add
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

// Example store points
var stores = [
  [31.5497, 74.3436], // Lahore
  [24.8607, 67.0011], // Karachi
  [33.6844, 73.0479]  // Islamabad
];

// Har store par circle marker
stores.forEach(function(point) {
  var circle = L.circleMarker(point, {
    radius: 10,
    color: "orange",
    fillColor: "orange",
    fillOpacity: 0.5
  }).addTo(map);

  // Animation effect
  setInterval(() => {
    let current = circle.getRadius();
    circle.setRadius(current === 10 ? 20 : 10); // zoom in-out
  }, 1000);
});


