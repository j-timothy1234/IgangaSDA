// Admissions Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Notify Me Button
    const notifyMeBtn = document.getElementById('notifyMeBtn');
    if (notifyMeBtn) {
        notifyMeBtn.addEventListener('click', function() {
            const email = prompt('Please enter your email address to be notified when online applications become available:');
            if (email) {
                // Simple email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailRegex.test(email)) {
                    alert('Thank you! We will notify you at ' + email + ' when online applications become available.');
                    this.innerHTML = '<i class="fas fa-check me-2"></i>Subscribed!';
                    this.classList.remove('btn-light');
                    this.classList.add('btn-success');
                    this.disabled = true;
                } else {
                    alert('Please enter a valid email address.');
                }
            }
        });
    }
    
    // View Checklist Button
    const viewChecklistBtn = document.querySelector('.view-checklist-btn');
    if (viewChecklistBtn) {
        viewChecklistBtn.addEventListener('click', function() {
            const checklistModal = `
                <div class="modal fade" id="checklistModal" tabindex="-1">
                    <div class="modal-dialog modal-lg">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title">Admission Documents Checklist</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <div class="modal-body">
                                <div class="alert alert-info">
                                    <i class="fas fa-info-circle me-2"></i>
                                    Bring all documents to the school administration office
                                </div>
                                
                                <div class="checklist-container">
                                    <div class="form-check mb-3">
                                        <input class="form-check-input" type="checkbox" id="check1">
                                        <label class="form-check-label" for="check1">
                                            <strong>Completed Application Form</strong> - Downloaded, printed, and filled
                                        </label>
                                    </div>
                                    <div class="form-check mb-3">
                                        <input class="form-check-input" type="checkbox" id="check2">
                                        <label class="form-check-label" for="check2">
                                            <strong>Birth Certificate</strong> - Certified copy
                                        </label>
                                    </div>
                                    <div class="form-check mb-3">
                                        <input class="form-check-input" type="checkbox" id="check3">
                                        <label class="form-check-label" for="check3">
                                            <strong>Previous School Report</strong> - Last term's report card
                                        </label>
                                    </div>
                                    <div class="form-check mb-3">
                                        <input class="form-check-input" type="checkbox" id="check4">
                                        <label class="form-check-label" for="check4">
                                            <strong>Passport Photos</strong> - 4 recent color photos
                                        </label>
                                    </div>
                                    <div class="form-check mb-3">
                                        <input class="form-check-input" type="checkbox" id="check5">
                                        <label class="form-check-label" for="check5">
                                            <strong>Transfer Letter</strong> - If transferring from another school
                                        </label>
                                    </div>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="check6">
                                        <label class="form-check-label" for="check6">
                                            <strong>Medical Form</strong> - Completed by a doctor (optional but recommended)
                                        </label>
                                    </div>
                                </div>
                                
                                <div class="mt-4">
                                    <button class="btn btn-sm btn-outline-primary" id="printChecklist">
                                        <i class="fas fa-print me-1"></i>Print Checklist
                                    </button>
                                    <button class="btn btn-sm btn-outline-success ms-2" id="clearChecklist">
                                        <i class="fas fa-redo me-1"></i>Clear All
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Add modal to DOM if not already there
            if (!document.getElementById('checklistModal')) {
                document.body.insertAdjacentHTML('beforeend', checklistModal);
            }
            
            const modal = new bootstrap.Modal(document.getElementById('checklistModal'));
            modal.show();
            
            // Add functionality to modal buttons
            setTimeout(() => {
                const printBtn = document.getElementById('printChecklist');
                const clearBtn = document.getElementById('clearChecklist');
                
                if (printBtn) {
                    printBtn.addEventListener('click', function() {
                        window.print();
                    });
                }
                
                if (clearBtn) {
                    clearBtn.addEventListener('click', function() {
                        const checkboxes = document.querySelectorAll('.form-check-input');
                        checkboxes.forEach(checkbox => {
                            checkbox.checked = false;
                        });
                    });
                }
                
                // Make checklist items clickable
                const checklistLabels = document.querySelectorAll('.form-check-label');
                checklistLabels.forEach(label => {
                    label.style.cursor = 'pointer';
                });
            }, 100);
        });
    }
    
    // Assessment Info Button
    const assessmentInfoBtn = document.querySelector('.assessment-info-btn');
    if (assessmentInfoBtn) {
        assessmentInfoBtn.addEventListener('click', function() {
            const assessmentInfo = `
            
                <div class="alert alert-light border">
                    <h6 class="alert-heading mb-2">Assessment Details</h6>
                    <p class="mb-2"><strong>For Primary 1:</strong> No formal assessment. Simple interaction with teacher.</p>
                    <p class="mb-2"><strong>For Primary 2-3:</strong> Basic literacy and numeracy skills assessment (30 minutes).</p>
                    <p class="mb-2"><strong>For Primary 4-7:</strong> Assessment in English, Mathematics, and General Knowledge (1 hour).</p>
                    <p class="mb-0"><small><i class="fas fa-clock me-1"></i> Assessment results are communicated within 3 working days.</small></p>
                </div>
            `;
            
            // Show in a toast or alert
            const toastContainer = document.createElement('div');
            toastContainer.innerHTML = `
                <div class="toast-container position-fixed top-0 end-0 p-3">
                    <div class="toast show" role="alert">
                        <div class="toast-header">
                            <strong class="me-auto">Assessment Information</strong>
                            <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                        </div>
                        <div class="toast-body">
                            ${assessmentInfo}
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(toastContainer);
            
            // Auto-remove toast after 10 seconds
            setTimeout(() => {
                if (toastContainer.parentNode) {
                    toastContainer.remove();
                }
            }, 10000);
            
            // Close button functionality
            const closeBtn = toastContainer.querySelector('.btn-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    toastContainer.remove();
                });
            }
        });
    }
    
    // Download tracking
    const downloadButtons = document.querySelectorAll('a[href*=".pdf"]');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const fileName = this.href.split('/').pop();
            console.log(`Download initiated: ${fileName}`);
            // In a real implementation, you might want to track this with analytics
        });
    });
    
    // FAQ accordion enhancements
    const faqButtons = document.querySelectorAll('.accordion-button');
    faqButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon) {
                if (this.classList.contains('collapsed')) {
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    icon.style.transform = 'rotate(180deg)';
                }
            }
        });
    });
    
    // Requirement items interaction
    const requirementItems = document.querySelectorAll('.requirement-item');
    requirementItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h5').textContent;
            const description = this.querySelector('small').textContent;
            
            // Add visual feedback
            this.style.backgroundColor = '#EFF6FF';
            this.style.borderColor = '#1E3A8A !important';
            
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 1000);
            
            // Could show a tooltip or notification
            console.log(`Clicked: ${title} - ${description}`);
        });
    });
    
    // Process step hover effects
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach(step => {
        step.addEventListener('mouseenter', function() {
            const numberCircle = this.querySelector('.number-circle');
            if (numberCircle) {
                numberCircle.style.transform = 'scale(1.2)';
                numberCircle.style.transition = 'transform 0.3s ease';
            }
        });
        
        step.addEventListener('mouseleave', function() {
            const numberCircle = this.querySelector('.number-circle');
            if (numberCircle) {
                numberCircle.style.transform = 'scale(1)';
            }
        });
    });
    
    // Date card interactions
    const dateCards = document.querySelectorAll('.date-card');
    dateCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            const date = this.querySelector('p').textContent;
            const note = this.querySelector('.small').textContent;
            
            alert(`${title}\n\n${date}\n${note}\n\nMark your calendar!`);
        });
        
        card.style.cursor = 'pointer';
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});