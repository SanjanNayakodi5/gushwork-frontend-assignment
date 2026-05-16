document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle hamburger animation
            const bars = menuToggle.querySelectorAll('.bar');
            if (navLinks.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    // Image Gallery Interactivity
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.thumb');
    const prevBtn = document.querySelector('.img-nav-btn.prev');
    const nextBtn = document.querySelector('.img-nav-btn.next');

    let currentIndex = 0;

    function updateMainImage(index) {
        if (!mainImage || thumbnails.length === 0) return;

        // Ensure index is within bounds
        if (index < 0) index = thumbnails.length - 1;
        if (index >= thumbnails.length) index = 0;
        
        currentIndex = index;

        // Update active class
        thumbnails.forEach(t => t.classList.remove('active'));
        thumbnails[currentIndex].classList.add('active');

        // Update image source with fade
        const newImageSrc = thumbnails[currentIndex].getAttribute('data-image');
        
        mainImage.style.opacity = '0';
        setTimeout(() => {
            mainImage.src = newImageSrc;
            mainImage.style.opacity = '1';
        }, 200);
    }

    if (mainImage && thumbnails.length > 0) {
        // Thumbnail clicks
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                updateMainImage(index);
            });
        });

        // Prev/Next clicks
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                updateMainImage(currentIndex - 1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                updateMainImage(currentIndex + 1);
            });
        }
    }
});
