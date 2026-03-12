/**
 * Advanced Knowledge Base with Dynamic Page Content Extraction
 * This module dynamically fetches and processes content from all school pages
 * Provides the chatbot with real, up-to-date information
 */

class DynamicKnowledgeBase {
    constructor() {
        this.cache = {};
        this.pageContent = {};
        this.initialized = false;
        this.learningDatabase = {}; // Store learned query patterns
        this.queryHistory = []; // Track queries for learning
        this.cacheExpiration = 5 * 60 * 1000; // Cache expires after 5 minutes (for frequent updates)
    }

    /**
     * Initialize the knowledge base by fetching and processing page content
     */
    async initialize() {
        try {
            console.log("📚 Initializing Dynamic Knowledge Base...");
            
            // Pages to fetch and process
            const pages = [
                { name: 'home', path: '../home/index.html', category: 'news' },
                { name: 'staff', path: '../staff/staff.html', category: 'staff' },
                { name: 'contact', path: '../contact/contact.html', category: 'contact' },
                { name: 'academics', path: '../academics/academics.html', category: 'academics' },
                { name: 'admissions', path: '../admissions/admissions.html', category: 'admissions' },
                { name: 'activities', path: '../activities/activities.html', category: 'activities' },
                { name: 'aboutus', path: '../aboutus/aboutus.html', category: 'about' }
            ];

            // Fetch each page's content
            for (const page of pages) {
                try {
                    const response = await fetch(page.path);
                    if (response.ok) {
                        const html = await response.text();
                        this.pageContent[page.name] = {
                            html,
                            category: page.category,
                            lastFetched: new Date()
                        };
                        console.log(`✓ Fetched ${page.name} page content`);
                    }
                } catch (error) {
                    console.warn(`⚠️ Could not fetch ${page.name} page:`, error);
                }
            }

            // Extract structured data from pages
            this.extractAllPageData();
            this.initialized = true;
            console.log("✅ Knowledge Base initialized successfully!");
            
            return true;
        } catch (error) {
            console.error("❌ Error initializing knowledge base:", error);
            return false;
        }
    }

    /**
     * Extract structured data from all pages
     */
    extractAllPageData() {
        // Extract news/announcements from home page
        if (this.pageContent.home) {
            this.cache.newsAndUpdates = this.extractNewsContent(this.pageContent.home.html);
        }

        // Extract upcoming events from home page
        if (this.pageContent.home) {
            this.cache.upcomingEvents = this.extractUpcomingEvents(this.pageContent.home.html);
        }

        // Extract staff information
        if (this.pageContent.staff) {
            this.cache.staffDirectory = this.extractStaffInfo(this.pageContent.staff.html);
        }

        // Extract contact information
        if (this.pageContent.contact) {
            this.cache.contactInfo = this.extractContactInfo(this.pageContent.contact.html);
        }

        // Extract academic information
        if (this.pageContent.academics) {
            this.cache.academicInfo = this.extractAcademicInfo(this.pageContent.academics.html);
        }

        // Extract admission information
        if (this.pageContent.admissions) {
            this.cache.admissionInfo = this.extractAdmissionInfo(this.pageContent.admissions.html);
        }

        // Extract activities and clubs
        if (this.pageContent.activities) {
            this.cache.activitiesInfo = this.extractActivitiesInfo(this.pageContent.activities.html);
        }

        // Extract school info (mission, vision, motto) from aboutus page
        if (this.pageContent.aboutus) {
            this.cache.schoolMissionVisionMottos = this.extractMissionVisionMottos(this.pageContent.aboutus.html);
        }

        // Also try to extract from home page as fallback
        if (this.pageContent.home && !this.cache.schoolMissionVisionMottos) {
            this.cache.schoolMissionVisionMottos = this.extractMissionVisionMottos(this.pageContent.home.html);
        }
    }

    /**
     * Extract mission, vision, and motto from pages
     */
    extractMissionVisionMottos(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const missionVision = {
            mission: '',
            vision: '',
            motto: '',
            values: [],
            source: 'aboutus-page',
            lastUpdated: new Date()
        };

        // Extract mission - try multiple selectors
        let missionEl = doc.querySelector('[class*="mission"]');
        if (!missionEl) {
            missionEl = doc.querySelector('h2, h3, h4');
            if (missionEl && missionEl.textContent.toLowerCase().includes('mission')) {
                missionEl = missionEl.nextElementSibling;
            }
        }
        if (missionEl) {
            missionVision.mission = this.cleanText(missionEl.textContent);
        }

        // Extract vision - try multiple selectors
        let visionEl = doc.querySelector('[class*="vision"]');
        if (!visionEl) {
            const headings = doc.querySelectorAll('h2, h3, h4');
            for (let h of headings) {
                if (h.textContent.toLowerCase().includes('vision')) {
                    visionEl = h.nextElementSibling;
                    break;
                }
            }
        }
        if (visionEl) {
            missionVision.vision = this.cleanText(visionEl.textContent);
        }

        // Extract motto - try multiple selectors
        let mottoEl = doc.querySelector('[class*="motto"], [class*="theme"]');
        if (!mottoEl) {
            const text = html.toLowerCase();
            const mottoMatch = html.match(/(?:motto|theme|slogan)[:\s]+([^<\n]{10,150})/i);
            if (mottoMatch) {
                mottoEl = { textContent: mottoMatch[1] };
            }
        }
        if (mottoEl) {
            missionVision.motto = this.cleanText(mottoEl.textContent);
        }

        // If not found with specific classes, try to extract from paragraphs
        if (!missionVision.mission || !missionVision.vision || !missionVision.motto) {
            const paragraphs = doc.querySelectorAll('p');
            let pIndex = 0;
            
            paragraphs.forEach(p => {
                const text = p.textContent.toLowerCase();
                if (text.includes('mission') && !missionVision.mission) {
                    missionVision.mission = this.cleanText(p.textContent);
                }
                if (text.includes('vision') && !missionVision.vision) {
                    missionVision.vision = this.cleanText(p.textContent);
                }
                if ((text.includes('motto') || text.includes('slogan')) && !missionVision.motto) {
                    missionVision.motto = this.cleanText(p.textContent);
                }
            });
        }

        // Extract values
        const valueElements = doc.querySelectorAll('[class*="value"], [class*="principle"]');
        valueElements.forEach(el => {
            const value = this.cleanText(el.textContent);
            if (value.length > 3 && value.length < 200) {
                missionVision.values.push(value);
            }
        });

        return missionVision;
    }

