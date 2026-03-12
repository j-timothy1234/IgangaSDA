// Contact Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
                newsletter: document.getElementById('newsletter').checked
            };
            
            // Basic validation
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
                showAlert('Please fill in all required fields.', 'danger');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                showAlert('Please enter a valid email address.', 'danger');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Success simulation
                showAlert('Thank you! Your message has been sent successfully. We will respond within 24-48 hours.', 'success');
                
                // Reset form
                contactForm.reset();
                
                // Restore button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Log submission (in real app, this would go to backend)
                console.log('Contact form submitted:', formData);
                
            }, 1500);
        });
    }
    
    // Department Contact Buttons
    const deptButtons = document.querySelectorAll('.dept-contact-btn');
    deptButtons.forEach(button => {
        button.addEventListener('click', function() {
            const dept = this.getAttribute('data-dept');
            openDeptContactForm(dept);
        });
    });
    
    function openDeptContactForm(dept) {
        const deptInfo = {
            admissions: {
                title: 'Contact Admissions Office',
                description: 'For inquiries about enrollment, requirements, school tours, and admission procedures.',
                email: 'admissions@igangasda.ac.ug',
                phone: '+256 752 987 654',
                hours: '8:00 AM - 5:00 PM (Mon-Fri)'
            },
            academics: {
                title: 'Contact Academics Department',
                description: 'For curriculum information, exam schedules, academic programs, and student progress.',
                email: 'academics@igangasda.ac.ug',
                phone: '+256 752 876 543',
                hours: '7:30 AM - 4:30 PM (Mon-Fri)'
            },
            bursar: {
                title: 'Contact Bursar\'s Office',
                description: 'For fees, payment inquiries, receipts, school accounts, and financial matters.',
                email: 'bursar@igangasda.ac.ug',
                phone: '+256 702 456 789',
                hours: '8:30 AM - 5:00 PM (Mon-Fri)'
            }
        };
        
        const info = deptInfo[dept] || {
            title: 'Contact School Office',
            description: 'For general inquiries and information.',
            email: 'info@igangasda.ac.ug',
            phone: '+256 772 123 456',
            hours: '7:30 AM - 5:00 PM (Mon-Fri)'
        };
        
        const formHTML = `
            <div class="dept-contact-form">
                <div class="text-center mb-4">
                    <h5 class="mb-2">${info.title}</h5>
                    <p class="text-muted small mb-3">${info.description}</p>
                </div>
                
                <div class="dept-contact-info mb-4">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <div class="contact-method text-center p-3 rounded bg-light">
                                <i class="fas fa-phone fa-2x text-primary mb-2"></i>
                                <h6 class="mb-1">Call Directly</h6>
                                <p class="mb-1 fw-bold">${info.phone}</p>
                                <small class="text-muted">Office hours: ${info.hours}</small>
                            </div>
                        </div>
                        <div class="col-md-6 mb-3">
                            <div class="contact-method text-center p-3 rounded bg-light">
                                <i class="fas fa-envelope fa-2x text-primary mb-2"></i>
                                <h6 class="mb-1">Email Directly</h6>
                                <p class="mb-0 fw-bold">${info.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="quick-form">
                    <h6 class="h6 mb-3">Or send a quick message:</h6>
                    <div class="mb-3">
                        <label class="form-label">Your Name</label>
                        <input type="text" class="form-control" id="deptName" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Phone Number</label>
                        <input type="tel" class="form-control" id="deptPhone" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Brief Message</label>
                        <textarea class="form-control" id="deptMessage" rows="3" placeholder="Briefly describe your inquiry..." required></textarea>
                    </div>
                </div>
            </div>
        `;
        
        showModal(
            info.title,
            formHTML,
            'Send Message',
            function() {
                const name = document.getElementById('deptName').value;
                const phone = document.getElementById('deptPhone').value;
                const message = document.getElementById('deptMessage').value;
                
                if (!name || !phone || !message) {
                    showAlert('Please fill in all fields.', 'danger');
                    return false;
                }
                
                showAlert(`Thank you, ${name}! Your message has been forwarded to the ${info.title}. They will contact you at ${phone} within 24 hours.`, 'success');
                return true;
            }
        );
    }
    
    // Map Interactions
    const openGoogleMapsBtn = document.getElementById('openGoogleMaps');
    const getDirectionsBtn = document.getElementById('getDirections');
    const mapPlaceholder = document.getElementById('mapPlaceholder');
    
    if (openGoogleMapsBtn) {
        openGoogleMapsBtn.addEventListener('click', function() {
            const latitude = '0.6151';
            const longitude = '33.4850';
            const url = `https://www.google.com/maps?q=${latitude},${longitude}`;
            
            // Open in new tab
            window.open(url, '_blank');
            
            // Show confirmation
            showAlert('Opening Google Maps in a new tab...', 'info', 2000);
        });
    }
    
    if (getDirectionsBtn) {
        getDirectionsBtn.addEventListener('click', function() {
            const address = 'Iganga+SDA+Primary+School+Iganga+Eastern+Uganda';
            const url = `https://www.google.com/maps/dir/?api=1&destination=${address}`;
            
            // Open in new tab
            window.open(url, '_blank');
            
            // Show confirmation
            showAlert('Opening directions in Google Maps...', 'info', 2000);
        });
    }
    
    if (mapPlaceholder) {
        mapPlaceholder.addEventListener('click', function() {
            showModal(
                'School Location',
                `
                <div class="map-modal-content">
                    <div class="text-center mb-4">
                        <i class="fas fa-map-marked-alt fa-3x text-primary mb-3"></i>
                        <h5 class="mb-2">Iganga SDA Primary School Location</h5>
                        <p class="text-muted">Plot 45, Main Street, Iganga Town, Eastern Uganda</p>
                    </div>
                    
                    <div class="location-details">
                        <div class="row mb-3">
                            <div class="col-md-6">
                                <div class="detail-item">
                                    <h6 class="h6 mb-2">Coordinates</h6>
                                    <p class="mb-1">Latitude: 0.6151° N</p>
                                    <p class="mb-0">Longitude: 33.4850° E</p>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="detail-item">
                                    <h6 class="h6 mb-2">Landmarks</h6>
                                    <p class="mb-1">• 2km from Iganga Town center</p>
                                    <p class="mb-0">• Near Iganga Municipal Council</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="alert alert-info">
                            <i class="fas fa-info-circle me-2"></i>
                            <strong>Note:</strong> Google Maps integration will be fully implemented in the next phase with interactive map features.
                        </div>
                    </div>
                </div>
                `,
                'Close',
                null,
                'btn-secondary'
            );
        });
        
    }
    
    // Quick Contact Form
    const quickContactBtn = document.getElementById('quickContact');
    if (quickContactBtn) {
        quickContactBtn.addEventListener('click', function() {
            const quickFormHTML = `
                <div class="quick-contact-form">
                    <div class="text-center mb-4">
                        <h5 class="mb-2">Quick Contact Form</h5>
                        <p class="text-muted small">For quick inquiries that don't require detailed information</p>
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Your Name</label>
                        <input type="text" class="form-control" id="quickName" required>
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Contact Method</label>
                        <div class="row">
                            <div class="col-md-6 mb-2">
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" name="contactMethod" id="methodPhone" value="phone" checked>
                                    <label class="form-check-label" for="methodPhone">
                                        Phone Call
                                    </label>
                                </div>
                            </div>
                            <div class="col-md-6 mb-2">
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" name="contactMethod" id="methodEmail" value="email">
                                    <label class="form-check-label" for="methodEmail">
                                        Email
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label" id="contactLabel">Phone Number</label>
                        <input type="text" class="form-control" id="quickContactInfo" required placeholder="+256 XXX XXX XXX">
                    </div>
                    
                    <div class="mb-3">
                        <label class="form-label">Brief Inquiry</label>
                        <select class="form-select" id="quickInquiry">
                            <option value="admissions">Admissions Information</option>
                            <option value="fees">Fees Inquiry</option>
                            <option value="meeting">Schedule Meeting</option>
                            <option value="visit">School Tour Request</option>
                            <option value="other">Other Quick Question</option>
                        </select>
                    </div>
                </div>
            `;
            
            showModal(
                'Quick Contact',
                quickFormHTML,
                'Submit Request',
                function() {
                    const name = document.getElementById('quickName').value;
                    const method = document.querySelector('input[name="contactMethod"]:checked').value;
                    const contactInfo = document.getElementById('quickContactInfo').value;
                    const inquiry = document.getElementById('quickInquiry').value;
                    
                    if (!name || !contactInfo) {
                        showAlert('Please fill in all fields.', 'danger');
                        return false;
                    }
                    
                    const methodText = method === 'phone' ? 'phone call' : 'email';
                    showAlert(`Thank you, ${name}! We will contact you via ${methodText} at ${contactInfo} regarding your ${inquiry} inquiry within 24 hours.`, 'success');
                    return true;
                }
            );
            
            // Update label based on contact method
            const contactMethodRadios = document.querySelectorAll('input[name="contactMethod"]');
            const contactLabel = document.getElementById('contactLabel');
            const contactInput = document.getElementById('quickContactInfo');
            
            contactMethodRadios.forEach(radio => {
                radio.addEventListener('change', function() {
                    if (this.value === 'phone') {
                        contactLabel.textContent = 'Phone Number';
                        contactInput.placeholder = '+256 XXX XXX XXX';
                        contactInput.type = 'tel';
                    } else {
                        contactLabel.textContent = 'Email Address';
                        contactInput.placeholder = 'you@example.com';
                        contactInput.type = 'email';
                    }
                });
            });
        });
    }
    
    // Newsletter Subscription
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const consentCheckbox = document.getElementById('newsletterConsent');
            const email = emailInput.value;
            
            if (!email) {
                showAlert('Please enter your email address.', 'danger');
                return;
            }
            
            if (!consentCheckbox.checked) {
                showAlert('Please agree to receive email updates.', 'danger');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showAlert('Please enter a valid email address.', 'danger');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // Simulate subscription
            setTimeout(() => {
                showAlert(`Thank you! You have been subscribed to our newsletter. A confirmation email has been sent to ${email}.`, 'success');
                emailInput.value = '';
                consentCheckbox.checked = false;
                
                // Restore button
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
                
                // Log subscription
                console.log('Newsletter subscription:', email);
            }, 1500);
        });
    }
    
    // Transport Item Interactions
    const transportItems = document.querySelectorAll('.transport-item');
    transportItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h6').textContent;
            const description = this.querySelector('p').textContent;
            
            showAlert(`Transport Option: ${title}\n\n${description}\n\nFor specific transport inquiries, please contact the transport office at +256 772 123 456.`, 'info');
        });
        
        item.style.cursor = 'pointer';
    });
    
    // Small Department Interactions
    const smallDepts = document.querySelectorAll('.small-dept');
    smallDepts.forEach(dept => {
        dept.addEventListener('click', function() {
            const title = this.querySelector('h6').textContent;
            const category = this.querySelector('small').textContent;
            
            const deptContacts = {
                'Activities Office': { phone: '+256 752 765 432', email: 'activities@igangasda.ac.ug' },
                'Catering Department': { phone: '+256 752 654 321', email: 'catering@igangasda.ac.ug' },
                'School Clinic': { phone: '+256 752 543 210', email: 'clinic@igangasda.ac.ug' },
                'Transport Office': { phone: '+256 752 432 109', email: 'transport@igangasda.ac.ug' }
            };
            
            const contact = deptContacts[title] || { phone: '+256 772 123 456', email: 'info@igangasda.ac.ug' };
            
            showAlert(
                `${title}\n\nCategory: ${category}\n\nPhone: ${contact.phone}\nEmail: ${contact.email}\n\nOffice Hours: 8:00 AM - 5:00 PM (Monday - Friday)`,
                'info'
            );
        });
        
        dept.style.cursor = 'pointer';
    });
    
    // FAQ Accordion Enhancements
    const faqButtons = document.querySelectorAll('.accordion-button');
    faqButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add slight animation
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Phone Number Click-to-Call
    const phoneNumbers = document.querySelectorAll('a[href^="tel:"]');
    phoneNumbers.forEach(link => {
        link.addEventListener('click', function(e) {
            const number = this.getAttribute('href').replace('tel:', '');
            console.log('Calling:', number);
            // In a real mobile environment, this would initiate a phone call
        });
    });
    
    // Utility Functions
    function showAlert(message, type = 'info', duration = 5000) {
        // Remove existing alerts
        const existingAlerts = document.querySelectorAll('.custom-alert');
        existingAlerts.forEach(alert => alert.remove());
        
        // Create alert
        const alertDiv = document.createElement('div');
        alertDiv.className = `custom-alert alert alert-${type} alert-dismissible fade show position-fixed`;
        alertDiv.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        `;
        
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(alertDiv);
        
        // Auto-remove after duration
        if (duration > 0) {
            setTimeout(() => {
                if (alertDiv.parentNode) {
                    alertDiv.remove();
                }
            }, duration);
        }
        
        // Add close button functionality
        const closeBtn = alertDiv.querySelector('.btn-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                alertDiv.remove();
            });
        }
    }
    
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
                            ${buttonText ? `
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
        if (buttonText && buttonAction) {
            setTimeout(() => {
                const actionBtn = document.getElementById('modalActionBtn');
                if (actionBtn) {
                    actionBtn.addEventListener('click', function() {
                        const shouldClose = buttonAction();
                        if (shouldClose !== false) {
                            modal.hide();
                        }
                    });
                }
            }, 100);
        }
        
        // Clean up modal after hiding
        document.getElementById('dynamicModal').addEventListener('hidden.bs.modal', function() {
            this.remove();
        });
    }
    
    // Print Contact Information
    const printBtn = document.createElement('button');
    printBtn.className = 'btn btn-secondary btn-sm position-fixed d-print-none';
    printBtn.style.cssText = 'bottom: 20px; left: 20px; z-index: 1000;';
    printBtn.innerHTML = '<i class="fas fa-print me-1"></i>Print Contact Info';
    document.body.appendChild(printBtn);
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
});