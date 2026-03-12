// About Us Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel with auto-slide
    const historyCarousel = document.getElementById('historyCarousel');
    if (historyCarousel) {
        const carousel = new bootstrap.Carousel(historyCarousel, {
            interval: 4000, // Auto-slide every 4 seconds
            ride: 'carousel'
        });
    }
    
    // Audio player functionality
    const playButton = document.querySelector('.btn-play');
    const progressBar = document.querySelector('.progress-bar');
    const audioTime = document.querySelector('.audio-time');
    
    if (playButton) {
        let isPlaying = false;
        
        playButton.addEventListener('click', function() {
            if (!isPlaying) {
                // In a real implementation, this would play actual audio
                this.innerHTML = '<i class="fas fa-pause"></i>';
                progressBar.style.width = '50%';
                audioTime.textContent = '1:15 / 2:30';
                isPlaying = true;
                
                // Show message about audio
                setTimeout(() => {
                    alert('Note: This is a demonstration. Actual school anthem audio will be added when available.');
                }, 500);
            } else {
                this.innerHTML = '<i class="fas fa-play"></i>';
                progressBar.style.width = '0%';
                audioTime.textContent = '0:00 / 2:30';
                isPlaying = false;
            }
        });
    }
    
    // Animate value cards on scroll
    const valueCards = document.querySelectorAll('.value-card');
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    valueCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Map placeholder interaction
    const mapPlaceholder = document.querySelector('.map-placeholder');
    if (mapPlaceholder) {
        mapPlaceholder.addEventListener('click', function() {
            alert('Google Maps integration will be implemented here. For now, you can use coordinates: 0.6151° N, 33.4850° E');
        });
        
        // Add hover effect
        mapPlaceholder.style.cursor = 'pointer';
        mapPlaceholder.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        mapPlaceholder.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Achievement counters animation
    const achievementItems = document.querySelectorAll('.achievement-item h3');
    
    const countObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent.replace('+', '');
                
                if (finalValue.includes('%')) {
                    // For percentage
                    animateValue(target, 0, parseInt(finalValue), 2000, '%');
                } else {
                    // For numbers
                    animateValue(target, 0, parseInt(finalValue), 2000, '+');
                }
                
                // Stop observing after animation
                countObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    achievementItems.forEach(item => {
        countObserver.observe(item);
    });
    
    // Counter animation function
    function animateValue(element, start, end, duration, suffix) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            
            if (suffix === '%') {
                element.textContent = value + suffix;
            } else {
                element.textContent = value + suffix;
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});