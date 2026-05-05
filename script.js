// Smooth scrolling is handled via CSS (scroll-behavior: smooth)

// Simple reveal animation on scroll
const fadeElements = document.querySelectorAll('.fade-in');

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

fadeElements.forEach(el => {
    revealObserver.observe(el);
});

// Trigger visibility for elements immediately in view on load
window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    if(heroContent) heroContent.classList.add('visible');
});