    /**
     * Extract news and latest updates from home page
     * Improved extraction with multiple fallback strategies
     */
    extractNewsContent(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const news = [];
        
        // Strategy 1: Try news cards
        let newsElements = doc.querySelectorAll('.news-card');
        
        // Strategy 2: If no news cards, try article elements
        if (newsElements.length === 0) {
            newsElements = doc.querySelectorAll('article, [class*="news"], [class*="update"], [class*="announcement"]');
        }

        // Strategy 3: Try general content divs with headings
        if (newsElements.length === 0) {
            newsElements = doc.querySelectorAll('[class*="content"] > div, section > div');
        }
        
        newsElements.forEach(element => {
            // Try multiple selectors for title
            let titleEl = element.querySelector('.card-title, h2, h3, .news-title, [class*="title"]');
            let contentEl = element.querySelector('.card-text, p, .news-content, [class*="description"]');
            const badgeEl = element.querySelector('.badge, [class*="tag"], [class*="category"]');
            
            // Fallback: extract from text content
            if (!titleEl && !contentEl) {
                const text = element.textContent.trim();
                if (text.length > 20) {
                    const lines = text.split('\n').filter(l => l.trim().length > 0);
                    if (lines.length > 0) {
                        titleEl = { textContent: lines[0] };
                        contentEl = { textContent: lines.slice(1).join(' ').substring(0, 200) };
                    }
                }
            }
            
            if (titleEl && contentEl) {
                const title = titleEl.textContent.trim();
                let content = contentEl.textContent.trim();
                
                // Limit content length
                if (content.length > 500) {
                    content = content.substring(0, 497) + '...';
                }
                
                const category = badgeEl ? badgeEl.textContent.trim() : 'News';
                
                if (title && title.length > 3) {
                    news.push({
                        title: this.cleanText(title),
                        content: this.cleanText(content),
                        category: this.cleanText(category),
                        source: 'home-page',
                        timestamp: new Date()
                    });
                }
            }
        });

        return {
            items: news.slice(0, 5), // Get latest 5 news items
            lastUpdated: new Date(),
            hasNews: news.length > 0,
            totalFound: news.length
        };
    }

    /**
     * Extract upcoming events from home page
     * NEW: Extracts school events, dates, times, and locations
     */
    extractUpcomingEvents(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const events = [];

        // Strategy 1: Event items in calendar
        let eventElements = doc.querySelectorAll('.event-item, [class*="event"], [class*="calendar"]');
        
        eventElements.forEach(element => {
            const titleEl = element.querySelector('h6, h5, h4, .event-title, [class*="name"]');
            const dateEl = element.querySelector('.event-date, [class*="date"], h4');
            const timeEl = element.querySelector('.event-time, [class*="time"], small');
            const locationEl = element.querySelector('.event-location, [class*="location"], [class*="venue"]');
            
            if (titleEl) {
                let title = this.cleanText(titleEl.textContent);
                let date = dateEl ? this.cleanText(dateEl.textContent) : 'TBA';
                let time = timeEl ? this.cleanText(timeEl.textContent) : 'All day';
                let location = locationEl ? this.cleanText(locationEl.textContent) : 'School Premises';
                
                // Extract date from element structure (e.g., FEB 15 format)
                if (!dateEl) {
                    const text = element.textContent;
                    const dateMatch = text.match(/([A-Z]{3})\s+(\d{1,2})/);
                    if (dateMatch) {
                        date = `${dateMatch[1]} ${dateMatch[2]}`;
                    }
                }
                
                if (title.length > 3) {
                    events.push({
                        title: title,
                        date: date,
                        time: time,
                        location: location,
                        type: 'school-event',
                        source: 'home-page'
                    });
                }
            }
        });

        return {
            events: events.slice(0, 10),
            totalEvents: events.length,
            lastUpdated: new Date(),
            hasEvents: events.length > 0
        };
    }

    /**
     * Clean extracted text - remove extra whitespace and artifacts
     */
    cleanText(text) {
        return text
            .replace(/\s+/g, ' ') // Replace multiple spaces with single space
            .replace(/\n+/g, ' ') // Replace newlines with space
            .trim()
            .substring(0, 500); // Limit length
    }

