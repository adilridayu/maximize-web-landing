// Smooth scrolling for CTA button
document.querySelector('.cta-button').addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    } else {
        // If no contact section, scroll to top or show alert
        alert('Contact form coming soon! Please email us at info@webdevpro.com');
    }
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .about').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
