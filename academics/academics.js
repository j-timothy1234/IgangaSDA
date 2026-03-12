// Academics Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize accordion
    const accordionButtons = document.querySelectorAll('.accordion-button');
    accordionButtons.forEach(button => {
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
    
    // Student card hover effects
    const studentCards = document.querySelectorAll('.student-card');
    studentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const avatar = this.querySelector('.avatar-placeholder');
            if (avatar) {
                avatar.style.transform = 'scale(1.1) rotate(5deg)';
                avatar.style.transition = 'transform 0.5s ease';
            }
            
            const badges = this.querySelectorAll('.achievements .badge');
            badges.forEach((badge, index) => {
                setTimeout(() => {
                    badge.style.transform = 'translateY(-3px)';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            const avatar = this.querySelector('.avatar-placeholder');
            if (avatar) {
                avatar.style.transform = 'scale(1) rotate(0deg)';
            }
            
            const badges = this.querySelectorAll('.achievements .badge');
            badges.forEach(badge => {
                badge.style.transform = 'translateY(0)';
            });
        });
    });
    
    // Performance statistics animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = target.textContent.replace('%', '');
                
                if (!target.classList.contains('animated')) {
                    target.classList.add('animated');
                    animateCounter(target, 0, parseInt(value), 2000, '%');
                }
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });
    
    // Counter animation function
    function animateCounter(element, start, end, duration, suffix) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            
            element.textContent = value + suffix;
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Feature item animations
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.feature-icon i');
            if (icon) {
                icon.style.transition = 'transform 0.5s ease';
            }
        });
    });
    
    // Assessment type hover effects
    const assessmentTypes = document.querySelectorAll('.assessment-type');
    assessmentTypes.forEach(type => {
        type.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        type.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
    
    // Table row hover effects
    const tableRows = document.querySelectorAll('.table-hover tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Holiday item interactions
    const holidayItems = document.querySelectorAll('.holiday-item');
    holidayItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h5').textContent;
            const duration = this.querySelector('.badge').textContent;
            const dates = this.querySelector('p').textContent;
            
            alert(`${title}\n${dates}\nDuration: ${duration}\n\nNote: Parents will receive detailed holiday newsletters via email/SMS.`);
        });
        
        item.style.cursor = 'pointer';
    });
    
    // Policy item animations
    const policyItems = document.querySelectorAll('.policy-item');
    policyItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const listItems = this.querySelectorAll('li');
            listItems.forEach((li, index) => {
                setTimeout(() => {
                    li.style.transform = 'translateX(5px)';
                    li.style.transition = 'transform 0.3s ease';
                }, index * 100);
            });
        });
        
        item.addEventListener('mouseleave', function() {
            const listItems = this.querySelectorAll('li');
            listItems.forEach(li => {
                li.style.transform = 'translateX(0)';
            });
        });
    });
    
    // Report item interactions
    const reportItems = document.querySelectorAll('.report-item');
    reportItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h6').textContent;
            const description = this.querySelector('small').textContent;
            
            alert(`${title}\n\n${description}\n\nThis service is part of our parent communication system to keep you informed about your child's progress.`);
        });
        
        item.style.cursor = 'pointer';
    });
    
    // Print-friendly functionality
    const printButtons = document.createElement('div');
    printButtons.innerHTML = `
        <div class="print-actions fixed-bottom d-print-none" style="bottom: 20px; right: 20px; z-index: 1000;">
            <button class="btn btn-primary btn-sm shadow-sm" id="printAcademicInfo">
                <i class="fas fa-print me-2"></i>Print Academic Info
            </button>
        </div>
    `;
    document.body.appendChild(printButtons);
    
    document.getElementById('printAcademicInfo').addEventListener('click', function() {
        window.print();
    });
});