    /**
     * Extract staff directory information - Improved extraction with teacher contacts
     */
    extractStaffInfo(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const staff = [];
        
        // Strategy 1: Profile cards
        let headTeacherCard = doc.querySelector('.profile-card, [class*="profile"], [class*="head-teacher"]');
        if (headTeacherCard) {
            const nameEl = headTeacherCard.querySelector('h2, h3, [class*="name"]');
            const positionEl = headTeacherCard.querySelector('.text-primary.fw-bold, [class*="position"], [class*="title"]');
            const emailEl = headTeacherCard.querySelector('[href^="mailto:"]');
            const phonePattern = /[\+\d\s\-()]{10,}/;
            const phoneMatch = headTeacherCard.textContent.match(phonePattern);
            
            if (nameEl) {
                staff.push({
                    name: this.cleanText(nameEl.textContent),
                    position: positionEl ? this.cleanText(positionEl.textContent) : 'Head Teacher',
                    email: emailEl ? this.cleanText(emailEl.textContent) : 'headteacher@igangasda.ac.ug',
                    phone: phoneMatch ? phoneMatch[0].trim() : '+256 772 456 789',
                    source: 'staff-page',
                    type: 'head-teacher'
                });
            }
        }
        
        // Strategy 2: Admin cards (Bursar, Director of Studies, etc.)
        let adminCards = doc.querySelectorAll('.admin-card, [class*="admin"], [class*="administrator"]');
        adminCards.forEach(card => {
            const nameEl = card.querySelector('.text-white.mb-1, [class*="name"], h4, h5');
            const positionEl = card.querySelector('.text-white-50, [class*="position"], .small, [class*="role"]');
            const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
            const emailMatch = card.textContent.match(emailPattern);
            const dataName = card.getAttribute('data-name');
            const dataRole = card.getAttribute('data-role');
            
            if (nameEl && positionEl) {
                // Use data attributes if available, otherwise extract from DOM
                const finalName = dataName || this.cleanText(nameEl.textContent);
                const finalPosition = dataRole || this.cleanText(positionEl.textContent);
                
                staff.push({
                    name: finalName,
                    position: finalPosition,
                    email: emailMatch ? emailMatch[0] : 'Available at school',
                    phone: '+256 772 123 456', // Main office default
                    source: 'staff-page',
                    type: 'administrative'
                });
            }
        });
        
        // Strategy 3: Teacher cards with contact buttons
        let teacherCards = doc.querySelectorAll('.teacher-card, [class*="teacher"], [class*="staff-member"]');
        teacherCards.forEach(card => {
            const nameEl = card.querySelector('h5, h4, [class*="name"], .card-title');
            const subjectEl = card.querySelector('.teacher-subject, .text-muted, [class*="subject"]');
            const contactBtn = card.querySelector('[class*="contact"], [data-name]');
            const dataName = contactBtn?.getAttribute('data-name');
            const dataRole = contactBtn?.getAttribute('data-role');
            
            if (nameEl) {
                const finalName = dataName || this.cleanText(nameEl.textContent);
                const finalPosition = dataRole || (subjectEl ? this.cleanText(subjectEl.textContent) : 'Teacher');
                
                staff.push({
                    name: finalName,
                    position: finalPosition,
                    email: 'Available at school office',
                    phone: '+256 772 123 456',
                    source: 'staff-page',
                    type: 'teacher',
                    subject: subjectEl ? this.cleanText(subjectEl.textContent) : null
                });
            }
        });

        // Strategy 4: Extract from "Other Administrative Staff" section
        const otherAdminSection = doc.querySelector('.other-admin, [class*="other-staff"]');
        if (otherAdminSection) {
            const adminItems = otherAdminSection.querySelectorAll('div, li, [class*="item"]');
            adminItems.forEach(item => {
                const titleEl = item.querySelector('h6, h5, strong, [class*="title"]');
                const nameEl = item.querySelector('p, small, [class*="name"]');
                
                if (titleEl && nameEl) {
                    const title = this.cleanText(titleEl.textContent);
                    const name = this.cleanText(nameEl.textContent);
                    
                    if (title.length > 2 && name.length > 2) {
                        staff.push({
                            name: name,
                            position: title,
                            email: 'Available at school',
                            phone: '+256 772 123 456',
                            source: 'staff-page',
                            type: 'support-staff'
                        });
                    }
                }
            });
        }

        return {
            directory: staff,
            totalStaff: staff.length,
            lastUpdated: new Date(),
            hasStaff: staff.length > 0,
            headTeacher: staff.find(s => s.type === 'head-teacher'),
            administrators: staff.filter(s => s.type === 'administrative'),
            teachers: staff.filter(s => s.type === 'teacher'),
            supportStaff: staff.filter(s => s.type === 'support-staff')
        };
    }

