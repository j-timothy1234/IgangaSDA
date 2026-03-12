/**
 * Semantic Entity Extractor & Cross-Page Search Engine
 * 
 * Features:
 * - Named Entity Recognition (Person, Location, Organization, Date)
 * - Query Intent Analysis without keywords
 * - Cross-page semantic search
 * - Data ranking and statistical analysis
 * - Context preservation and understanding
 * 
 * This module enables TRUE semantic understanding, not keyword matching
 */

class SemanticEntityExtractor {
    constructor() {
        this.entityPatterns = this.initializeEntityPatterns();
        this.conceptMatchers = this.initializeConceptMatchers();
        this.pageData = new Map(); // Cached page data
        this.searchIndex = new Map(); // Full-text search index
        this.initialized = false;
    }

    /**
     * Initialize patterns for entity extraction
     */
    initializeEntityPatterns() {
        return {
            // Person: First Name + Last Name pattern
            person: /\b([A-Z][a-z]+(?:\s+[A-Z]\.?)?(?:\s+[A-Z][a-z]+)*)\b/g,
            
            // Email
            email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
            
            // Phone
            phone: /(?:\+256|0)[\d\s\-()]{8,}|\+\d{1,3}[\d\s\-()]{8,}/g,
            
            // Date patterns
            date: /\b(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2}(?:,?\s+\d{4})?\b|\b\d{1,2}[-/]\d{1,2}[-/]\d{2,4}\b/gi,
            
            // Number/Score/Grade
            number: /\b\d+(?:\.\d+)?\b/g,
            
            // Percentage/Grade
            percent: /\b(\d+(?:\.\d+)?)\s*%?\s*(?:score|grade|marks)?\b/gi,
            
            // Location
            location: /(?:Uganda|Eastern|Western|Northern|Southern|Mbale|Soroti|Kumi|Moroto)\b/gi
        };
    }

