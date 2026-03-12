/**
 * Page Data Extractor
 * 
 * Comprehensively extracts information from all pages
 * - Gathers all structured and unstructured data
 * - Handles all page types with specific extractors
 * - Returns complete data structures for response building
 */

class PageDataExtractor {
    constructor() {
        this.extractors = {
            'home': this.extractHomePageData.bind(this),
            'about': this.extractAboutPageData.bind(this),
            'academics': this.extractAcademicsPageData.bind(this),
            'admissions': this.extractAdmissionsPageData.bind(this),
            'activities': this.extractActivitiesPageData.bind(this),
            'staff': this.extractStaffPageData.bind(this),
            'contact': this.extractContactPageData.bind(this),
            'gallery': this.extractGalleryPageData.bind(this)
        };

        this.pageUrls = {
            'home': '/home/index.html',
            'about': '/aboutus/aboutus.html',
            'academics': '/academics/academics.html',
            'admissions': '/admissions/admissions.html',
            'activities': '/activities/activities.html',
            'staff': '/staff/staff.html',
            'contact': '/contact/contact.html',
            'gallery': '/gallery-page/gallery.html'
        };

        this.cache = {};
    }

    /**
     * Extract data from any page
     */
    async extractPageData(pageName) {
        const lowerPage = pageName.toLowerCase();
        
        if (this.extractors[lowerPage]) {
            const extractor = this.extractors[lowerPage];
            return await extractor();
        }

        return {
            page: pageName,
            title: '',
            sections: [],
            summary: '',
            fullContent: '',
            hasData: false
        };
    }