    /**
     * Extract contact information from contact page - FIXED deduplication
     */
    extractContactInfo(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const contact = {
            emails: [],
            phones: [],
            addresses: [],
            departments: {},
            recipients: [],
            mainContacts: {},
            alternativeReachOut: [],
            source: 'contact-page',
            lastUpdated: new Date()
        };

        // Extract emails - with deduplication and recipient mapping
        const emailPattern = /(?:([A-Z][a-zA-Z\s]{2,20}?):\s*)?([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
        let emailMatch;
        const emailsSeen = new Set();
        
        while ((emailMatch = emailPattern.exec(html)) !== null) {
            const recipient = emailMatch[1]?.trim() || 'School Office';
            const email = emailMatch[2];
            const key = `${recipient}|${email}`;
            
            if (!emailsSeen.has(key)) {
                emailsSeen.add(key);
                contact.emails.push({
                    email: email,
                    recipient: recipient,
                    type: 'email'
                });
                if (!contact.mainContacts[recipient] || recipient !== 'School Office') {
                    contact.mainContacts[recipient] = email;
                }
            }
        }

        // Extract phones - with deduplication and recipient mapping
        const phonePattern = /(?:([A-Z][a-zA-Z\s]{2,20}?):\s*)?(\+256[\d\s\-()]{8,}|0[\d\s\-()]{8,}|\d{3}[\d\s\-()]{6,})/g;
        let phoneMatch;
        const phonesSeen = new Set();
        
        while ((phoneMatch = phonePattern.exec(html)) !== null) {
            const recipient = phoneMatch[1]?.trim() || 'School Office';
            const phone = phoneMatch[2]?.trim();
            
            if (phone && phone.replace(/\D/g, '').length >= 9) {
                const key = `${recipient}|${phone}`;
                
                if (!phonesSeen.has(key)) {
                    phonesSeen.add(key);
                    contact.phones.push({
                        phone: phone,
                        recipient: recipient,
                        type: 'phone'
                    });
                }
            }
        }

        // Extract addresses - single address only
        const addressPatterns = [
            /Plot\s+\d+[^<\n]{20,200}/i,
            /([^<]{30,150}(?:Uganda|Street|Road|Avenue)[^<]{0,100})/i
        ];
        
        for (const pattern of addressPatterns) {
            const addrMatch = html.match(pattern);
            if (addrMatch) {
                const addr = this.cleanText(addrMatch[0]);
                if (!contact.addresses.includes(addr) && addr.length > 10) {
                    contact.addresses.push(addr);
                    break;
                }
            }
        }

        // Build unique recipients list
        const recipientSet = new Set([
            ...contact.phones.map(p => p.recipient),
            ...contact.emails.map(e => e.recipient),
            ...Object.keys(contact.mainContacts)
        ]);
        
        contact.recipients = Array.from(recipientSet).filter(r => r && r.trim().length > 0).slice(0, 10);

        return contact;
    }

    /**
     * Extract academic information - COMPREHENSIVE with student data and statistics
     */
    extractAcademicInfo(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const academics = {
            subjects: [],
            students: [],
            topStudents: [],
            curriculum: '',
            assessment: [],
            programs: [],
            performance: [],
            classes: [],
            statistics: {
                totalStudents: 0,
                averageScore: 0,
                topScore: 0,
                passingRate: 0
            },
            achievements: [],
            source: 'academics-page',
            lastUpdated: new Date()
        };

        // Extract student records with scores
        let studentElements = doc.querySelectorAll('.student-card, [class*="student"], .student-record, table tr');
        const students = [];
        const scores = [];
        
        studentElements.forEach(el => {
            const nameEl = el.querySelector('.card-title, h4, h5, [class*="name"], td:first-child, strong');
            const scoreEl = el.querySelector('.badge, [class*="score"], [class*="aggregate"], [class*="marks"], td:nth-child(2), td:last-child');
            
            if (nameEl) {
                const name = this.cleanText(nameEl.textContent);
                let score = 0;
                let scoreText = '';
                
                if (scoreEl) {
                    scoreText = this.cleanText(scoreEl.textContent);
                    const matches = scoreText.match(/\d+(?:\.\d+)?/g);
                    if (matches) score = parseFloat(matches[0]) || 0;
                }
                
                if (name && name.length > 2) {
                    students.push({
                        name: name,
                        score: score,
                        scoreText: scoreText,
                        performance: score >= 80 ? 'Excellent' : score >= 70 ? 'Good' : score >= 60 ? 'Fair' : 'Needs Improvement'
                    });
                    if (score > 0) scores.push(score);
                }
            }
        });
        
        academics.students = students;
        if (students.length > 0) {
            academics.topStudents = students
                .filter(s => s.score > 0)
                .sort((a, b) => b.score - a.score)
                .slice(0, 5);
        }

        // Calculate statistics
        if (scores.length > 0) {
            academics.statistics.totalStudents = students.length;
            academics.statistics.topScore = Math.max(...scores);
            academics.statistics.averageScore = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2);
            academics.statistics.passingRate = ((scores.filter(s => s >= 60).length / scores.length) * 100).toFixed(2);
        }

        // Extract subjects
        let subjectElements = doc.querySelectorAll('.accordion-item, [class*="subject"], [class*="class"], .stream');
        const subjectsSet = new Set();
        
        subjectElements.forEach(item => {
            const subjectListItems = item.querySelectorAll('li, [class*="subject"], td');
            
            subjectListItems.forEach(li => {
                const text = this.cleanText(li.textContent);
                if (text.length > 3 && text.length < 100 && /[A-Z]/.test(text)) {
                    subjectsSet.add(text);
                }
            });
        });
        
        academics.subjects = Array.from(subjectsSet).slice(0, 20);

        // Extract assessment approach
        const assessmentTypes = doc.querySelectorAll('.assessment-type, [class*="assessment"], [class*="evaluation"]');
        assessmentTypes.forEach(type => {
            const titleEl = type.querySelector('h5, h6, [class*="title"]');
            const descEl = type.querySelector('small, p, [class*="description"]');
            
            if (titleEl) {
                academics.assessment.push({
                    type: this.cleanText(titleEl.textContent),
                    description: descEl ? this.cleanText(descEl.textContent) : ''
                });
            }
        });

        // Extract curriculum info
        let curriculumEl = doc.querySelector('[class*="curriculum"], [class*="approach"], [class*="methodology"]');
        if (curriculumEl) {
            academics.curriculum = this.cleanText(curriculumEl.textContent).substring(0, 400);
        }

        if (!academics.curriculum) {
            academics.curriculum = 'Comprehensive Uganda National Curriculum with STEM and Languages emphasis';
        }

        // Extract performance statistics
        const perfElements = doc.querySelectorAll('[class*="performance"], [class*="statistic"], [class*="achievement"]');
        perfElements.forEach(el => {
            const text = this.cleanText(el.textContent);
            if ((text.includes('%') || text.includes('pass') || text.includes('student')) && text.length < 200) {
                academics.performance.push(text);
            }
        });

        return academics;
    }

    /**
     * Extract admission information
     */
    extractAdmissionInfo(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const admissions = {
            requirements: [],
            process: [],
            fees: [],
            documents: [],
            deadlines: [],
            faq: [],
            source: 'admissions-page'
        };

        // Extract requirements and processes
        const contentElements = doc.querySelectorAll('[class*="requirement"], [class*="process"], [class*="fee"], [class*="step"]');
        contentElements.forEach(el => {
            const text = el.textContent.trim();
            if (text.length > 5 && text.length < 200) {
                if (el.className.includes('requirement')) {
                    admissions.requirements.push(text);
                } else if (el.className.includes('fee')) {
                    admissions.fees.push(text);
                } else {
                    admissions.process.push(text);
                }
            }
        });

        return admissions;
    }

    /**
     * Extract activities and clubs information
     */
    extractActivitiesInfo(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const activities = {
            clubs: [],
            sports: [],
            allActivities: [],
            source: 'activities-page',
            lastUpdated: new Date()
        };

        // Strategy 1: Extract club cards
        let clubCards = doc.querySelectorAll('.club-card, [class*="club"]');
        clubCards.forEach(card => {
            const titleEl = card.querySelector('h3, h4, h5, [class*="name"]');
            const descEl = card.querySelector('.text-muted, p, [class*="description"]');
            
            if (titleEl) {
                const clubInfo = {
                    name: this.cleanText(titleEl.textContent),
                    description: descEl ? this.cleanText(descEl.textContent) : '',
                    type: 'club'
                };
                activities.clubs.push(clubInfo);
                activities.allActivities.push(clubInfo);
            }
        });

        // Strategy 2: Extract sport cards
        let sportCards = doc.querySelectorAll('.sport-card, [class*="sport"]');
        sportCards.forEach(card => {
            const titleEl = card.querySelector('h3, h4, h5, [class*="name"]');
            const infoEls = card.querySelectorAll('li, p, [class*="info"]');
            
            if (titleEl) {
                const sportInfo = {
                    name: this.cleanText(titleEl.textContent),
                    details: [],
                    type: 'sport'
                };
                
                infoEls.forEach(el => {
                    const text = this.cleanText(el.textContent);
                    if (text.length > 2 && text.length < 150) {
                        sportInfo.details.push(text);
                    }
                });
                
                activities.sports.push(sportInfo);
                activities.allActivities.push(sportInfo);
            }
        });

        // Strategy 3: Extract from lists and paragraphs if no cards found
        if (activities.allActivities.length === 0) {
            const listItems = doc.querySelectorAll('li, [class*="item"]');
            listItems.forEach(item => {
                const text = this.cleanText(item.textContent);
                if (text.length > 5 && text.length < 100) {
                    const activity = {
                        name: text,
                        type: this.classifyActivity(text)
                    };
                    activities.allActivities.push(activity);
                    
                    if (activity.type === 'sport') {
                        activities.sports.push(activity);
                    } else if (activity.type === 'club') {
                        activities.clubs.push(activity);
                    }
                }
            });
        }

        // Strategy 4: Extract from text content if still empty
        if (activities.allActivities.length === 0) {
            const text = doc.body.textContent;
            const lines = text.split('\n').filter(l => l.trim().length > 5);
            lines.slice(0, 10).forEach(line => {
                const cleaned = this.cleanText(line);
                if (cleaned.length > 5 && cleaned.length < 150) {
                    activities.allActivities.push({
                        name: cleaned,
                        type: this.classifyActivity(cleaned)
                    });
                }
            });
        }

        return activities;
    }

    /**
     * Classify activity by name to determine if sport/club/etc
     */
    classifyActivity(name) {
        const nameLower = name.toLowerCase();
        if (nameLower.match(/football|basketball|netball|athletics|tennis|volleyball|swimming|soccer|sport|game/)) {
            return 'sport';
        } else if (nameLower.match(/club|debate|drama|music|choir|scout/)) {
            return 'club';
        } else if (nameLower.match(/dance|music/)) {
            return 'performing';
        } else {
            return 'activity';
        }
    }

    /**
     * Extract facilities information
     */
    extractFacilitiesInfo(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const facilities = {
            list: [],
            categories: {},
            source: 'facilities-page',
            lastUpdated: new Date()
        };

        // Strategy 1: Look for facility cards/sections
        let facilityElements = doc.querySelectorAll('[class*="facility"], [class*="feature"], [class*="amenity"]');
        facilityElements.forEach(el => {
            const text = this.cleanText(el.textContent);
            if (text.length > 5 && text.length < 150) {
                facilities.list.push(text);
            }
        });

        // Strategy 2: Look for list items if no facilities found
        if (facilities.list.length === 0) {
            const listItems = doc.querySelectorAll('li, ul li');
            listItems.forEach(li => {
                const text = this.cleanText(li.textContent);
                if (text.length > 5 && text.length < 150 && !text.match(/^\d+\s*(€|$|pound)/)) {
                    facilities.list.push(text);
                }
            });
        }

        // Strategy 3: Extract from paragraphs
        if (facilities.list.length === 0) {
            const paragraphs = doc.querySelectorAll('p');
            paragraphs.forEach(p => {
                const text = this.cleanText(p.textContent);
                if ((text.includes('facility') || text.includes('lab') || text.includes('library') || text.includes('dorm')) && text.length < 200) {
                    facilities.list.push(text);
                }
            });
        }

        // Remove duplicates and limit
        facilities.list = [...new Set(facilities.list)].slice(0, 12);

        return facilities;
    }

    /**
     * Search knowledge base for relevant information
     */
    search(query, category = null) {
        const results = {
            found: false,
            relevant: [],
            source: [],
            confidence: 0
        };

        const normalizedQuery = query.toLowerCase();

        // Search by category if specified
        if (category && this.cache[category]) {
            const categoryData = this.cache[category];
            results.relevant.push(categoryData);
            results.source.push(category);
            results.found = true;
            return results;
        }

        // Search all cache
        for (const [cacheKey, cacheValue] of Object.entries(this.cache)) {
            if (this.searchObject(cacheValue, normalizedQuery)) {
                results.relevant.push(cacheValue);
                results.source.push(cacheKey);
                results.found = true;
            }
        }

        return results;
    }

    /**
     * Deep search through an object for matching content
     */
    searchObject(obj, query) {
        const queryWords = query.split(/\s+/);
        let matches = 0;

        const traverse = (item) => {
            if (typeof item === 'string') {
                const lowerItem = item.toLowerCase();
                for (const word of queryWords) {
                    if (lowerItem.includes(word)) {
                        matches++;
                    }
                }
            } else if (Array.isArray(item)) {
                item.forEach(traverse);
            } else if (typeof item === 'object' && item !== null) {
                Object.values(item).forEach(traverse);
            }
        };

        traverse(obj);
        return matches > 0;
    }

    /**
     * Get cached data by category
     */
    getByCategory(category) {
        return this.cache[category] || null;
    }

    /**
     * REAL-TIME extraction method - fetches fresh content on each call
     * This ensures the chatbot always has the latest page content
     * Perfect for pages that update frequently (like news, announcements)
     */
    async extractRealTimeContent(pageType) {
        try {
            const pageMap = {
                'news': '../home/index.html',
                'events': '../home/index.html',
                'upcomingEvents': '../home/index.html',
                'staff': '../staff/staff.html',
                'contact': '../contact/contact.html',
                'academics': '../academics/academics.html',
                'admissions': '../admissions/admissions.html',
                'activities': '../activities/activities.html',
                'schoolInfo': '../aboutus/aboutus.html',
                'about': '../aboutus/aboutus.html',
                'facilities': '../home/index.html'
            };

            const path = pageMap[pageType];
            if (!path) return null;

            // Fetch fresh content
            const response = await fetch(path);
            if (!response.ok) return null;

            const html = await response.text();

            // Extract based on page type
            switch (pageType) {
                case 'news':
                    return this.extractNewsContent(html);
                case 'events':
                case 'upcomingEvents':
                    return this.extractUpcomingEvents(html);
                case 'staff':
                    return this.extractStaffInfo(html);
                case 'contact':
                    return this.extractContactInfo(html);
                case 'academics':
                    return this.extractAcademicInfo(html);
                case 'admissions':
                    return this.extractAdmissionInfo(html);
                case 'activities':
                    return this.extractActivitiesInfo(html);
                case 'schoolInfo':
                    return this.extractMissionVisionMottos(html);
                case 'facilities':
                    return this.extractFacilitiesInfo(html);
                case 'about':
                    return this.extractMissionVisionMottos(html);
                default:
                    return null;
            }
        } catch (error) {
            console.warn(`⚠️ Real-time extraction failed for ${pageType}:`, error);
            return null;
        }
    }

    /**
     * Add query to learning database
     * This tracks what users ask to improve future responses
     */
    recordQuery(query, response, category) {
        const queryRecord = {
            query: query.toLowerCase(),
            response: response,
            category: category,
            timestamp: new Date(),
            feedback: null // Will be set if user provides feedback
        };

        this.queryHistory.push(queryRecord);

        // Update learning database
        if (!this.learningDatabase[category]) {
            this.learningDatabase[category] = [];
        }
        this.learningDatabase[category].push(queryRecord);

        // Keep only last 500 queries to manage memory
        if (this.queryHistory.length > 500) {
            this.queryHistory = this.queryHistory.slice(-500);
        }

        console.log(`📝 Recorded query: "${query}" → ${category}`);
    }

    /**
     * Get learned patterns for a category
     * Uses historical queries to understand common questions
     */
    getLearnedPatterns(category) {
        if (!this.learningDatabase[category]) {
            return [];
        }
        return this.learningDatabase[category];
    }

    /**
     * Find similar questions from learning database
     * Helps improve responses based on past interactions
     */
    findSimilarQueries(query, category) {
        const patterns = this.getLearnedPatterns(category);
        if (patterns.length === 0) return [];

        const normalizedQuery = query.toLowerCase();
        const similar = [];

        for (const pattern of patterns) {
            const similarity = this.calculateSimilarity(normalizedQuery, pattern.query);
            if (similarity > 0.6) {
                similar.push({
                    ...pattern,
                    similarity: similarity
                });
            }
        }

        // Sort by similarity and return top 3
        return similar.sort((a, b) => b.similarity - a.similarity).slice(0, 3);
    }

    /**
     * Calculate similarity between two strings (0-1)
     */
    calculateSimilarity(str1, str2) {
        const longer = str1.length > str2.length ? str1 : str2;
        const shorter = str1.length > str2.length ? str2 : str1;
        
        if (longer.length === 0) return 1.0;
        
        const editDistance = this.levenshteinDistance(longer, shorter);
        return (longer.length - editDistance) / longer.length;
    }

    /**
     * Levenshtein distance calculation for similarity
     */
    levenshteinDistance(str1, str2) {
        const len1 = str1.length;
        const len2 = str2.length;
        const matrix = Array(len2 + 1).fill(null).map(() => Array(len1 + 1).fill(0));

        for (let i = 0; i <= len1; i++) matrix[0][i] = i;
        for (let j = 0; j <= len2; j++) matrix[j][0] = j;

        for (let j = 1; j <= len2; j++) {
            for (let i = 1; i <= len1; i++) {
                const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
                matrix[j][i] = Math.min(
                    matrix[j][i - 1] + 1,
                    matrix[j - 1][i] + 1,
                    matrix[j - 1][i - 1] + indicator
                );
            }
        }
        return matrix[len2][len1];
    }

    /**
     * Get learning statistics
     */
    getLearningStats() {
        return {
            totalQueriesRecorded: this.queryHistory.length,
            categories: Object.keys(this.learningDatabase).length,
            categoriesBreakdown: Object.entries(this.learningDatabase).reduce((acc, [cat, queries]) => {
                acc[cat] = queries.length;
                return acc;
            }, {})
        };
    }

    /**
     * Search for a specific teacher or staff member by name
     * NEW: Enables queries like "contact for Mr. Alex" or "get me teacher Jane's contact"
     */
    findTeacherContact(name) {
        // Get current staff directory from cache
        const staffDir = this.cache.staffDirectory || { directory: [] };
        const staff = staffDir.directory || [];
        
        // Normalize search name
        const searchName = name.toLowerCase().trim();
        
        // First try exact or close match
        let matches = staff.filter(s => {
            const fullName = (s.name || '').toLowerCase();
            return fullName.includes(searchName) || searchName.includes(fullName.split(' ')[0]);
        });
        
        // If no match, try first names only
        if (matches.length === 0) {
            matches = staff.filter(s => {
                const firstName = (s.name || '').split(' ')[0].toLowerCase();
                return firstName === searchName || firstName.includes(searchName);
            });
        }
        
        // If still no match, try fuzzy matching
        if (matches.length === 0) {
            matches = staff.filter(s => {
                const distance = this.levenshteinDistance(searchName, (s.name || '').toLowerCase());
                return distance <= 3; // Allow 3 character differences
            });
        }
        
        return matches.length > 0 ? matches[0] : null;
    }

    /**
     * Search for all contacts in a specific department
     * NEW: Enables queries like "give me all contacts in admissions"
     */
    findDepartmentContacts(department) {
        const contactInfo = this.cache.contactInfo || {};
        const depts = contactInfo.departments || {};
        
        const searchDept = department.toLowerCase().trim();
        let foundDept = null;
        
        // Find matching department
        for (let deptName in depts) {
            if (deptName.toLowerCase().includes(searchDept) || searchDept.includes(deptName.toLowerCase())) {
                foundDept = depts[deptName];
                break;
            }
        }
        
        if (foundDept) {
            return {
                department: department,
                contact: foundDept.contact || foundDept,
                found: true
            };
        }
        
        // Return all relevant emails/phones from that department
        const allEmails = (this.cache.contactInfo?.emails || []).filter(e => 
            e.department && e.department.toLowerCase().includes(searchDept)
        );
        const allPhones = (this.cache.contactInfo?.phones || []).filter(p => 
            p.department && p.department.toLowerCase().includes(searchDept)
        );
        
        return {
            department: department,
            emails: allEmails,
            phones: allPhones,
            found: allEmails.length > 0 || allPhones.length > 0
        };
    }

    /**
     * Get all upcoming events
     * NEW: Enables queries like "what events are coming?"
     */
    getUpcomingEvents() {
        if (this.cache.upcomingEvents) {
            return this.cache.upcomingEvents;
        }
        
        // Fallback: try to extract from home page if not cached
        if (this.pageContent.home) {
            return this.extractUpcomingEvents(this.pageContent.home.html);
        }
        
        return { events: [], hasEvents: false, totalEvents: 0 };
    }

    /**
     * Get contact information for a specific person by name
     * NEW: Enables queries like "get me John's contact"
     */
    getPersonContact(personName) {
        const searchName = personName.toLowerCase().trim();
        const contactInfo = this.cache.contactInfo || {};
        
        // Search in emails
        const emailMatches = (contactInfo.emails || []).filter(e =>
            e.recipient && e.recipient.toLowerCase().includes(searchName)
        );
        
        // Search in phones
        const phoneMatches = (contactInfo.phones || []).filter(p =>
            p.recipient && p.recipient.toLowerCase().includes(searchName)
        );
        
        // Search in main contacts
        let mainContact = null;
        if (contactInfo.mainContacts) {
            for (let name in contactInfo.mainContacts) {
                if (name.toLowerCase().includes(searchName)) {
                    mainContact = {
                        name: name,
                        email: contactInfo.mainContacts[name]
                    };
                    break;
                }
            }
        }
        
        if (emailMatches.length > 0 || phoneMatches.length > 0 || mainContact) {
            return {
                person: personName,
                found: true,
                emails: emailMatches,
                phones: phoneMatches,
                mainContact: mainContact
            };
        }
        
        return { person: personName, found: false };
    }

    /**
     * Get a summary/description of a specific page - for "what's on X page" queries
     */
    async getPageSummary(pageType) {
        try {
            const pageMap = {
                'about': { path: '../aboutus/aboutus.html', title: 'About Us' },
                'aboutus': { path: '../aboutus/aboutus.html', title: 'About Us' },
                'staff': { path: '../staff/staff.html', title: 'Staff Directory' },
                'academics': { path: '../academics/academics.html', title: 'Academics' },
                'admissions': { path: '../admissions/admissions.html', title: 'Admissions' },
                'activities': { path: '../activities/activities.html', title: 'Activities' },
                'gallery': { path: '../gallery-page/gallery.html', title: 'Gallery' },
                'contact': { path: '../contact/contact.html', title: 'Contact Us' }
            };

            const pageInfo = pageMap[pageType.toLowerCase()];
            if (!pageInfo) return null;

            const response = await fetch(pageInfo.path);
            if (!response.ok) return null;

            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');

            // Extract key sections and description
            const summary = {
                pageTitle: pageInfo.title,
                description: '',
                keyPoints: [],
                sections: [],
                lastUpdated: new Date()
            };

            // Get main description/intro
            const introElements = doc.querySelectorAll('[class*="intro"], [class*="description"], p:first-of-type, .hero-text, [class*="lead"]');
            for (const el of introElements) {
                const text = this.cleanText(el.textContent);
                if (text.length > 20 && text.length < 500) {
                    summary.description = text;
                    break;
                }
            }

            // Get key sections (headings and their content)
            const headings = doc.querySelectorAll('h1, h2, h3');
            headings.forEach(heading => {
                const text = this.cleanText(heading.textContent);
                if (text && text.length > 0 && text.length < 200) {
                    summary.sections.push(text);
                }
            });

            // Get key points or highlights
            const bullets = doc.querySelectorAll('ul li, ol li, [class*="highlight"], [class*="feature"]');
            bullets.forEach(bullet => {
                const text = this.cleanText(bullet.textContent);
                if (text && text.length > 5 && text.length < 150 && summary.keyPoints.length < 8) {
                    summary.keyPoints.push(text);
                }
            });

            return summary;
        } catch (error) {
            console.warn(`Error getting page summary for ${pageType}:`, error);
            return null;
        }
    }

    /**
     * Extract all pages and identify which one matches best based on user query
     */
    async findBestMatchingPage(query) {
        const lowerQuery = query.toLowerCase();
        
        const pageMap = {
            'about': ['about', 'school info', 'mission', 'vision', 'iganga sda', 'school background'],
            'staff': ['staff', 'teachers', 'administration', 'director', 'principal', 'administrator'],
            'academics': ['academic', 'subjects', 'programs', 'curriculum', 'classes', 'streams'],
            'admissions': ['admission', 'enroll', 'apply', 'admission process', 'registration'],
            'activities': ['activities', 'sports', 'clubs', 'events', 'student activities', 'co-curricular'],
            'contact': ['contact', 'phone', 'email', 'address', 'reach us', 'get in touch'],
            'gallery': ['gallery', 'photos', 'images', 'pictures']
        };

        for (const [page, keywords] of Object.entries(pageMap)) {
            if (keywords.some(keyword => lowerQuery.includes(keyword))) {
                return page;
            }
        }

        return null;
    }

    /**
     * Search for a person by name across all pages
     * Searches staff, academics pages for matching names
     */
    async searchPersonByName(personName) {
        if (!personName) return { found: false };

        const lowerName = personName.toLowerCase();
        
        // SEARCH 1: Staff page
        try {
            const staffHtml = await this.fetchPageContent('../staff/staff.html');
            if (staffHtml) {
                const staffResult = this.findPersonInContent(staffHtml, personName, 'staff');
                if (staffResult && staffResult.found) {
                    return staffResult;
                }
            }
        } catch (e) {
            this.debug(`⚠️ Could not search staff page: ${e.message}`);
        }

        // SEARCH 2: Academics page (for students/top performers)
        try {
            const academicsHtml = await this.fetchPageContent('../academics/academics.html');
            if (academicsHtml) {
                const academicResult = this.findPersonInContent(academicsHtml, personName, 'academics');
                if (academicResult && academicResult.found) {
                    return academicResult;
                }
            }
        } catch (e) {
            this.debug(`⚠️ Could not search academics page: ${e.message}`);
        }

        // SEARCH 3: Contact page
        try {
            const contactHtml = await this.fetchPageContent('../contact/contact.html');
            if (contactHtml) {
                const contactResult = this.findPersonInContent(contactHtml, personName, 'contact');
                if (contactResult && contactResult.found) {
                    return contactResult;
                }
            }
        } catch (e) {
            this.debug(`⚠️ Could not search contact page: ${e.message}`);
        }

        return { found: false, searched: true };
    }

    /**
     * Find a specific person in page content using fuzzy matching
     */
    findPersonInContent(html, personName, pageType) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const lowerName = personName.toLowerCase();

        // Strategy 1: Exact name matching in various elements
        const allText = doc.body.textContent.toLowerCase();
        if (!allText.includes(lowerName)) {
            return { found: false };
        }

        // Strategy 2: Look for structured data (staff cards, tables, etc.)
        const staffElements = doc.querySelectorAll('[class*="staff"], [class*="teacher"], .profile-card, table tr, .card');
        
        for (const element of staffElements) {
            const text = element.textContent;
            if (text.toLowerCase().includes(lowerName)) {
                // Extract all details from this element
                const namePattern = new RegExp(`(${personName}|${personName.split(' ')[0]}\\s+[A-Z][a-z]+)`, 'i');
                const nameMatch = text.match(namePattern);

                if (nameMatch) {
                    return {
                        found: true,
                        name: nameMatch[0],
                        position: this.extractPosition(text),
                        email: this.extractEmail(text),
                        phone: this.extractPhone(text),
                        department: this.extractDepartment(text),
                        qualifications: this.extractQualifications(text),
                        subject: this.extractSubject(text),
                        page: pageType,
                        fullText: text.substring(0, 300)
                    };
                }
            }
        }

        return { found: false };
    }

