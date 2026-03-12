// Activities Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Club Details Modal
    const clubButtons = document.querySelectorAll('.view-club-details');
    clubButtons.forEach(button => {
        button.addEventListener('click', function() {
            const clubType = this.getAttribute('data-club');
            showClubDetails(clubType);
        });
    });
    
    function showClubDetails(clubType) {
        const clubData = {
            debate: {
                title: 'Debate Club',
                description: 'The Debate Club develops critical thinking, public speaking, and argumentation skills through structured debates on current affairs, moral issues, and academic topics.',
                details: {
                    'Meeting Days': 'Every Wednesday',
                    'Meeting Time': '3:00 PM - 4:30 PM',
                    'Venue': 'School Library',
                    'Moderator': 'Mr. James Okello',
                    'Requirements': 'P.4 - P.7 students, good English skills',
                    'Activities': 'Weekly debates, research sessions, competitions'
                },
                achievements: [
                    'District Debate Champions 2023',
                    'Regional 1st Runner-up 2022',
                    '3 students selected for national debate team'
                ]
            },
            scripture: {
                title: 'Scripture Union',
                description: 'Scripture Union provides spiritual growth opportunities through Bible study, prayer sessions, worship, and Christian fellowship activities.',
                details: {
                    'Meeting Days': 'Every Friday',
                    'Meeting Time': '2:00 PM - 3:30 PM',
                    'Venue': 'School Chapel',
                    'Moderator': 'Mrs. Sarah Nakato',
                    'Requirements': 'Open to all students',
                    'Activities': 'Bible study, prayer meetings, outreach programs'
                },
                achievements: [
                    'Annual spiritual retreat attended by 100+ students',
                    'Community outreach programs in local villages',
                    'Christmas charity drive supporting orphanages'
                ]
            },
            straight: {
                title: 'Straight Talk Club',
                description: 'The Straight Talk Club provides life skills education, adolescent guidance, and health awareness programs for personal development.',
                details: {
                    'Meeting Days': 'Every Monday',
                    'Meeting Time': '4:00 PM - 5:00 PM',
                    'Venue': 'Life Skills Room',
                    'Moderator': 'Ms. Grace Mukasa',
                    'Requirements': 'P.5 - P.7 students',
                    'Activities': 'Health education, career guidance, peer counseling'
                },
                achievements: [
                    'Peer counseling program recognized by district',
                    'Health awareness campaign reached 500+ students',
                    'Career guidance sessions with local professionals'
                ]
            },
            prefects: {
                title: 'Prefects Body',
                description: 'The Prefects Body develops student leadership skills through responsibility training and participation in school governance.',
                details: {
                    'Meeting Days': 'Daily during morning assembly',
                    'Meeting Time': '7:30 AM - 8:00 AM',
                    'Venue': 'Head Teacher\'s Office',
                    'Coordinator': 'Head Teacher',
                    'Requirements': 'Elected by students and teachers',
                    'Activities': 'Daily duties, meetings, leadership training'
                },
                achievements: [
                    'Successfully organized school events',
                    'Implemented student suggestion box system',
                    'Mediated student conflicts effectively'
                ]
            }
        };
        
        const club = clubData[clubType];
        if (!club) return;
        
        // Create modal HTML
        const modalHTML = `
            <div class="modal fade" id="clubModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header" style="background: linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%); color: white;">
                            <h5 class="modal-title">${club.title}</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="club-modal-content">
                                <div class="row">
                                    <div class="col-md-8">
                                        <h6 class="text-primary mb-3">Description</h6>
                                        <p class="mb-4">${club.description}</p>
                                        
                                        <h6 class="text-primary mb-3">Details</h6>
                                        <div class="table-responsive">
                                            <table class="table table-sm">
                                                <tbody>
                                                    ${Object.entries(club.details).map(([key, value]) => `
                                                        <tr>
                                                            <th style="width: 40%">${key}</th>
                                                            <td>${value}</td>
                                                        </tr>
                                                    `).join('')}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    <div class="col-md-4">
                                        <div class="card border-primary">
                                            <div class="card-header bg-primary text-white">
                                                <h6 class="mb-0">Achievements</h6>
                                            </div>
                                            <div class="card-body">
                                                <ul class="list-unstyled mb-0">
                                                    ${club.achievements.map(achievement => `
                                                        <li class="mb-2">
                                                            <i class="fas fa-check-circle text-success me-2"></i>
                                                            ${achievement}
                                                        </li>
                                                    `).join('')}
                                                </ul>
                                            </div>
                                        </div>
                                        
                                        <div class="mt-3 text-center">
                                            <button class="btn btn-outline-primary btn-sm" id="joinClubBtn">
                                                <i class="fas fa-user-plus me-1"></i>Express Interest to Join
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to DOM if not already there
        if (!document.getElementById('clubModal')) {
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        } else {
            // Update existing modal
            document.getElementById('clubModal').outerHTML = modalHTML;
        }
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('clubModal'));
        modal.show();
        
        // Add functionality to join button
        setTimeout(() => {
            const joinBtn = document.getElementById('joinClubBtn');
            if (joinBtn) {
                joinBtn.addEventListener('click', function() {
                    alert(`Thank you for your interest in joining the ${club.title}!\n\nPlease speak to your class teacher or visit the activities office for more information about membership requirements and application process.`);
                });
            }
        }, 100);
    }
    
    // MDD Gallery View
    const viewMDDGalleryBtn = document.getElementById('viewMDDGallery');
    if (viewMDDGalleryBtn) {
        viewMDDGalleryBtn.addEventListener('click', function() {
            // In a real implementation, this would open a lightbox gallery
            // For now, show an alert with gallery info
            alert('MDD Photo Gallery\n\nThis feature will open a full-screen gallery showing all Music, Dance & Drama activities with detailed descriptions of each performance and event.');
            
            // Simulate gallery opening
            const galleryContainer = document.createElement('div');
            galleryContainer.className = 'gallery-preview';
            galleryContainer.innerHTML = `
                <div class="gallery-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 9999; display: flex; align-items: center; justify-content: center;">
                    <div style="background: white; padding: 2rem; border-radius: 10px; max-width: 500px; text-align: center;">
                        <h4 class="mb-3">MDD Gallery Preview</h4>
                        <p class="mb-4">Full gallery functionality will be implemented in the next phase with category filtering, image descriptions, and slideshow features.</p>
                        <button class="btn btn-primary" id="closeGalleryPreview">Close Preview</button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(galleryContainer);
            
            document.getElementById('closeGalleryPreview').addEventListener('click', function() {
                galleryContainer.remove();
            });
        });
    }
    
    // Awards Carousel
    const awardsCarousel = document.getElementById('awardsCarousel');
    if (awardsCarousel) {
        const carousel = new bootstrap.Carousel(awardsCarousel, {
            interval: 3000,
            ride: 'carousel'
        });
        
        // Add hover pause
        awardsCarousel.addEventListener('mouseenter', function() {
            carousel.pause();
        });
        
        awardsCarousel.addEventListener('mouseleave', function() {
            carousel.cycle();
        });
    }
    
    // Sport card interactions
    const sportCards = document.querySelectorAll('.sport-card');
    sportCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.sport-header i');
            if (icon) {
                icon.style.transform = 'scale(1.3) rotate(360deg)';
                icon.style.transition = 'transform 0.5s ease';
            }
            
            const badges = this.querySelectorAll('.badge');
            badges.forEach((badge, index) => {
                setTimeout(() => {
                    badge.style.transform = 'translateY(-3px)';
                    badge.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.sport-header i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
            
            const badges = this.querySelectorAll('.badge');
            badges.forEach(badge => {
                badge.style.transform = 'translateY(0)';
                badge.style.boxShadow = 'none';
            });
        });
    });
    
    // Trophy item interactions
    const trophyItems = document.querySelectorAll('.trophy-item');
    trophyItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h5').textContent;
            const description = this.querySelector('small').textContent;
            
            // Add visual feedback
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.boxShadow = '';
            }, 300);
            
            // Show toast notification
            const toast = document.createElement('div');
            toast.className = 'toast-container position-fixed bottom-0 end-0 p-3';
            toast.innerHTML = `
                <div class="toast show" role="alert">
                    <div class="toast-header">
                        <strong class="me-auto">${title}</strong>
                        <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                    </div>
                    <div class="toast-body">
                        ${description}<br>
                        <small class="text-muted">Click trophy items to view details</small>
                    </div>
                </div>
            `;
            
            document.body.appendChild(toast);
            
            // Auto-remove toast after 5 seconds
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 5000);
            
            // Close button functionality
            const closeBtn = toast.querySelector('.btn-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    toast.remove();
                });
            }
        });
        
        item.style.cursor = 'pointer';
    });
    
    // Event item interactions
    const eventItems = document.querySelectorAll('.event-item');
    eventItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h5').textContent;
            const date = this.querySelectorAll('p')[0].textContent;
            const location = this.querySelectorAll('p')[1].textContent;
            
            alert(`Event: ${title}\n\n${date}\n${location}\n\nNote: Parents and guardians are welcome to attend this event. More details will be communicated through class teachers.`);
        });
        
        item.style.cursor = 'pointer';
    });
    
    // Other sports hover effects
    const otherSports = document.querySelectorAll('.other-sport');
    otherSports.forEach(sport => {
        sport.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.3)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        sport.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
    
    // Activity item interactions
    const activityItems = document.querySelectorAll('.activity-item');
    activityItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.activity-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.3) rotate(10deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.activity-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Print functionality for clubs/sports info
    const printBtn = document.createElement('button');
    printBtn.className = 'btn btn-secondary btn-sm position-fixed d-print-none';
    printBtn.style.cssText = 'bottom: 20px; left: 20px; z-index: 1000;';
    printBtn.innerHTML = '<i class="fas fa-print me-1"></i>Print Activities';
    document.body.appendChild(printBtn);
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
});