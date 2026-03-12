// Homepage Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Hero Section Background Slideshow
    const heroSection = document.getElementById('heroSection');
    const heroImages = [
        './images/img.jpg',
        './images/img1.jpg',
        './images/img2.jpg',
        './images/img3.jpg',
        './images/img4.jpg',
        './images/img5.jpg',
        './images/img6.jpeg',
        './images/img7.jpeg'
    ];
    
    let currentImageIndex = 0;
    
    function changeHeroBackground() {
        if (heroSection && heroImages.length > 0) {
            heroSection.style.backgroundImage = `url('${heroImages[currentImageIndex]}')`;
            currentImageIndex = (currentImageIndex + 1) % heroImages.length;
        }
    }
    
    // Initialize with first image
    changeHeroBackground();
    
    // Change background every 5 seconds (5000 ms)
    setInterval(changeHeroBackground, 5000);
    
    // Add fade-in animation to elements
    const animatedElements = document.querySelectorAll('.info-card, .life-card, .news-card, .fees-card');
    animatedElements.forEach((el, index) => {
        el.style.setProperty('--item-index', index);
        el.classList.add('fade-in-up');
    });
    
    // News card hover effect enhancement
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('.card-img-top');
            if (img) {
                img.style.transform = 'scale(1.05)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const img = this.querySelector('.card-img-top');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
    
    // Quick links animation
    const quickLinks = document.querySelectorAll('.quick-link-card');
    quickLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.quick-link-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.quick-link-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Initialize tooltips if needed
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});


// School Facilities Slider
document.addEventListener('DOMContentLoaded', function() {
    const facilitiesSlider = () => {
        const track = document.getElementById('facilitiesTrack');
        const dotsContainer = document.getElementById('facilitiesDots');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        
        if (!track) return;
        
        const cards = document.querySelectorAll('.facility-card');
        const cardCount = cards.length;
        let currentPosition = 0;
        let cardsPerView = 3;
        
        // Update cards per view based on screen size
        const updateCardsPerView = () => {
            if (window.innerWidth < 768) {
                cardsPerView = 1;
            } else if (window.innerWidth < 1200) {
                cardsPerView = 2;
            } else {
                cardsPerView = 3;
            }
            updateSlider();
        };
        
        // Create slider dots
        const createDots = () => {
            dotsContainer.innerHTML = '';
            const dotCount = Math.ceil(cardCount / cardsPerView);
            
            for (let i = 0; i < dotCount; i++) {
                const dot = document.createElement('button');
                dot.className = 'slider-dot';
                dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
                dot.addEventListener('click', () => {
                    goToSlide(i);
                });
                dotsContainer.appendChild(dot);
            }
            
            updateDots();
        };
        
        // Update active dot
        const updateDots = () => {
            const dots = document.querySelectorAll('.slider-dot');
            const activeDotIndex = Math.floor(currentPosition / cardsPerView);
            
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === activeDotIndex);
            });
        };
        
        // Update slider position
        const updateSlider = () => {
            const cardWidth = cards[0].offsetWidth + 25; // Card width + gap
            const translateX = -currentPosition * cardWidth;
            track.style.transform = `translateX(${translateX}px)`;
            updateDots();
            
            // Show/hide navigation buttons
            prevBtn.style.display = currentPosition === 0 ? 'none' : 'flex';
            nextBtn.style.display = currentPosition >= cardCount - cardsPerView ? 'none' : 'flex';
        };
        
        // Go to specific slide
        const goToSlide = (slideIndex) => {
            const maxSlide = Math.ceil(cardCount / cardsPerView) - 1;
            slideIndex = Math.max(0, Math.min(slideIndex, maxSlide));
            currentPosition = slideIndex * cardsPerView;
            updateSlider();
        };
        
        // Next slide
        const nextSlide = () => {
            if (currentPosition < cardCount - cardsPerView) {
                currentPosition += cardsPerView;
                updateSlider();
            }
        };
        
        // Previous slide
        const prevSlide = () => {
            if (currentPosition > 0) {
                currentPosition -= cardsPerView;
                updateSlider();
            }
        };
        
        // Initialize
        const initSlider = () => {
            updateCardsPerView();
            createDots();
            updateSlider();
            
            // Event listeners
            prevBtn.addEventListener('click', prevSlide);
            nextBtn.addEventListener('click', nextSlide);
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') prevSlide();
                if (e.key === 'ArrowRight') nextSlide();
            });
            
            // Touch/swipe support
            let touchStartX = 0;
            let touchEndX = 0;
            
            track.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            });
            
            track.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            });
            
            const handleSwipe = () => {
                const swipeThreshold = 50;
                const diff = touchStartX - touchEndX;
                
                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        nextSlide(); // Swipe left
                    } else {
                        prevSlide(); // Swipe right
                    }
                }
            };
            
            // Auto-slide (optional - uncomment if needed)
            /*
            let autoSlideInterval;
            const startAutoSlide = () => {
                autoSlideInterval = setInterval(() => {
                    if (currentPosition >= cardCount - cardsPerView) {
                        goToSlide(0);
                    } else {
                        nextSlide();
                    }
                }, 5000); // Change slide every 5 seconds
            };
            
            const stopAutoSlide = () => {
                clearInterval(autoSlideInterval);
            };
            
            // Start auto-slide on load
            startAutoSlide();
            
            // Pause auto-slide on hover
            facilitiesSlider.addEventListener('mouseenter', stopAutoSlide);
            facilitiesSlider.addEventListener('mouseleave', startAutoSlide);
            facilitiesSlider.addEventListener('touchstart', stopAutoSlide);
            facilitiesSlider.addEventListener('touchend', startAutoSlide);
            */
        };
        
        // Initialize on load
        initSlider();
        
        // Update on resize
        window.addEventListener('resize', () => {
            updateCardsPerView();
            updateSlider();
        });
    };
    
    // Initialize facilities slider
    facilitiesSlider();
    
    // Facilities stats animation
    const statNumbers = document.querySelectorAll('.facilities-stats .stat-number');
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = target.textContent.replace('+', '').replace('%', '');
                
                if (!target.classList.contains('animated')) {
                    target.classList.add('animated');
                    animateStatCounter(target, 0, parseInt(value), 2000, target.textContent.includes('%') ? '%' : '+');
                }
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });
    
    // Counter animation function
    function animateStatCounter(element, start, end, duration, suffix) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            
            if (suffix === '%') {
                element.textContent = value + suffix;
            } else if (suffix === '+') {
                element.textContent = value + suffix;
            } else {
                element.textContent = value;
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Facility card hover effects
    const facilityCards = document.querySelectorAll('.facility-card .card');
    facilityCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const title = this.querySelector('.card-title');
            if (title) {
                title.style.color = '#3B82F6';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const title = this.querySelector('.card-title');
            if (title) {
                title.style.color = '#1E3A8A';
            }
        });
    });
});