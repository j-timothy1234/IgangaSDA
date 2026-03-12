// Gallery Data - Update image paths as needed
const galleryData = {
    schoolCompound: [
        {
            id: 1,
            title: 'School Entrance',
            description: 'Beautiful entrance of Iganga SDA Primary School',
            image: './images/school-compund/school-entrance.jpg'
        },

        {
            id: 2,
            title: 'Main Building',
            description: 'State-of-the-art main administration building',
            image: './images/school-compund/main-building.jpg'
        },

        {
            id: 3,
            title: 'Playground',
            description: 'Spacious playground for student recreation',
            image: '../assets/facilities/sports-pitch.jpg'
        },

        {
            id: 4,
            title: 'Classrooms',
            description: 'Modern and well-equipped classroom facilities',
            image: '../assets/facilities/classrooms.jpg'
        },

        {
            id: 5,
            title: 'Library',
            description: 'Fully-stocked library with diverse collection',
            image: '../assets/facilities/library.jpg'
        },

        {
            id: 6,
            title: 'Sports Facilities',
            description: 'Complete sports complex for athletic training',
            image: './images/school-compund/sports-facilities.jpg'
        }
    ],

    events: [

        {
            id: 1,
            title: 'School Opening Ceremony',
            description: 'Annual opening ceremony celebrating new school year',
            image: './images/events/opening-ceremony.jpg'
        },

        {
            id: 2,
            title: 'Sports Day',
            description: 'Exciting inter-house sports competition',
            image: './images/events/sports-day.jpg'
        },

        {
            id: 3,
            title: 'Graduation Ceremony',
            description: 'Celebrating graduating class achievements',
            image: './images/events/graduation.jpg'
        },

        {
            id: 4,
            title: 'Music and Dance',
            description: 'Vibrant cultural performances and entertainment',
            image: './images/events/music-dance.jpg'
        },

        {
            id: 5,
            title: 'Awards Ceremony',
            description: 'Recognition of outstanding student achievements',
            image: './images/events/awards.jpg'
        },

        {
            id: 6,
            title: 'Visitation Day',
            description: 'School parent engagement and children',
            image: './images/events/visitation-day.jpg'
        }
    ],
    
    classes: [
        {
            id: 1,
            title: 'P.1 Learning',
            description: 'Early years foundational learning activities',
            image: './images/classes/class-1.jpg'
        },
        {
            id: 2,
            title: 'P.3 Project Work',
            description: 'Students engaged in collaborative project work',
            image: './images/classes/class-3.jpg'
        },
        {
            id: 3,
            title: 'P.5 Library',
            description: 'Intensive Research and Learning',
            image: './images/classes/class-5-learning.jpg'
        },
        {
            id: 4,
            title: 'P.6 Computer Lab',
            description: 'Digital literacy and computer skills training',
            image: './images/classes/class-6-computer.jpg'
        },
        {
            id: 5,
            title: 'P.2 Art & Craft',
            description: 'Creative artistic expression and skill development',
            image: './images/classes/class-2-art.jpg'
        },
        {
            id: 6,
            title: 'P.4 PE Class',
            description: 'Physical education and fitness training',
            image: './images/classes/class-4-pe.jpg'
        }
    ]
};

// Function to create gallery card HTML
function createGalleryCard(item, category) {
    return `
        <div class="gallery-card-wrapper" data-category="${category}">
            <div class="gallery-card" onclick="openLightbox('${item.image}', '${item.description}')">
                <div class="gallery-card-image">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="gallery-card-overlay">
                        <div class="gallery-card-overlay-icon">
                            <i class="fas fa-search-plus"></i>
                            <div class="gallery-card-overlay-text">Click to View</div>
                        </div>
                    </div>
                </div>
                <div class="gallery-card-description">
                    <h5 class="gallery-card-title">${item.title}</h5>
                    <p class="gallery-card-text">${item.description}</p>
                </div>
            </div>
        </div>
    `;
}

// Function to populate gallery sections
function populateGallery() {
    // Populate School Compound
    const schoolCompoundGrid = document.getElementById('schoolCompoundGrid');
    if (schoolCompoundGrid) {
        schoolCompoundGrid.innerHTML = galleryData.schoolCompound
            .map(item => createGalleryCard(item, 'school-compound'))
            .join('');
    }

    // Populate Events
    const eventsGrid = document.getElementById('eventsGrid');
    if (eventsGrid) {
        eventsGrid.innerHTML = galleryData.events
            .map(item => createGalleryCard(item, 'events'))
            .join('');
    }

    // Populate Classes
    const classesGrid = document.getElementById('classesGrid');
    if (classesGrid) {
        classesGrid.innerHTML = galleryData.classes
            .map(item => createGalleryCard(item, 'classes'))
            .join('');
    }
}

// Function to open lightbox
function openLightbox(imageSrc, description) {
    const lightboxImage = document.getElementById('lightboxImage');
    const imageDescription = document.getElementById('imageDescription');
    
    if (lightboxImage && imageDescription) {
        lightboxImage.src = imageSrc;
        imageDescription.textContent = description;
        
        // Show the modal
        const lightboxModal = new bootstrap.Modal(document.getElementById('imageLightbox'));
        lightboxModal.show();
    }
}

// Function to navigate to gallery page from other pages
function openGalleryPage(category = null) {
    if (category) {
        // Store the category in sessionStorage to scroll to section
        sessionStorage.setItem('scrollToGalleryCategory', category);
        window.location.href = '../gallery-page/gallery.html';
    } else {
        window.location.href = '../gallery-page/gallery.html';
    }
}

// Initialize gallery on page load
document.addEventListener('DOMContentLoaded', function() {
    populateGallery();

    // Check if we need to scroll to a specific category
    const scrollCategory = sessionStorage.getItem('scrollToGalleryCategory');
    if (scrollCategory) {
        // Remove the stored value
        sessionStorage.removeItem('scrollToGalleryCategory');
        
        // Scroll to the section with a small delay
        setTimeout(() => {
            const sectionMap = {
                'school-compound': 'schoolCompoundGrid',
                'events': 'eventsGrid',
                'classes': 'classesGrid'
            };
            
            const targetId = sectionMap[scrollCategory];
            if (targetId) {
                const element = document.getElementById(targetId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        }, 300);
    }
});

// Handle image loading errors with fallback
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="220"%3E%3Crect fill="%23e0e7ff" width="300" height="220"/%3E%3Ctext x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%236b7280" font-size="16"%3EImage not found%3C/text%3E%3C/svg%3E';
    }
}, true);
