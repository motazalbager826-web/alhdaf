// Slider مع تحكم يدوي ونقاط
let slideIndex = 0;
const slides = document.querySelectorAll('.slides img');
const slidesContainer = document.querySelector('.slides');
const dots = document.querySelectorAll('.dot');
let slideInterval;

function showSlide(index) {
    if(index >= slides.length) slideIndex = 0;
    if(index < 0) slideIndex = slides.length -1;
    else slideIndex = index;
    slidesContainer.style.transform = `translateX(-${slideIndex * 100}%)`;
    updateDots();
}

function updateDots() {
    dots.forEach((dot, i) => {
        dot.classList.toggle('active-dot', i === slideIndex);
    });
}

document.querySelector('.prev').addEventListener('click', () => {
    showSlide(slideIndex -1);
    resetInterval();
});
document.querySelector('.next').addEventListener('click', () => {
    showSlide(slideIndex +1);
    resetInterval();
});
dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        showSlide(i);
        resetInterval();
    });
});

function startSlider() {
    slideInterval = setInterval(() => {
        showSlide(slideIndex +1);
    }, 3000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startSlider();
}

showSlide(slideIndex);
startSlider();

// Lightbox لجميع الصور (Slider + معرض)
const allImages = document.querySelectorAll('.gallery-item img, .slides img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');

allImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'block';
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', e => {
    if(e.target !== lightboxImg) {
        lightbox.style.display = 'none';
    }
});

// نموذج الاتصال
document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    alert("تم إرسال رسالتك بنجاح! شكراً لتواصلك مع نادي الهدف.");
    this.reset();
});