    /**
     * Extract Home Page Data
     */
    async extractHomePageData() {
        try {
            const doc = document;
            return {
                page: 'home',
                title: 'Home',
                sections: [
                    {
                        type: 'welcome',
                        heading: this.getTextContent('.hero h1, .header h1, .welcome h1, .banner h1'),
                        content: this.getTextContent('.hero p, .header p, .welcome p, .banner p, .intro-text'),
                        links: []
                    },
                    {
                        type: 'highlights',
                        heading: 'Highlights',
                        items: this.getMultipleTexts('.highlight, .feature, .home-section, .card'),
                        content: ''
                    },
                    {
                        type: 'news',
                        heading: 'News & Updates',
                        items: this.getMultipleTexts('.news-item, .update, .post, .article-preview'),
                        content: ''
                    },
                    {
                        type: 'about-snippet',
                        heading: 'About Iganga SDA',
                        content: this.getTextContent('.about-snippet, .school-info, .mission-statement'),
                        links: []
                    }
                ],
                summary: this.generatePageSummary('home'),
                fullContent: this.getPageFullText(),
                hasData: true,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting home page:', e);
            return this.getEmptyPageData('home');
        }
    }

    /**
     * Extract About Us Page Data
     */
    async extractAboutPageData() {
        try {
            return {
                page: 'about',
                title: 'About Us',
                sections: [
                    {
                        type: 'school-info',
                        heading: this.getTextContent('h1, .page-title'),
                        content: this.getTextContent('.intro, .school-introduction, .about-intro'),
                        details: {}
                    },
                    {
                        type: 'mission',
                        heading: 'Mission',
                        content: this.getTextContent('.mission, .mission-statement, [data-section="mission"]')
                    },
                    {
                        type: 'vision',
                        heading: 'Vision',
                        content: this.getTextContent('.vision, .vision-statement, [data-section="vision"]')
                    },
                    {
                        type: 'history',
                        heading: 'History',
                        content: this.getTextContent('.history, .background, [data-section="history"]')
                    },
                    {
                        type: 'values',
                        heading: 'Core Values',
                        items: this.getMultipleTexts('.value, .core-value, .principle'),
                        content: ''
                    },
                    {
                        type: 'achievements',
                        heading: 'Achievements',
                        items: this.getMultipleTexts('.achievement, .award, .recognition'),
                        content: ''
                    }
                ],
                summary: this.generatePageSummary('about'),
                fullContent: this.getPageFullText(),
                hasData: true,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting about page:', e);
            return this.getEmptyPageData('about');
        }
    }

    /**
     * Extract Academics Page Data
     */
    async extractAcademicsPageData() {
        try {
            return {
                page: 'academics',
                title: 'Academics',
                sections: [
                    {
                        type: 'overview',
                        heading: 'Academic Programs',
                        content: this.getTextContent('.intro, .academic-intro, [data-section="overview"]')
                    },
                    {
                        type: 'streams',
                        heading: 'Academic Streams',
                        items: this.getMultipleTexts('.stream, .program, .track, .division'),
                        content: ''
                    },
                    {
                        type: 'subjects',
                        heading: 'Subjects Offered',
                        items: this.getMultipleTexts('.subject, [data-subject], .course'),
                        details: this.extractSubjectDetails()
                    },
                    {
                        type: 'curriculum',
                        heading: 'Curriculum',
                        content: this.getTextContent('.curriculum, [data-section="curriculum"]')
                    },
                    {
                        type: 'classes',
                        heading: 'Classes',
                        items: this.getMultipleTexts('.class, .form, .level, .grade'),
                        content: ''
                    },
                    {
                        type: 'best-students',
                        heading: 'Best Students',
                        items: this.getMultipleTexts('.student, .best-student, .top-performer'),
                        content: ''
                    }
                ],
                summary: this.generatePageSummary('academics'),
                fullContent: this.getPageFullText(),
                hasData: true,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting academics page:', e);
            return this.getEmptyPageData('academics');
        }
    }

    /**
     * Extract Admissions Page Data
     */
    async extractAdmissionsPageData() {
        try {
            return {
                page: 'admissions',
                title: 'Admissions',
                sections: [
                    {
                        type: 'overview',
                        heading: 'Admission Information',
                        content: this.getTextContent('.intro, .admission-intro, [data-section="overview"]')
                    },
                    {
                        type: 'requirements',
                        heading: 'Requirements',
                        items: this.getMultipleTexts('.requirement, .criteria, .prerequisite'),
                        content: ''
                    },
                    {
                        type: 'process',
                        heading: 'Application Process',
                        content: this.getTextContent('.process, .steps, [data-section="process"]'),
                        steps: this.extractSteps('.step, .process-step')
                    },
                    {
                        type: 'fees',
                        heading: 'Fees',
                        content: this.getTextContent('.fees, .pricing, [data-section="fees"]'),
                        items: this.getMultipleTexts('.fee-item, .cost, .price')
                    },
                    {
                        type: 'contact',
                        heading: 'Contact Admissions',
                        content: this.getTextContent('.contact-info, [data-section="contact"]'),
                        contact: this.extractContactDetails()
                    }
                ],
                summary: this.generatePageSummary('admissions'),
                fullContent: this.getPageFullText(),
                hasData: true,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting admissions page:', e);
            return this.getEmptyPageData('admissions');
        }
    }

    /**
     * Extract Activities Page Data
     */
    async extractActivitiesPageData() {
        try {
            return {
                page: 'activities',
                title: 'Activities',
                sections: [
                    {
                        type: 'overview',
                        heading: 'School Activities',
                        content: this.getTextContent('.intro, .activities-intro, [data-section="overview"]')
                    },
                    {
                        type: 'sports',
                        heading: 'Sports',
                        items: this.getMultipleTexts('.sport, .game, .team, .athletics'),
                        content: ''
                    },
                    {
                        type: 'clubs',
                        heading: 'Clubs & Societies',
                        items: this.getMultipleTexts('.club, .society, .organization'),
                        content: ''
                    },
                    {
                        type: 'events',
                        heading: 'Events',
                        items: this.getMultipleTexts('.event, .activity-event, .happening'),
                        content: ''
                    },
                    {
                        type: 'competitions',
                        heading: 'Competitions',
                        items: this.getMultipleTexts('.competition, .tournament, .contest'),
                        content: ''
                    }
                ],
                summary: this.generatePageSummary('activities'),
                fullContent: this.getPageFullText(),
                hasData: true,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting activities page:', e);
            return this.getEmptyPageData('activities');
        }
    }

    /**
     * Extract Staff Page Data
     */
    async extractStaffPageData() {
        try {
            return {
                page: 'staff',
                title: 'Staff',
                sections: [
                    {
                        type: 'overview',
                        heading: 'Staff Directory',
                        content: this.getTextContent('.intro, .staff-intro, [data-section="overview"]')
                    },
                    {
                        type: 'administration',
                        heading: 'Administration',
                        items: this.extractStaffMembers('.admin-member, .administrator, [data-role="admin"]'),
                        content: ''
                    },
                    {
                        type: 'teaching-staff',
                        heading: 'Teaching Staff',
                        items: this.extractStaffMembers('.teacher, .tutor, [data-role="teacher"]'),
                        content: ''
                    },
                    {
                        type: 'support-staff',
                        heading: 'Support Staff',
                        items: this.extractStaffMembers('.support-member, [data-role="support"]'),
                        content: ''
                    }
                ],
                summary: this.generatePageSummary('staff'),
                fullContent: this.getPageFullText(),
                hasData: true,
                staffCount: this.getMultipleTexts('.staff-member, .person, [data-staff]').length,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting staff page:', e);
            return this.getEmptyPageData('staff');
        }
    }

    /**
     * Extract Contact Page Data
     */
    async extractContactPageData() {
        try {
            return {
                page: 'contact',
                title: 'Contact',
                sections: [
                    {
                        type: 'location',
                        heading: 'Location',
                        content: this.getTextContent('.location, .address, [data-section="location"]'),
                        address: this.extractAddressDetails()
                    },
                    {
                        type: 'phone',
                        heading: 'Phone Numbers',
                        items: this.getMultipleTexts('.phone, [data-phone], .telephone'),
                        content: ''
                    },
                    {
                        type: 'email',
                        heading: 'Email Addresses',
                        items: this.getMultipleTexts('.email, [data-email], a[href^="mailto:"]'),
                        content: ''
                    },
                    {
                        type: 'hours',
                        heading: 'Office Hours',
                        content: this.getTextContent('.hours, .office-hours, [data-section="hours"]'),
                        items: this.getMultipleTexts('.hour-item, .schedule')
                    },
                    {
                        type: 'contacts',
                        heading: 'Contact Information',
                        items: this.extractContactPeople(),
                        content: ''
                    }
                ],
                summary: this.generatePageSummary('contact'),
                fullContent: this.getPageFullText(),
                hasData: true,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting contact page:', e);
            return this.getEmptyPageData('contact');
        }
    }

    /**
     * Extract Gallery Page Data
     */
    async extractGalleryPageData() {
        try {
            return {
                page: 'gallery',
                title: 'Gallery',
                sections: [
                    {
                        type: 'overview',
                        heading: 'School Gallery',
                        content: this.getTextContent('.intro, .gallery-intro, [data-section="overview"]')
                    },
                    {
                        type: 'categories',
                        heading: 'Categories',
                        items: this.getMultipleTexts('.category, .gallery-category, [data-category]'),
                        content: ''
                    },
                    {
                        type: 'images',
                        heading: 'Images',
                        items: this.extractGalleryImages(),
                        count: this.getMultipleTexts('img[data-gallery], .gallery-item img').length
                    }
                ],
                summary: this.generatePageSummary('gallery'),
                fullContent: this.getPageFullText(),
                hasData: true,
                imageCount: this.getMultipleTexts('img[data-gallery], .gallery-item img').length,
                extractedAt: new Date().toISOString()
            };
        } catch (e) {
            console.error('Error extracting gallery page:', e);
            return this.getEmptyPageData('gallery');
        }
    }

    /**
     * Helper: Get text content from selector
     */
    getTextContent(selector) {
        try {
            if (!selector) return '';
            const elements = document.querySelectorAll(selector);
            const texts = Array.from(elements)
                .map(el => el.textContent?.trim())
                .filter(text => text && text.length > 0);
            return texts[0] || '';
        } catch {
            return '';
        }
    }

    /**
     * Helper: Get multiple text contents
     */
    getMultipleTexts(selector, limit = 10) {
        try {
            if (!selector) return [];
            const elements = document.querySelectorAll(selector);
            return Array.from(elements)
                .map(el => el.textContent?.trim())
                .filter(text => text && text.length > 0)
                .slice(0, limit);
        } catch {
            return [];
        }
    }

    /**
     * Helper: Extract staff members with details
     */
    extractStaffMembers(selector) {
        try {
            const members = [];
            document.querySelectorAll(selector).forEach(el => {
                const name = this.getTextContent('.name, .staff-name, h3, h4', el);
                const position = this.getTextContent('.position, .title, .role', el);
                const department = this.getTextContent('.department, .dept', el);
                const phone = this.getTextContent('.phone, [data-phone]', el);
                const email = this.getTextContent('.email, [data-email]', el);

                if (name) {
                    members.push({
                        name,
                        position: position || '',
                        department: department || '',
                        phone: phone || '',
                        email: email || ''
                    });
                }
            });
            return members;
        } catch {
            return [];
        }
    }

    /**
     * Helper: Extract contact people
     */
    extractContactPeople() {
        try {
            const people = [];
            document.querySelectorAll('.contact-person, [data-contact], .person-contact').forEach(el => {
                const name = this.getTextContent('.name, .contact-name, h4', el);
                const role = this.getTextContent('.role, .position, .title', el);
                const phone = this.getTextContent('.phone, [data-phone]', el);
                const email = this.getTextContent('.email, [data-email]', el);

                if (name) {
                    people.push({ name, role, phone, email });
                }
            });
            return people;
        } catch {
            return [];
        }
    }

    /**
     * Helper: Extract subject details
     */
    extractSubjectDetails() {
        try {
            const subjects = {};
            document.querySelectorAll('[data-subject], .subject').forEach(el => {
                const subjectName = el.textContent?.trim();
                if (subjectName) {
                    subjects[subjectName] = {
                        name: subjectName,
                        description: this.getTextContent('.description, .info', el),
                        teachers: this.getMultipleTexts('.teacher, [data-teacher]', 3)
                    };
                }
            });
            return subjects;
        } catch {
            return {};
        }
    }

    /**
     * Helper: Extract steps
     */
    extractSteps(selector) {
        try {
            const steps = [];
            document.querySelectorAll(selector).forEach((el, index) => {
                steps.push({
                    number: index + 1,
                    description: el.textContent?.trim() || ''
                });
            });
            return steps;
        } catch {
            return [];
        }
    }

    /**
     * Helper: Extract contact details
     */
    extractContactDetails() {
        return {
            phone: this.getMultipleTexts('[data-phone], .phone'),
            email: this.getMultipleTexts('[data-email], .email, a[href^="mailto:"]'),
            address: this.getTextContent('[data-address], .address, .location')
        };
    }

    /**
     * Helper: Extract address details
     */
    extractAddressDetails() {
        return {
            street: this.getTextContent('[data-street], .street'),
            city: this.getTextContent('[data-city], .city'),
            district: this.getTextContent('[data-district], .district'),
            country: this.getTextContent('[data-country], .country'),
            full: this.getTextContent('.full-address, .address')
        };
    }

    /**
     * Helper: Extract gallery images
     */
    extractGalleryImages() {
        try {
            const images = [];
            document.querySelectorAll('img[data-gallery], .gallery-item img').forEach(img => {
                images.push({
                    src: img.src || img.dataset.src,
                    alt: img.alt || '',
                    title: img.title || ''
                });
            });
            return images;
        } catch {
            return [];
        }
    }

    /**
     * Helper: Get full page text
     */
    getPageFullText() {
        try {
            const main = document.querySelector('main, .main, [role="main"]');
            return main?.textContent?.trim() || document.body.textContent?.trim() || '';
        } catch {
            return '';
        }
    }

    /**
     * Helper: Generate page summary
     */
    generatePageSummary(page) {
        const summaries = {
            'home': 'The home page introduces Iganga SDA School, featuring highlights, news, and quick links to main sections.',
            'about': 'Learn about Iganga SDA School, including its mission, vision, history, core values, and achievements.',
            'academics': 'Information about our academic programs, subjects offered, curriculum, and top-performing students.',
            'admissions': 'Everything you need to know about admission requirements, application process, and fees.',
            'activities': 'Explore school activities including sports, clubs, societies, and co-curricular events.',
            'staff': 'Meet our dedicated teaching and administrative staff members.',
            'contact': 'Contact information and directions to reach Iganga SDA School.',
            'gallery': 'Browse photos and images from school events, facilities, and activities.'
        };
        return summaries[page] || `Information about the ${page} page.`;
    }

    /**
     * Get empty page data
     */
    getEmptyPageData(page) {
        return {
            page: page,
            title: '',
            sections: [],
            summary: `Information about ${page} page`,
            fullContent: '',
            hasData: false,
            extractedAt: new Date().toISOString()
        };
    }
}

// Create global instance
const pageDataExtractor = new PageDataExtractor();
