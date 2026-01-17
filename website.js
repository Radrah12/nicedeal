// Simple search functionality
document.getElementById('search').addEventListener('input', function() {
    const query = this.value.toLowerCase();
    // In a real site, filter products here. For now, just log.
    console.log('Searching for:', query);
});

// Basic slider for deals
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

document.getElementById('next').addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
});

document.getElementById('prev').addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
});

function updateSlider() {
    const offset = -currentSlide * 400;
    document.getElementById('deal-slider').style.transform = `translateX(${offset}px)`;
}