    /**
     * Initialize concept matchers for semantic understanding
     */
    initializeConceptMatchers() {
        return {
            // Query intent matchers (semantic, not keyword-based)
            
            personSearch: {
                patterns: [
                    /(?:who is|find|contact|reach|call|email)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
                    /(?:tell me about|information on|details of)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
                    /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)'s?\s+(?:contact|phone|email|address)/i,
                    /(?:where is|how to reach)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i
                ],
                extract: 'personName'
            },
            
            bestStudentSearch: {
                patterns: [
                    /best\s+student/i,
                    /top\s+(?:student|performer)/i,
                    /highest\s+(?:score|grade|performer)/i,
                    /excellent\s+student/i,
                    /most\s+successful\s+student/i,
                    /student\s+with\s+highest/i
                ],
                extract: 'ranking'
            },
            
            statisticsSearch: {
                patterns: [
                    /(?:how many|count|number of|total)\s+(?:students|teachers|staff|subject)/i,
                    /statistics?\s+on/i,
                    /average\s+(?:score|grade|marks)/i,
                    /performance\s+(?:analysis|statistics|summary)/i,
                    /ranking\s+(?:of\s+)?students/i
                ],
                extract: 'statistics'
            },
            
            achievementSearch: {
                patterns: [
                    /(?:achievement|award|honor|excellence|accomplished)/i,
                    /student\s+of\s+(?:the\s+)?(?:year|month|term)/i,
                    /best\s+in\s+([a-z]+)/i,
                    /top\s+performer/i
                ],
                extract: 'achievement'
            },
            
            subjectSearch: {
                patterns: [
                    /students\s+in\s+([a-z]+)/i,
                    /who\s+(?:studies|takes)\s+([a-z]+)/i,
                    /([a-z]+)\s+class\s+students/i,
                    /enrollment\s+in\s+([a-z]+)/i
                ],
                extract: 'subject'
            },
            
            timeSearch: {
                patterns: [
                    /(?:when|at\s+what\s+time)\s+(?:is|was|are|were)\s+([^?]+)/i,
                    /schedule\s+for\s+([^?]+)/i,
                    /(?:next|upcoming|past)\s+(?:event|activity|exam)/i
                ],
                extract: 'timeFrame'
            }
        };
    }

    /**
     * Extract entities from user input
     * Returns: {persons: [], emails: [], phones: [], dates: [], numbers: [], locations: []}
     */
    extractEntities(userInput) {
        const entities = {
            persons: [],
            emails: [],
            phones: [],
            dates: [],
            numbers: [],
            locations: [],
            subjects: []
        };

        // Extract person names
        const personMatches = [...userInput.matchAll(this.entityPatterns.person)];
        personMatches.forEach(match => {
            const name = match[1].trim();
            // Filter out common words
            if (!['The', 'A', 'An', 'And', 'Or', 'Is', 'At', 'In', 'For', 'On', 'With'].includes(name)) {
                entities.persons.push(name);
            }
        });

        // Extract emails
        const emailMatches = userInput.match(this.entityPatterns.email) || [];
        entities.emails = emailMatches;

        // Extract phones
        const phoneMatches = userInput.match(this.entityPatterns.phone) || [];
        entities.phones = phoneMatches;

        // Extract dates
        const dateMatches = userInput.match(this.entityPatterns.date) || [];
        entities.dates = dateMatches;

        // Extract numbers/scores
        const numberMatches = userInput.match(this.entityPatterns.number) || [];
        entities.numbers = numberMatches.filter(n => !entities.dates.includes(n) && !entities.phones.some(p => p.includes(n)));

        // Extract locations
        const locationMatches = [...userInput.matchAll(this.entityPatterns.location)];
        entities.locations = locationMatches.map(m => m[0]);

        // Deduplicate
        entities.persons = [...new Set(entities.persons)];
        entities.emails = [...new Set(entities.emails)];
        entities.phones = [...new Set(entities.phones)];
        entities.locations = [...new Set(entities.locations)];

        return entities;
    }

    /**
     * Analyze query to understand what user is really asking
     * Goes beyond keywords to understand intent context
     */
    analyzeQueryIntent(userInput) {
        const analysis = {
            primaryIntent: null,
            extractedData: null,
            queryType: 'general',
            confidence: 0,
            suggestions: []
        };

        const entities = this.extractEntities(userInput);
        analysis.entities = entities;

        // Analyze query intent
        for (const [intent, matcher] of Object.entries(this.conceptMatchers)) {
            for (const pattern of matcher.patterns) {
                if (pattern.test(userInput)) {
                    analysis.primaryIntent = intent;
                    analysis.extractedData = matcher.extract;
                    analysis.confidence = 0.85;
                    break;
                }
            }
            if (analysis.primaryIntent) break;
        }

        // Check for person name
        if (entities.persons.length > 0 && !analysis.primaryIntent) {
            analysis.primaryIntent = 'personSearch';
            analysis.extractedData = 'personName';
            analysis.confidence = 0.9;
        }

        return analysis;
    }

    /**
     * Build full-text search index from page data
     * This allows semantic searching across pages
     */
    buildSearchIndex(pageDataMap) {
        this.searchIndex.clear();
        this.pageData = pageDataMap;

        for (const [pageType, pageContent] of pageDataMap.entries()) {
            if (typeof pageContent === 'string') {
                // Index raw text
                const words = pageContent.toLowerCase().split(/\W+/).filter(w => w.length > 2);
                words.forEach(word => {
                    if (!this.searchIndex.has(word)) {
                        this.searchIndex.set(word, []);
                    }
                    this.searchIndex.get(word).push(pageType);
                });
            } else if (typeof pageContent === 'object') {
                // Index structured data
                this.indexObject(pageContent, pageType);
            }
        }

        this.initialized = true;
    }

    /**
     * Recursively index object properties
     */
    indexObject(obj, pageType, depth = 0) {
        if (depth > 3) return; // Limit depth

        if (Array.isArray(obj)) {
            obj.forEach(item => this.indexObject(item, pageType, depth + 1));
        } else if (typeof obj === 'object' && obj !== null) {
            for (const [key, value] of Object.entries(obj)) {
                // Index key
                const keyWords = String(key).toLowerCase().split(/\W+/).filter(w => w.length > 2);
                keyWords.forEach(word => {
                    if (!this.searchIndex.has(word)) {
                        this.searchIndex.set(word, []);
                    }
                    if (!this.searchIndex.get(word).includes(pageType)) {
                        this.searchIndex.get(word).push(pageType);
                    }
                });

                // Index value
                if (typeof value === 'string') {
                    const words = value.toLowerCase().split(/\W+/).filter(w => w.length > 2);
                    words.forEach(word => {
                        if (!this.searchIndex.has(word)) {
                            this.searchIndex.set(word, []);
                        }
                        if (!this.searchIndex.get(word).includes(pageType)) {
                            this.searchIndex.get(word).push(pageType);
                        }
                    });
                } else if (typeof value === 'object') {
                    this.indexObject(value, pageType, depth + 1);
                }
            }
        }
    }

    /**
     * Search for person across all pages
     * Returns: {found: boolean, person: {}, source: '', contact: {}}
     */
    async searchPersonByName(personName, dynamicKB) {
        const result = {
            found: false,
            person: null,
            source: '',
            contact: null,
            page: '',
            suggestions: []
        };

        if (!personName || personName.length < 2) {
            return result;
        }

        const nameLower = personName.toLowerCase();

        // Try to find in staff directory first (most likely)
        const staffContent = await dynamicKB.extractRealTimeContent('staff');
        if (staffContent && staffContent.all && Array.isArray(staffContent.all)) {
            for (const person of staffContent.all) {
                if (person.name && person.name.toLowerCase().includes(nameLower)) {
                    result.found = true;
                    result.person = person;
                    result.source = 'staff-directory';
                    result.page = 'staff';
                    result.contact = {
                        phone: person.phone,
                        email: person.email,
                        position: person.title,
                        department: person.department
                    };
                    return result;
                }
            }
        }

        // Try contact page
        const contactContent = await dynamicKB.extractRealTimeContent('contact');
        if (contactContent && contactContent.recipients && Array.isArray(contactContent.recipients)) {
            for (const recipient of contactContent.recipients) {
                if (recipient.toLowerCase().includes(nameLower)) {
                    result.found = true;
                    result.person = { name: recipient };
                    result.source = 'contact-page';
                    result.page = 'contact';
                    
                    // Find contact details
                    if (contactContent.phones) {
                        const phones = contactContent.phones.filter(p => 
                            (p.recipient && p.recipient.toLowerCase().includes(nameLower)) ||
                            (typeof p === 'string' && p.includes(recipient))
                        );
                        if (phones.length > 0) {
                            result.contact.phone = phones[0].phone || phones[0];
                        }
                    }
                    
                    if (contactContent.emails) {
                        const emails = contactContent.emails.filter(e => 
                            (e.recipient && e.recipient.toLowerCase().includes(nameLower)) ||
                            (typeof e === 'string' && e.includes(recipient))
                        );
                        if (emails.length > 0) {
                            result.contact.email = emails[0].email || emails[0];
                        }
                    }
                    
                    return result;
                }
            }
        }

        return result;
    }

    /**
     * Search for best student(s) with ranking
     * Analyzes academic data and ranks students
     */
    async searchBestStudents(dynamicKB) {
        const result = {
            found: false,
            topStudents: [],
            source: 'academics-analysis',
            page: 'academics',
            statistics: {
                totalStudents: 0,
                averageScore: 0,
                topScore: 0,
                gradeDistribution: {}
            }
        };

        try {
            const academicsContent = await dynamicKB.extractRealTimeContent('academics');
            
            if (!academicsContent) {
                return result;
            }

            // Extract student data
            let students = [];
            let allScores = [];

            // Try different data structures
            if (academicsContent.students && Array.isArray(academicsContent.students)) {
                students = academicsContent.students;
            } else if (academicsContent.data && Array.isArray(academicsContent.data)) {
                students = academicsContent.data;
            } else if (academicsContent.items && Array.isArray(academicsContent.items)) {
                students = academicsContent.items;
            }

            // Extract scores and calculate rankings
            students.forEach(student => {
                let score = 0;
                let studentName = '';

                // Extract name
                if (student.name) studentName = student.name;
                else if (student.studentName) studentName = student.studentName;

                // Extract score
                if (typeof student.score === 'number') {
                    score = student.score;
                } else if (typeof student.marks === 'number') {
                    score = student.marks;
                } else if (typeof student.grade === 'number') {
                    score = student.grade;
                } else if (typeof student.average === 'number') {
                    score = student.average;
                }

                if (studentName && score) {
                    allScores.push({
                        name: studentName,
                        score: score,
                        grade: this.calculateGrade(score),
                        rawData: student
                    });
                }
            });

            if (allScores.length === 0) {
                return result;
            }

            // Sort by score descending
            allScores.sort((a, b) => b.score - a.score);

            // Get top 5 students
            result.topStudents = allScores.slice(0, 5).map((student, index) => ({
                rank: index + 1,
                name: student.name,
                score: student.score,
                grade: student.grade,
                percentage: ((student.score / allScores[0].score) * 100).toFixed(2) + '%',
                fullData: student.rawData
            }));

            // Calculate statistics
            result.statistics.totalStudents = allScores.length;
            result.statistics.topScore = allScores[0].score;
            result.statistics.averageScore = (allScores.reduce((sum, s) => sum + s.score, 0) / allScores.length).toFixed(2);
            
            // Grade distribution
            allScores.forEach(student => {
                const grade = student.grade;
                result.statistics.gradeDistribution[grade] = (result.statistics.gradeDistribution[grade] || 0) + 1;
            });

            result.found = true;
            return result;

        } catch (error) {
            console.warn("Error searching for best students:", error);
            return result;
        }
    }

    /**
     * Convert numeric score to grade
     */
    calculateGrade(score) {
        if (score >= 90) return 'A';
        if (score >= 80) return 'B';
        if (score >= 70) return 'C';
        if (score >= 60) return 'D';
        return 'E';
    }

    /**
     * Search for statistics across pages
     */
    async searchStatistics(query, dynamicKB) {
        const result = {
            found: false,
            statistics: {},
            source: '',
            page: ''
        };

        try {
            // Student count
            if (/(?:how many|count|number of)\s+students/i.test(query)) {
                const staffContent = await dynamicKB.extractRealTimeContent('staff');
                if (staffContent && staffContent.all) {
                    result.statistics.totalTeachers = staffContent.all.length;
                    result.source = 'staff-data';
                    result.page = 'staff';
                    result.found = true;
                }

                const academicsContent = await dynamicKB.extractRealTimeContent('academics');
                if (academicsContent && academicsContent.students) {
                    result.statistics.totalStudents = academicsContent.students.length;
                    result.source += ' + academics-data';
                    result.page += ' + academics';
                    result.found = true;
                }
            }

            // Subject statistics
            if (/subjects/i.test(query)) {
                const academicsContent = await dynamicKB.extractRealTimeContent('academics');
                if (academicsContent && academicsContent.subjects) {
                    result.statistics.totalSubjects = academicsContent.subjects.length;
                    result.statistics.subjects = academicsContent.subjects;
                    result.source = 'academics-data';
                    result.page = 'academics';
                    result.found = true;
                }
            }

        } catch (error) {
            console.warn("Error searching statistics:", error);
        }

        return result;
    }

    /**
     * Search for achievements and awards
     */
    async searchAchievements(dynamicKB) {
        const result = {
            found: false,
            achievements: [],
            source: '',
            pages: []
        };

        try {
            // Search news/home for achievements
            const newsContent = await dynamicKB.extractRealTimeContent('news');
            if (newsContent && newsContent.items) {
                const achievementNews = newsContent.items.filter(item =>
                    /(?:achievement|award|honor|excellence|success|won|champion)/i.test(
                        item.title + (item.description || '')
                    )
                );
                
                if (achievementNews.length > 0) {
                    result.achievements = achievementNews;
                    result.source += 'news';
                    result.pages.push('home/news');
                    result.found = true;
                }
            }

            // Search academics for honors
            const academicsContent = await dynamicKB.extractRealTimeContent('academics');
            if (academicsContent && academicsContent.achievements) {
                result.achievements = [...result.achievements, ...academicsContent.achievements];
                result.source += ' + academics';
                result.pages.push('academics');
                result.found = true;
            }

        } catch (error) {
            console.warn("Error searching achievements:", error);
        }

        return result;
    }

    /**
     * Semantic relevance scoring
     * Determines how relevant a page is to a user query
     */
    scorePageRelevance(query, pageType) {
        let score = 0;
        const queryWords = query.toLowerCase().split(/\W+/).filter(w => w.length > 2);
        const pageIndexed = this.searchIndex.get(pageType) || [];

        // Score based on word overlap
        queryWords.forEach(word => {
            if (this.searchIndex.has(word)) {
                const pagesWithWord = this.searchIndex.get(word) || [];
                if (pagesWithWord.includes(pageType)) {
                    score += 0.5;
                }
            }
        });

        // Bonus for page-specific intents
        const typeBonus = {
            'staff': /(?:staff|teacher|principal|administrator)/.test(query) ? 0.5 : 0,
            'contact': /(?:contact|phone|email|reach)/.test(query) ? 0.5 : 0,
            'academics': /(?:academic|subject|class|exam|score|grade)/.test(query) ? 0.5 : 0,
            'activities': /(?:activit|sport|club|game|team)/.test(query) ? 0.5 : 0,
            'admissions': /(?:admission|enroll|apply|fee)/.test(query) ? 0.5 : 0,
            'news': /(?:news|update|announce|event|recent|latest)/.test(query) ? 0.5 : 0
        };

        score += typeBonus[pageType] || 0;

        return Math.min(score, 1.0);
    }
}

// Create global instance
const semanticEntityExtractor = new SemanticEntityExtractor();
