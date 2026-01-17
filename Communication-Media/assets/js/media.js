document.addEventListener('DOMContentLoaded', () => {
    console.log("Media JS Loaded Successfully!");

    // 1. Lightbox logic
    const images = document.querySelectorAll('.gallery-grid img');
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    document.body.appendChild(lightbox);

    images.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            const bigImg = document.createElement('img');
            bigImg.src = img.src;
            while (lightbox.firstChild) lightbox.removeChild(lightbox.firstChild);
            lightbox.appendChild(bigImg);
        });
    });

    lightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // 2. Form Validation
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you! Your message has been sent to the University Gateway.");
            contactForm.reset();
        });
    }
});