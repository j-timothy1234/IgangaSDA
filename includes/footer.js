// Footer JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Gallery thumbnail click handler
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');
    galleryThumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // This would open a lightbox/modal in a real implementation
            alert('Gallery feature will be implemented fully in the next phase');
        });
    });
    
    // Social media links
    const socialLinks = document.querySelectorAll('.social-icons a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split('fa-')[1].split(' ')[0];
            alert(`Social media link to ${platform} will be added when available`);
        });
    });
});