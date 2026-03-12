// Staff Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Teacher Filtering
    const filterButtons = document.querySelectorAll('.staff-filters .btn');
    const teacherItems = document.querySelectorAll('.teacher-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Show/hide teacher items based on filter
            teacherItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || filter === category) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Head Teacher Actions
    const scheduleMeetingBtn = document.getElementById('scheduleMeeting');
    const sendMessageBtn = document.getElementById('sendMessage');
    
    if (scheduleMeetingBtn) {
        scheduleMeetingBtn.addEventListener('click', function() {
            const meetingForm = `
                <div class="meeting-form">
                    <h5 class="mb-3">Schedule Meeting with Head Teacher</h5>
                    <p class="text-muted small mb-4">Fill in the details below to request a meeting. You will receive a confirmation via email or phone.</p>
                    
                    <div class="mb-3">
                        <label class="form-label">Parent/Guardian Name</label>
                        <input type="text" class="form-control" placeholder="Enter your full name">
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Student Name & Class</label>
                        <input type="text" class="form-control" placeholder="e.g., Nakato Sarah - P.5">
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Phone Number</label>
                        <input type="tel" class="form-control" placeholder="+256 XXX XXX XXX">
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Preferred Meeting Date</label>
                        <input type="date" class="form-control">
                    </div>
                    
                    <div class="mb-4">
                        <label class="form-label">Purpose of Meeting</label>
                        <textarea class="form-control" rows="3" placeholder="Briefly describe what you would like to discuss"></textarea>
                    </div>
                </div>
            `;
            
            showModal(
                'Schedule Meeting',
                meetingForm,
                'Submit Request',
                function() {
                    alert('Meeting request submitted successfully! The Head Teacher\'s office will contact you within 48 hours to confirm the appointment.');
                }
            );
        });
    }
    
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', function() {
            const messageForm = `
                <div class="message-form">
                    <h5 class="mb-3">Send Message to Head Teacher</h5>
                    <p class="text-muted small mb-4">Your message will be delivered to the Head Teacher's office. Expect a response within 2-3 working days.</p>
                    
                    <div class="mb-3">
                        <label class="form-label">Your Name</label>
                        <input type="text" class="form-control" placeholder="Enter your full name">
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-control" placeholder="you@example.com">
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Phone Number (Optional)</label>
                        <input type="tel" class="form-control" placeholder="+256 XXX XXX XXX">
                    </div>
                    
                    <div class="mb-4">
                        <label class="form-label">Your Message</label>
                        <textarea class="form-control" rows="5" placeholder="Type your message here..."></textarea>
                    </div>
                </div>
            `;
            
            showModal(
                'Send Message',
                messageForm,
                'Send Message',
                function() {
                    alert('Message sent successfully! The Head Teacher will respond to your inquiry as soon as possible.');
                }
            );
        });
    }
    
    // Admin Contact Info
    const adminContactButtons = document.querySelectorAll('.view-contact');
    adminContactButtons.forEach(button => {
        button.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const role = this.getAttribute('data-role');
            
            const contactInfo = {
                'Mrs. Sarah N. Nakato': {
                    email: 'deputy@igangasda.ac.ug',
                    phone: '+256 772 345 678',
                    office: 'Deputy Head Teacher\'s Office',
                    hours: '8:00 AM - 4:30 PM (Mon-Fri)'
                },
                'Mr. David K. Ochieng': {
                    email: 'bursar@igangasda.ac.ug',
                    phone: '+256 772 234 567',
                    office: 'Bursar\'s Office',
                    hours: '8:30 AM - 5:00 PM (Mon-Fri)'
                },
                'Ms. Grace A. Mukasa': {
                    email: 'dos@igangasda.ac.ug',
                    phone: '+256 772 456 789',
                    office: 'Director of Studies Office',
                    hours: '8:00 AM - 4:00 PM (Mon-Fri)'
                }
            };
            
            const info = contactInfo[name] || {
                email: 'info@igangasda.ac.ug',
                phone: '+256 772 123 456',
                office: 'Main Administration Office',
                hours: '7:30 AM - 5:00 PM (Mon-Fri)'
            };
            
            const contactHTML = `
                <div class="contact-details-modal">
                    <div class="text-center mb-4">
                        <div class="contact-avatar mb-3">
                            <i class="fas fa-user-circle fa-3x text-primary"></i>
                        </div>
                        <h5 class="mb-1">${name}</h5>
                        <p class="text-primary mb-3">${role}</p>
                    </div>
                    
                    <div class="contact-info-list">
                        <div class="contact-item d-flex mb-3">
                            <div class="contact-icon me-3">
                                <i class="fas fa-envelope fa-lg text-primary"></i>
                            </div>
                            <div>
                                <small class="text-muted d-block">Email</small>
                                <span class="d-block">${info.email}</span>
                            </div>
                        </div>
                        
                        <div class="contact-item d-flex mb-3">
                            <div class="contact-icon me-3">
                                <i class="fas fa-phone fa-lg text-primary"></i>
                            </div>
                            <div>
                                <small class="text-muted d-block">Phone</small>
                                <span class="d-block">${info.phone}</span>
                            </div>
                        </div>
                        
                        <div class="contact-item d-flex mb-3">
                            <div class="contact-icon me-3">
                                <i class="fas fa-map-marker-alt fa-lg text-primary"></i>
                            </div>
                            <div>
                                <small class="text-muted d-block">Office</small>
                                <span class="d-block">${info.office}</span>
                            </div>
                        </div>
                        
                        <div class="contact-item d-flex">
                            <div class="contact-icon me-3">
                                <i class="fas fa-clock fa-lg text-primary"></i>
                            </div>
                            <div>
                                <small class="text-muted d-block">Office Hours</small>
                                <span class="d-block">${info.hours}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="contact-note mt-4 pt-3 border-top">
                        <p class="small text-muted mb-0">
                            <i class="fas fa-info-circle me-1"></i>
                            For urgent matters, please contact the main office at +256 772 123 456
                        </p>
                    </div>
                </div>
            `;
            
            showModal(
                'Contact Information',
                contactHTML,
                'Close',
                null,
                'btn-secondary'
            );
        });
    });
    
    // Teacher Contact Info
    const teacherContactButtons = document.querySelectorAll('.view-teacher-contact');
    teacherContactButtons.forEach(button => {
        button.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const role = this.getAttribute('data-role');
            const subjects = this.getAttribute('data-subjects');
            const qualification = this.getAttribute('data-qualification');
            const experience = this.getAttribute('data-experience');
            
            // Generate email based on name
            const emailName = name.toLowerCase()
                .replace(/[^a-z\s]/g, '')
                .replace(/\s+/g, '.')
                .replace(/\.+/g, '.');
            const email = `${emailName}@igangasda.ac.ug`;
            
            const teacherHTML = `
                <div class="teacher-details-modal">
                    <div class="text-center mb-4">
                        <div class="teacher-avatar mb-3">
                            <i class="fas fa-chalkboard-teacher fa-3x text-primary"></i>
                        </div>
                        <h5 class="mb-1">${name}</h5>
                        <p class="text-primary mb-3">${role}</p>
                    </div>
                    
                    <div class="teacher-info-details mb-4">
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <small class="text-muted d-block">Subject Specialization</small>
                                <span class="d-block fw-bold">${subjects}</span>
                            </div>
                            <div class="col-md-6 mb-3">
                                <small class="text-muted d-block">Qualification</small>
                                <span class="d-block fw-bold">${qualification}</span>
                            </div>
                            <div class="col-md-6">
                                <small class="text-muted d-block">Experience</small>
                                <span class="d-block fw-bold">${experience}</span>
                            </div>
                            <div class="col-md-6">
                                <small class="text-muted d-block">Contact Hours</small>
                                <span class="d-block fw-bold">3:00 PM - 4:00 PM</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="teacher-contact-info">
                        <h6 class="h6 mb-3">Contact Information</h6>
                        <div class="contact-item d-flex mb-3">
                            <div class="contact-icon me-3">
                                <i class="fas fa-envelope fa-lg text-primary"></i>
                            </div>
                            <div>
                                <small class="text-muted d-block">Email</small>
                                <span class="d-block">${email}</span>
                            </div>
                        </div>
                        
                        <div class="contact-item d-flex">
                            <div class="contact-icon me-3">
                                <i class="fas fa-comments fa-lg text-primary"></i>
                            </div>
                            <div>
                                <small class="text-muted d-block">Best Way to Contact</small>
                                <span class="d-block">Through class teacher meetings or school office</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="teacher-note mt-4 pt-3 border-top">
                        <p class="small text-muted mb-0">
                            <i class="fas fa-info-circle me-1"></i>
                            Parents are encouraged to attend scheduled parent-teacher meetings for detailed discussions about student progress.
                        </p>
                    </div>
                </div>
            `;
            
            showModal(
                'Teacher Details',
                teacherHTML,
                'Close',
                null,
                'btn-secondary'
            );
        });
    });
    
    // Support Card Hover Effects
    const supportCards = document.querySelectorAll('.support-card');
    supportCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.support-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'transform 0.5s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.support-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Admin Card Hover Effects
    const adminCards = document.querySelectorAll('.admin-card');
    adminCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const avatar = this.querySelector('.avatar-circle-sm');
            if (avatar) {
                avatar.style.transform = 'scale(1.1)';
                avatar.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const avatar = this.querySelector('.avatar-circle-sm');
            if (avatar) {
                avatar.style.transform = 'scale(1)';
            }
        });
    });
    
    // Teacher Card Hover Effects
    teacherItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const placeholder = this.querySelector('.image-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1.1)';
                placeholder.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const placeholder = this.querySelector('.image-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1)';
            }
        });
    });
    
    // Staff Statistics Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = target.textContent.replace('+', '').replace('%', '');
                
                if (!target.classList.contains('animated')) {
                    target.classList.add('animated');
                    animateCounter(target, 0, parseInt(value), 2000, target.textContent.includes('%') ? '%' : '+');
                }
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });
    
    // Counter Animation Function
    function animateCounter(element, start, end, duration, suffix) {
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
    
    // Modal Utility Function
    function showModal(title, content, buttonText, buttonAction, buttonClass = 'btn-primary') {
        const modalHTML = `
            <div class="modal fade" id="dynamicModal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header" style="background: linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%); color: white;">
                            <h5 class="modal-title">${title}</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            ${content}
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            ${buttonAction ? `
                                <button type="button" class="btn ${buttonClass}" id="modalActionBtn">${buttonText}</button>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if any
        const existingModal = document.getElementById('dynamicModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add new modal to DOM
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('dynamicModal'));
        modal.show();
        
        // Add action button functionality
        if (buttonAction) {
            setTimeout(() => {
                const actionBtn = document.getElementById('modalActionBtn');
                if (actionBtn) {
                    actionBtn.addEventListener('click', function() {
                        buttonAction();
                        modal.hide();
                    });
                }
            }, 100);
        }
        
        // Clean up modal after hiding
        document.getElementById('dynamicModal').addEventListener('hidden.bs.modal', function() {
            this.remove();
        });
    }
    
    // Print Staff Directory
    const printBtn = document.createElement('button');
    printBtn.className = 'btn btn-secondary btn-sm position-fixed d-print-none';
    printBtn.style.cssText = 'bottom: 20px; left: 20px; z-index: 1000;';
    printBtn.innerHTML = '<i class="fas fa-print me-1"></i>Print Staff Directory';
    document.body.appendChild(printBtn);
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
});