    /**
     * Extract position/title from text
     */
    extractPosition(text) {
        const titlePattern = /(?:Position|Title|Role|Head|Principal|Teacher|Bursar|Director|Coordinator|Officer):\s*([^\n,]+)|^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+(?:Teacher|Head|Officer|Coordinator)/m;
        const match = text.match(titlePattern);
        return match ? (match[1] || match[2]) : null;
    }

    /**
     * Extract email from text
     */
    extractEmail(text) {
        const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
        const match = text.match(emailPattern);
        return match ? match[0] : null;
    }

    /**
     * Extract phone from text
     */
    extractPhone(text) {
        const phonePattern = /(?:\+256|0)[\d\s\-()]{8,}/;
        const match = text.match(phonePattern);
        return match ? match[0].trim() : null;
    }

    /**
     * Extract department from text
     */
    extractDepartment(text) {
        const deptPattern = /Department|Dept|Office|Section|Faculty:\s*([^,\n]+)/i;
        const match = text.match(deptPattern);
        return match ? match[1] : null;
    }

    /**
     * Extract qualifications from text
     */
    extractQualifications(text) {
        const qualPattern = /Qualified|Degree|Diploma|Certificate|BSc|MSc|Education:|Trained in/i;
        if (qualPattern.test(text)) {
            return text.substring(0, 200);
        }
        return null;
    }

    /**
     * Extract subject from text
     */
    extractSubject(text) {
        const subjects = ['Mathematics', 'English', 'Science', 'Social Studies', 'PE', 'ICT', 'Art', 'Music', 'Business', 'Agriculture'];
        for (const subject of subjects) {
            if (text.toLowerCase().includes(subject.toLowerCase())) {
                return subject;
            }
        }
        return null;
    }

    /**
     * Fetch page content via HTTP
     */
    async fetchPageContent(path) {
        try {
            const response = await fetch(path);
            if (!response.ok) return null;
            return await response.text();
        } catch (e) {
            return null;
        }
    }

    /**
     * Debug logging utility
     */
    debug(message) {
        if (this.debugMode) {
            console.log(message);
        }
    }
}

// Create global instance
const dynamicKnowledgeBase = new DynamicKnowledgeBase();
