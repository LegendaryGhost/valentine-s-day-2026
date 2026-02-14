// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Photo Gallery Modal
const gallery = document.querySelector('.photo-grid');
const modal = document.getElementById('photoModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.querySelector('.close-modal');
const prevBtn = document.querySelector('.prev-photo');
const nextBtn = document.querySelector('.next-photo');

let currentPhotoIndex = 0;
let photos = [];

if (gallery) {
    photos = Array.from(gallery.querySelectorAll('.photo-item'));
    
    photos.forEach((photo, index) => {
        photo.addEventListener('click', () => {
            openModal(index);
        });
    });
}

function openModal(index) {
    currentPhotoIndex = index;
    const photo = photos[index];
    const img = photo.querySelector('img');
    const caption = photo.querySelector('.photo-caption');
    
    modal.style.display = 'flex';
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalCaption.textContent = caption ? caption.textContent : '';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closePhotoModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showPrevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    openModal(currentPhotoIndex);
}

function showNextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    openModal(currentPhotoIndex);
}

if (closeModal) {
    closeModal.addEventListener('click', closePhotoModal);
}

if (prevBtn) {
    prevBtn.addEventListener('click', showPrevPhoto);
}

if (nextBtn) {
    nextBtn.addEventListener('click', showNextPhoto);
}

// Close modal on outside click
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePhotoModal();
        }
    });
}

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (modal && modal.style.display === 'flex') {
        if (e.key === 'Escape') {
            closePhotoModal();
        } else if (e.key === 'ArrowLeft') {
            showPrevPhoto();
        } else if (e.key === 'ArrowRight') {
            showNextPhoto();
        }
    }
});

// Timeline Animation on Scroll
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
    timelineObserver.observe(item);
});

// Message Reveal Animation
const messageCards = document.querySelectorAll('.message-card');
messageCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
});

const messageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

messageCards.forEach(card => {
    messageObserver.observe(card);
});

// Floating Hearts Animation
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 3000);

// Initial hearts
for (let i = 0; i < 5; i++) {
    setTimeout(createFloatingHeart, i * 600);
}

// Add sparkle effect on cursor movement
let sparkleTimeout;
document.addEventListener('mousemove', (e) => {
    clearTimeout(sparkleTimeout);
    sparkleTimeout = setTimeout(() => {
        createSparkle(e.pageX, e.pageY);
    }, 100);
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.innerHTML = '✨';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Music player (optional - if you add background music)
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');

if (musicToggle && backgroundMusic) {
    musicToggle.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            musicToggle.innerHTML = '🔊';
        } else {
            backgroundMusic.pause();
            musicToggle.innerHTML = '🔇';
        }
    });
}