// Student Projects Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Project Filtering
    const projectFilterButtons = document.querySelectorAll('.project-filters .btn');
    const projectItems = document.querySelectorAll('.project-item');
    
    projectFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            projectFilterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Show/hide project items based on filter
            projectItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || filter === category) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Project Details Modal
    const projectDetailButtons = document.querySelectorAll('.view-project-details');
    projectDetailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectType = this.getAttribute('data-project');
            showProjectDetails(projectType);
        });
    });
    
    function showProjectDetails(projectType) {
        const projectData = {
            'school-garden': {
                title: 'School Garden Project',
                category: 'Farming & Agriculture',
                description: 'Students cultivate vegetables and fruits in the school garden, learning sustainable farming techniques and contributing to the school feeding program.',
                objectives: [
                    'Teach sustainable farming practices',
                    'Provide hands-on agricultural experience',
                    'Contribute to school nutrition program',
                    'Develop responsibility and teamwork'
                ],
                activities: [
                    'Soil preparation and planting',
                    'Organic fertilizer preparation',
                    'Irrigation system maintenance',
                    'Harvesting and food preparation'
                ],
                outcomes: [
                    'Fresh vegetables for school meals',
                    'Students learning farming as livelihood',
                    'Reduced food costs for school',
                    'Environmental awareness'
                ],
                impact: 'Improved nutrition knowledge, practical farming skills, and contribution to food security.',
                gradeLevels: 'P.4 - P.7',
                duration: 'Year-round project'
            },
            'art-exhibition': {
                title: 'Annual Art Exhibition',
                category: 'Arts & Crafts',
                description: 'Students showcase their creative talents through paintings, sculptures, and crafts, with themes focusing on Ugandan culture and environmental awareness.',
                objectives: [
                    'Develop creative expression',
                    'Preserve cultural heritage through art',
                    'Build confidence through public display',
                    'Promote environmental awareness'
                ],
                activities: [
                    'Art workshops and skill development',
                    'Theme-based art creation',
                    'Exhibition planning and setup',
                    'Art critique and feedback sessions'
                ],
                outcomes: [
                    'Annual art exhibition event',
                    'Student art portfolio development',
                    'Community engagement through art',
                    'Cultural preservation'
                ],
                impact: 'Enhanced creative skills, cultural appreciation, and confidence building through artistic expression.',
                gradeLevels: 'P.1 - P.7',
                duration: 'Term 3 (Exhibition in November)'
            },
            'waste-management': {
                title: 'Waste Management Project',
                category: 'Environmental Conservation',
                description: 'Students learn about recycling, composting, and proper waste disposal, implementing school-wide waste management systems and creating recycled art.',
                objectives: [
                    'Promote environmental conservation',
                    'Teach waste reduction practices',
                    'Develop creative reuse skills',
                    'Implement school recycling program'
                ],
                activities: [
                    'Waste segregation training',
                    'Compost pit preparation',
                    'Recycled art creation',
                    'Community clean-up campaigns'
                ],
                outcomes: [
                    'Reduced school waste',
                    'Compost for school garden',
                    'Recycled art products',
                    'Environmental awareness campaign'
                ],
                impact: 'Cleaner school environment, reduced waste, and practical environmental conservation skills.',
                gradeLevels: 'P.3 - P.7',
                duration: 'Year-round project'
            },
            'poultry-keeping': {
                title: 'Poultry Keeping Project',
                category: 'Farming & Agriculture',
                description: 'Students participate in chicken rearing, learning about animal husbandry, nutrition, and small-scale farming as a potential livelihood skill.',
                objectives: [
                    'Teach animal husbandry skills',
                    'Understand protein sources',
                    'Develop small business skills',
                    'Promote self-sufficiency'
                ],
                activities: [
                    'Chicken coop construction',
                    'Feeding and nutrition management',
                    'Egg collection and handling',
                    'Health monitoring and care'
                ],
                outcomes: [
                    'Fresh eggs for school meals',
                    'Income from egg sales',
                    'Animal care skills',
                    'Business management experience'
                ],
                impact: 'Practical farming skills, protein source education, and potential income generation knowledge.',
                gradeLevels: 'P.5 - P.7',
                duration: '6-month cycles'
            },
            'health-awareness': {
                title: 'Health Awareness Campaign',
                category: 'Health & Wellness',
                description: 'Students create awareness materials and presentations on hygiene, nutrition, and disease prevention, sharing knowledge with peers and community.',
                objectives: [
                    'Promote health education',
                    'Develop public speaking skills',
                    'Create health awareness materials',
                    'Engage community in health initiatives'
                ],
                activities: [
                    'Health research and material development',
                    'Peer education sessions',
                    'Community outreach programs',
                    'Health fair organization'
                ],
                outcomes: [
                    'Health awareness campaigns',
                    'Student health ambassadors',
                    'Community health improvements',
                    'Health education materials'
                ],
                impact: 'Improved health knowledge, community health awareness, and leadership skills development.',
                gradeLevels: 'P.6 - P.7',
                duration: 'Termly projects'
            },
            'water-conservation': {
                title: 'Water Conservation Project',
                category: 'Environmental Conservation',
                description: 'Students learn about water conservation techniques, rainwater harvesting, and the importance of clean water, implementing conservation practices in school.',
                objectives: [
                    'Teach water conservation methods',
                    'Implement rainwater harvesting',
                    'Promote clean water importance',
                    'Develop environmental stewardship'
                ],
                activities: [
                    'Rainwater tank installation',
                    'Water conservation workshops',
                    'School water audit',
                    'Community water awareness'
                ],
                outcomes: [
                    'Reduced water consumption',
                    'Rainwater harvesting system',
                    'Water conservation habits',
                    'Community water projects'
                ],
                impact: 'Water conservation skills, environmental responsibility, and community water management knowledge.',
                gradeLevels: 'P.4 - P.7',
                duration: 'Year-round project'
            },
            'traditional-crafts': {
                title: 'Traditional Crafts Project',
                category: 'Arts & Crafts',
                description: 'Students learn traditional Ugandan crafts like basket weaving, beadwork, and pottery from local artisans, preserving cultural heritage.',
                objectives: [
                    'Preserve cultural heritage',
                    'Develop fine motor skills',
                    'Learn income-generating skills',
                    'Connect with local artisans'
                ],
                activities: [
                    'Traditional craft workshops',
                    'Artisan mentorship programs',
                    'Cultural heritage research',
                    'Craft market preparation'
                ],
                outcomes: [
                    'Traditional craft products',
                    'Cultural preservation',
                    'Potential income generation',
                    'Community artisan engagement'
                ],
                impact: 'Cultural heritage preservation, practical craft skills, and potential livelihood development.',
                gradeLevels: 'P.3 - P.7',
                duration: 'Term 2 focus'
            },
            'straight-talk': {
                title: 'Straight Talk Program',
                category: 'Health & Wellness',
                description: 'Peer-led discussions on adolescent health, relationships, and life skills, creating a supportive environment for students to discuss important topics.',
                objectives: [
                    'Provide life skills education',
                    'Develop peer counseling skills',
                    'Create supportive environment',
                    'Promote healthy decision making'
                ],
                activities: [
                    'Peer-led discussion groups',
                    'Life skills workshops',
                    'Mentorship programs',
                    'Resource material development'
                ],
                outcomes: [
                    'Peer support network',
                    'Life skills knowledge',
                    'Confidence in decision making',
                    'Healthy adolescent development'
                ],
                impact: 'Improved life skills, peer support systems, and healthy adolescent development.',
                gradeLevels: 'P.5 - P.7',
                duration: 'Weekly sessions'
            },
            'tree-planting': {
                title: 'Tree Planting Initiative',
                category: 'Community Service',
                description: 'Students participate in tree planting activities around the school and community, learning about reforestation and environmental stewardship.',
                objectives: [
                    'Promote environmental restoration',
                    'Teach reforestation importance',
                    'Engage in community service',
                    'Develop environmental stewardship'
                ],
                activities: [
                    'Tree nursery establishment',
                    'Community tree planting',
                    'Tree care and maintenance',
                    'Environmental education'
                ],
                outcomes: [
                    'Increased tree cover',
                    'Community engagement',
                    'Environmental awareness',
                    'Sustainable ecosystem'
                ],
                impact: 'Environmental restoration, community engagement, and practical conservation skills.',
                gradeLevels: 'All classes',
                duration: 'Planting seasons (March & September)'
            }
        };
        
        const project = projectData[projectType];
        if (!project) return;
        
        // Create modal HTML
        const modalHTML = `
            <div class="modal fade" id="projectModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header" style="background: linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%); color: white;">
                            <h5 class="modal-title">${project.title}</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="project-modal-content">
                                <div class="row">
                                    <div class="col-md-8">
                                        <div class="project-badge mb-3">
                                            <span class="badge ${getCategoryBadgeClass(project.category)}">${project.category}</span>
                                        </div>
                                        
                                        <div class="project-description mb-4">
                                            <h6 class="h6 mb-2">Project Description</h6>
                                            <p>${project.description}</p>
                                        </div>
                                        
                                        <div class="row mb-4">
                                            <div class="col-md-6">
                                                <div class="project-info mb-3">
                                                    <h6 class="h6 mb-2">Grade Levels</h6>
                                                    <p class="mb-0">${project.gradeLevels}</p>
                                                </div>
                                            </div>
                                            <div class="col-md-6">
                                                <div class="project-info mb-3">
                                                    <h6 class="h6 mb-2">Project Duration</h6>
                                                    <p class="mb-0">${project.duration}</p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div class="project-objectives mb-4">
                                            <h6 class="h6 mb-2">Learning Objectives</h6>
                                            <ul class="list-unstyled">
                                                ${project.objectives.map(obj => `
                                                    <li class="mb-1">
                                                        <i class="fas fa-check-circle text-success me-2"></i>
                                                        ${obj}
                                                    </li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    </div>
                                    <div class="col-md-4">
                                        <div class="project-image-modal mb-4">
                                            <div class="image-placeholder bg-light rounded p-4 text-center">
                                                <i class="fas fa-project-diagram fa-3x text-primary mb-3"></i>
                                                <p class="small text-muted mb-0">Project Visualization</p>
                                            </div>
                                        </div>
                                        
                                        <div class="project-activities mb-4">
                                            <h6 class="h6 mb-2">Key Activities</h6>
                                            <ul class="list-unstyled small">
                                                ${project.activities.map(activity => `
                                                    <li class="mb-1">• ${activity}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="project-outcomes mb-4">
                                            <h6 class="h6 mb-2">Expected Outcomes</h6>
                                            <ul class="list-unstyled small">
                                                ${project.outcomes.map(outcome => `
                                                    <li class="mb-1">✓ ${outcome}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="project-impact">
                                            <h6 class="h6 mb-2">Overall Impact</h6>
                                            <p class="small">${project.impact}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="project-note mt-4 pt-3 border-top">
                                    <p class="small text-muted mb-0">
                                        <i class="fas fa-info-circle me-1"></i>
                                        All student projects are supervised by qualified teachers and integrated into the curriculum.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" id="expressInterestBtn">
                                <i class="fas fa-handshake me-1"></i>Express Interest
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Helper function for badge classes
        function getCategoryBadgeClass(category) {
            const badgeClasses = {
                'Farming & Agriculture': 'bg-success',
                'Arts & Crafts': 'bg-warning',
                'Environmental Conservation': 'bg-info',
                'Health & Wellness': 'bg-danger',
                'Community Service': 'bg-primary'
            };
            return badgeClasses[category] || 'bg-secondary';
        }
        
        // Add modal to DOM if not already there
        if (!document.getElementById('projectModal')) {
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        } else {
            // Update existing modal
            document.getElementById('projectModal').outerHTML = modalHTML;
        }
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('projectModal'));
        modal.show();
        
        // Add functionality to express interest button
        setTimeout(() => {
            const expressInterestBtn = document.getElementById('expressInterestBtn');
            if (expressInterestBtn) {
                expressInterestBtn.addEventListener('click', function() {
                    alert(`Thank you for your interest in the "${project.title}"!\n\nA teacher will contact you with more information about how your child can participate in this project.`);
                    modal.hide();
                });
            }
        }, 100);
    }
    
    // View All Projects Button
    const viewAllProjectsBtn = document.getElementById('viewAllProjects');
    if (viewAllProjectsBtn) {
        viewAllProjectsBtn.addEventListener('click', function() {
            // In a real implementation, this would navigate to a projects gallery page
            // For now, show a modal with more information
            
            const allProjectsHTML = `
                <div class="all-projects-modal">
                    <div class="text-center mb-4">
                        <i class="fas fa-project-diagram fa-3x text-primary mb-3"></i>
                        <h5 class="mb-2">Student Projects Gallery</h5>
                        <p class="text-muted">Full gallery of student projects coming soon!</p>
                    </div>
                    
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <div class="feature-item p-3 rounded bg-light">
                                <h6 class="h6 mb-2">Featured Projects</h6>
                                <ul class="list-unstyled small mb-0">
                                    <li class="mb-1">• Agricultural innovations</li>
                                    <li class="mb-1">• Environmental conservation</li>
                                    <li class="mb-1">• Community service initiatives</li>
                                    <li>• Creative arts exhibitions</li>
                                </ul>
                            </div>
                        </div>
                        <div class="col-md-6 mb-3">
                            <div class="feature-item p-3 rounded bg-light">
                                <h6 class="h6 mb-2">Project Benefits</h6>
                                <ul class="list-unstyled small mb-0">
                                    <li class="mb-1">• Practical skill development</li>
                                    <li class="mb-1">• Real-world problem solving</li>
                                    <li class="mb-1">• Community engagement</li>
                                    <li>• Career exploration</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    
                    <div class="alert alert-info mt-3">
                        <i class="fas fa-info-circle me-2"></i>
                        <strong>Note:</strong> The complete student projects gallery with photos, videos, and detailed documentation will be available in the next website update.
                    </div>
                </div>
            `;
            
            showModal(
                'Student Projects Gallery',
                allProjectsHTML,
                'Close',
                null,
                'btn-secondary'
            );
        });
    }
    
    // Projects Statistics Animation
    const projectStatNumbers = document.querySelectorAll('.projects-stats .stat-number');
    const projectStatObserver = new IntersectionObserver(function(entries) {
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
    
    projectStatNumbers.forEach(stat => {
        projectStatObserver.observe(stat);
    });
    
    // Project card hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const badge = this.querySelector('.project-badge');
            if (badge) {
                badge.style.transform = 'scale(1.1)';
                badge.style.transition = 'transform 0.3s ease';
            }
            
            const impactItems = this.querySelectorAll('.project-impact ul li');
            impactItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transform = 'translateX(5px)';
                    item.style.transition = 'transform 0.3s ease';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            const badge = this.querySelector('.project-badge');
            if (badge) {
                badge.style.transform = 'scale(1)';
            }
            
            const impactItems = this.querySelectorAll('.project-impact ul li');
            impactItems.forEach(item => {
                item.style.transform = 'translateX(0)';
            });
        });
    });
    
    // Utility function for showing modals (reuse from earlier if available, or define here)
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
    
    // Counter animation function (if not already defined)
    if (typeof animateCounter === 'undefined') {
        window.animateCounter = function(element, start, end, duration, suffix) {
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
        };
    }
});