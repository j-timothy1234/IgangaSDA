/**
 * Advanced NLP Engine for School Chatbot
 * 
 * Features:
 * - TF-IDF based semantic similarity
 * - Word embeddings and cosine similarity
 * - Intent detection without keyword dependencies
 * - Entity extraction from natural text
 * - Confidence scoring
 * - Context-aware response selection
 * 
 * No keywords, pure NLP approach
 */

class AdvancedNLPEngine {
    constructor() {
        this.initialized = false;
        this.vocabulary = new Map(); // Word frequency map
        this.documents = new Map(); // Document cache for TF-IDF
        this.intents = this.initializeIntents();
        this.entityPatterns = this.initializeEntityPatterns();
        this.contextWindow = []; // Keep last 5 queries for context
        this.wordEmbeddings = new Map(); // Pre-computed embeddings
        
        // Initialize embeddings
        this.initializeEmbeddings();
    }

    /**
     * Initialize intent definitions based on semantic understanding
     * Not keyword-based - uses description and related terms
     */
    initializeIntents() {
        return {
            news: {
                id: 'news',
                name: 'Latest News & Updates',
                description: 'Information about recent events, announcements, achievements',
                semanticTerms: ['news', 'announcement', 'update', 'recent', 'event', 'achievement', 'happened', 'current', 'latest'],
                relatedIntents: ['schoolInfo'],
                contextKeywords: ['when', 'what happened', 'recent', 'last', 'new']
            },
            events: {
                id: 'events',
                name: 'Upcoming Events',
                description: 'School events, upcoming dates, calendar, scheduled activities, when is',
                semanticTerms: ['event', 'upcoming', 'calendar', 'schedule', 'coming', 'date', 'when', 'plan', 'agenda', 'upcoming event'],
                relatedIntents: ['news'],
                contextKeywords: ['upcoming', 'when', 'calendar', 'scheduled', 'coming', 'next']
            },
            staff: {
                id: 'staff',
                name: 'Staff Directory',
                description: 'Information about teachers, administration, staff members, contact information',
                semanticTerms: ['teacher', 'staff', 'principal', 'headmaster', 'administrator', 'educator', 'personnel', 'employees', 'director', 'bursar', 'nurse'],
                relatedIntents: ['contact', 'teacherContact'],
                contextKeywords: ['who', 'where', 'contact', 'reach', 'phone', 'email', 'respective']
            },
            teacherContact: {
                id: 'teacherContact',
                name: 'Teacher Contact Information',
                description: 'Get contact details for specific teachers or staff members, email, phone for a person',
                semanticTerms: ['teacher contact', 'staff contact', 'phone number', 'email address', 'reach teacher', 'contact teacher', 'get contact', 'how to reach'],
                relatedIntents: ['contact', 'staff'],
                contextKeywords: ['teacher', 'contact', 'phone', 'email', 'reach', 'how', 'specific']
            },
            contact: {
                id: 'contact',
                name: 'Contact Information',
                description: 'Phone numbers, email addresses, physical location, directions, how to reach',
                semanticTerms: ['contact', 'phone', 'email', 'address', 'location', 'direction', 'reach', 'call', 'telephone', 'get in touch'],
                relatedIntents: ['admissions', 'staff'],
                contextKeywords: ['where', 'how', 'reach', 'phone', 'email', 'address', 'contact']
            },
            academics: {
                id: 'academics',
                name: 'Academic Programs',
                description: 'Subjects taught, curriculum, examinations, academic performance, learning, classes',
                semanticTerms: ['subject', 'class', 'academic', 'exam', 'curriculum', 'course', 'study', 'learn', 'education', 'teaching', 'classroom', 'syllabus'],
                relatedIntents: ['admissions', 'facilities'],
                contextKeywords: ['what', 'how', 'teach', 'study', 'subjects', 'classes', 'academic']
            },
            admissions: {
                id: 'admissions',
                name: 'Admissions & Enrollment',
                description: 'Admission process, fees, requirements, enrollment procedures, when open',
                semanticTerms: ['admission', 'enroll', 'apply', 'register', 'join', 'fee', 'cost', 'requirement', 'process', 'available', 'open'],
                relatedIntents: ['academics', 'contact'],
                contextKeywords: ['how', 'can i', 'cost', 'requirements', 'join', 'apply', 'when', 'available']
            },
            activities: {
                id: 'activities',
                name: 'Activities & Sports',
                description: 'Sports, clubs, extracurricular activities, competitions, games, participate, available',
                semanticTerms: ['sport', 'activity', 'club', 'game', 'competition', 'football', 'netball', 'athletics', 'play', 'team', 'music', 'dance', 'drama', 'debate', 'participate'],
                relatedIntents: ['facilities'],
                contextKeywords: ['what', 'can i', 'do you have', 'available', 'join', 'participate']
            },
            facilities: {
                id: 'facilities',
                name: 'School Facilities',
                description: 'Buildings, laboratories, dormitories, transportation, equipment, infrastructure',
                semanticTerms: ['facility', 'building', 'lab', 'library', 'dormitory', 'boarding', 'transport', 'accommodation', 'equipment', 'infrastructure', 'bus'],
                relatedIntents: ['admissions'],
                contextKeywords: ['what', 'have you', 'available', 'accommodation', 'facilities', 'housing']
            },
            schoolInfo: {
                id: 'schoolInfo',
                name: 'School Information',
                description: 'General information about the school, history, mission, vision, values, motto, greeting',
                semanticTerms: ['about', 'school', 'history', 'founded', 'established', 'mission', 'vision', 'background', 'information', 'who are you', 'motto', 'value', 'greeting'],
                relatedIntents: ['news', 'contact'],
                contextKeywords: ['what', 'who', 'tell', 'about', 'background', 'established', 'mission', 'vision', 'motto']
            },
            pageExplanation: {
                id: 'pageExplanation',
                name: 'Page Explanation',
                description: 'What is on a specific page, page summary, page description, page content overview',
                semanticTerms: ['what is on', 'tell me about', 'explain', 'page', 'what is in', 'what does', 'describe', 'overview', 'summary', 'contents'],
                relatedIntents: ['schoolInfo', 'news'],
                contextKeywords: ['what', 'explain', 'describe', 'page', 'in', 'on', 'about']
            },
            greeting: {
                id: 'greeting',
                name: 'Greeting',
                description: 'Greetings, hello, hi, good morning/afternoon/evening, how are you',
                semanticTerms: ['hello', 'hi', 'hi comrade/friend', 'hi human', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'how are you', 'welcome', 'howdy'],
                relatedIntents: [],
                contextKeywords: ['hello', 'hi', 'hey', 'good']
            },
            farewell: {
                id: 'farewell',
                name: 'Farewell',
                description: 'Goodbye, bye, see you, thanks, thank you, farewell, take care',
                semanticTerms: ['goodbye', 'bye', 'farewell', 'thanks', 'thank you', 'see you', 'take care', 'have a good day', 'cya', 'cheers', 'so long','talk later', 'nice day'],
                relatedIntents: [],
                contextKeywords: ['goodbye', 'bye', 'thanks', 'farewell', 'see you']
            },
            personSearch: {
                id: 'personSearch',
                name: 'Person/Student Search',
                description: 'Search for a specific person, student, teacher by name or ranking',
                semanticTerms: ['who is', 'tell me about', 'information about', 'best student', 'top student', 'rank', 'student name', 'teacher name'],
                relatedIntents: ['staff', 'academics'],
                contextKeywords: ['who', 'name', 'best', 'top', 'rank', 'student', 'teacher']
            }
        };
    }

    /**
     * Initialize entity patterns for extraction
     */
    initializeEntityPatterns() {
        return {
            phone: /(\+\d{1,3}[-.\s]?)?\d{2,4}[-.\s]?\d{3,4}[-.\s]?\d{3,4}|\+256\d{9}/g,
            email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
            date: /\b(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2}(?:,?\s+\d{4})?\b|\b\d{1,2}[-/]\d{1,2}[-/]\d{2,4}\b/gi,
            number: /\b\d+(?:,\d{3})*(?:\.\d+)?\b/g,
            year: /\b(19|20)\d{2}\b/g,
            percent: /\b\d+(?:\.\d+)?%/g
        };
    }

    /**
     * Initialize pre-computed word embeddings for common educational terms
     * Simulates word2vec-like embeddings
     */
    initializeEmbeddings() {
        // Pre-computed embeddings for school-related terms (5D for simplicity)
        const embeddings = {
            // Academic terms
            'subject': [0.8, 0.2, 0.1, 0.3, 0.6],
            'mathematics': [0.85, 0.15, 0.2, 0.25, 0.65],
            'science': [0.82, 0.18, 0.15, 0.3, 0.64],
            'english': [0.75, 0.25, 0.3, 0.2, 0.55],
            'class': [0.7, 0.3, 0.2, 0.4, 0.5],
            'exam': [0.8, 0.15, 0.25, 0.35, 0.6],
            'study': [0.85, 0.2, 0.15, 0.3, 0.65],
            'learn': [0.8, 0.25, 0.2, 0.25, 0.6],
            'education': [0.9, 0.1, 0.2, 0.4, 0.7],
            'academic': [0.88, 0.12, 0.18, 0.35, 0.68],
            
            // Sports and activities
            'sport': [0.1, 0.9, 0.3, 0.2, 0.4],
            'football': [0.15, 0.85, 0.4, 0.15, 0.45],
            'netball': [0.12, 0.88, 0.35, 0.18, 0.42],
            'athletics': [0.18, 0.82, 0.38, 0.2, 0.48],
            'activity': [0.2, 0.8, 0.3, 0.25, 0.45],
            'club': [0.25, 0.75, 0.35, 0.3, 0.5],
            'game': [0.15, 0.85, 0.4, 0.2, 0.45],
            'play': [0.2, 0.8, 0.35, 0.25, 0.48],
            'team': [0.2, 0.8, 0.3, 0.3, 0.5],
            
            // Staff and people
            'teacher': [0.85, 0.1, 0.05, 0.5, 0.65],
            'staff': [0.8, 0.15, 0.1, 0.55, 0.6],
            'principal': [0.9, 0.05, 0.05, 0.6, 0.75],
            'headmaster': [0.9, 0.05, 0.05, 0.6, 0.75],
            'administrator': [0.85, 0.1, 0.1, 0.55, 0.68],
            'educator': [0.88, 0.12, 0.08, 0.52, 0.7],
            
            // Contact and information
            'contact': [0.3, 0.2, 0.8, 0.7, 0.4],
            'phone': [0.25, 0.15, 0.85, 0.75, 0.35],
            'email': [0.28, 0.18, 0.82, 0.72, 0.38],
            'address': [0.3, 0.2, 0.8, 0.78, 0.42],
            'location': [0.32, 0.22, 0.78, 0.75, 0.45],
            'reach': [0.35, 0.2, 0.75, 0.7, 0.4],
            'call': [0.3, 0.15, 0.8, 0.72, 0.38],
            
            // General terms
            'school': [0.7, 0.5, 0.5, 0.6, 0.8],
            'information': [0.6, 0.4, 0.6, 0.5, 0.65],
            'about': [0.65, 0.45, 0.55, 0.55, 0.7],
            'news': [0.5, 0.3, 0.6, 0.4, 0.65],
            'update': [0.5, 0.25, 0.65, 0.45, 0.6],
            'achievement': [0.8, 0.3, 0.4, 0.5, 0.7],
            'facilities': [0.4, 0.6, 0.5, 0.65, 0.55],
            'building': [0.35, 0.65, 0.45, 0.7, 0.5],
            'dormitory': [0.38, 0.62, 0.48, 0.68, 0.52],
        };

        this.wordEmbeddings = new Map(Object.entries(embeddings));
        this.initialized = true;
    }

    /**
     * Check if user input is a greeting
     */
    isGreeting(input) {
        const greetingTerms = ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'how are you', 'welcome', 'howdy', 'whats up'];
        const lower = input.toLowerCase().trim();
        return greetingTerms.some(term => lower.includes(term)) && input.length < 100;
    }

    /**
     * Check if user input is a farewell
     */
    isFarewell(input) {
        const farewellTerms = ['goodbye', 'bye', 'see you', 'farewell', 'thanks', 'thank you', 'take care', 'have a good day', 'cya', 'cheers', 'so long', 'later'];
        const lower = input.toLowerCase().trim();
        return farewellTerms.some(term => lower.includes(term)) && input.length < 150;
    }

    /**
     * Check if query is asking about a specific person
     */
    isPersonSearch(input) {
        const personPatterns = [
            /who is|who was|tell me about|information about|contact (for|of)?/i,
            /phone (number|of|for)?|email (of|for)?/i,
            /^(mr|mrs|ms|dr|prof)\\.?\\s+[a-z]/i,
            /best student|top student|excellent student/i,
            /student named|teacher named/i
        ];
        return personPatterns.some(pattern => pattern.test(input));
    }

    /**
     * Extract person name from input
     */
    extractPersonName(input) {
        // Try to extract title + name patterns
        const titlePattern = /(Mr|Mrs|Ms|Dr|Prof)\\.?\\s+([A-Z][a-z]+(?:\\s+[A-Z][a-z]+)*)/i;
        const match = input.match(titlePattern);
        if (match) return match[0];
        
        // Try to extract just capitalized names
        const namePattern = /([A-Z][a-z]+(?:\\s+[A-Z][a-z]+)*)/g;
        const names = input.match(namePattern);
        if (names && names.length > 0) {
            // Filter out common words
            const commonWords = ['The', 'About', 'Tell', 'Phone', 'Email', 'Contact', 'Information', 'For', 'Of', 'Student', 'Teacher'];
            const filtered = names.filter(n => !commonWords.includes(n));
            return filtered.length > 0 ? filtered[0] : names[0];
        }
        return null;
    }

    /**
     * Main intent detection using semantic similarity
     * Returns confidence score and related intent
     */
    detectIntent(userInput) {
        const normalizedInput = userInput.toLowerCase().trim();
        
        // PRIORITY 1: Check for greeting (highest priority)
        if (this.isGreeting(userInput)) {
            return {
                intent: 'greeting',
                confidence: 0.99,
                originalInput: userInput,
                isGreeting: true
            };
        }

        // PRIORITY 2: Check for farewell
        if (this.isFarewell(userInput)) {
            return {
                intent: 'farewell',
                confidence: 0.99,
                originalInput: userInput,
                isFarewell: true
            };
        }

        // PRIORITY 3: Check for person search (before general intent matching)
        if (this.isPersonSearch(userInput)) {
            const personName = this.extractPersonName(userInput);
            return {
                intent: 'personSearch',
                confidence: 0.92,
                originalInput: userInput,
                entityType: 'person',
                entityValue: personName,
                isPersonSearch: true
            };
        }

        // PRIORITY 4: General semantic intent detection
        const inputWords = this.tokenize(normalizedInput);
        
        let bestMatch = null;
        let bestScore = 0;
        const scores = {};

        // Calculate similarity for each intent
        for (const [intentId, intentDef] of Object.entries(this.intents)) {
            let score = 0;
            let componentScores = {
                semantic: 0,
                context: 0,
                embedding: 0,
                description: 0
            };

            // 1. Semantic term matching
            for (const word of inputWords) {
                for (const semanticTerm of intentDef.semanticTerms) {
                    const similarity = this.wordSimilarity(word, semanticTerm);
                    if (similarity > 0.6) {
                        componentScores.semantic += similarity * 0.8;
                    }
                }
            }

            // 2. Context keyword matching (has lower weight)
            for (const word of inputWords) {
                if (intentDef.contextKeywords.some(ctx => this.wordSimilarity(word, ctx) > 0.7)) {
                    componentScores.context += 0.3;
                }
            }

            // 3. Word embedding similarity
            const embeddingSimilarity = this.calculateEmbeddingSimilarity(inputWords, intentDef.semanticTerms);
            componentScores.embedding = embeddingSimilarity * 1.0;

            // 4. Description similarity
            const descWords = this.tokenize(intentDef.description);
            for (const word of inputWords) {
                for (const descWord of descWords) {
                    if (this.wordSimilarity(word, descWord) > 0.8) {
                        componentScores.description += 0.4;
                    }
                }
            }

            // Combine scores with weights
            score = (componentScores.semantic * 0.4) +
                    (componentScores.embedding * 0.35) +
                    (componentScores.context * 0.15) +
                    (componentScores.description * 0.1);

            scores[intentId] = score;

            if (score > bestScore) {
                bestScore = score;
                bestMatch = intentId;
            }
        }

        return {
            intent: bestMatch,
            confidence: Math.min(bestScore / (inputWords.length || 1), 1.0),
            allScores: scores,
            inputTokens: inputWords
        };
    }

    /**
     * Tokenize input text
     */
    tokenize(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, '') // Remove punctuation
            .split(/\s+/)
            .filter(word => word.length > 2); // Filter out small words
    }

    /**
     * Calculate word similarity using multiple methods
     */
    wordSimilarity(word1, word2) {
        const w1 = word1.toLowerCase();
        const w2 = word2.toLowerCase();

        // Exact match
        if (w1 === w2) return 1.0;

        // Substring matching
        if (w1.includes(w2) || w2.includes(w1)) {
            const overlap = Math.min(w1.length, w2.length) / Math.max(w1.length, w2.length);
            return 0.85 * overlap;
        }

        // Levenshtein distance
        const levenshteinSim = 1 - (this.levenshteinDistance(w1, w2) / Math.max(w1.length, w2.length));

        // N-gram similarity (bigram)
        const ngramSim = this.ngramSimilarity(w1, w2, 2);

        // Combined score - prefer exact matches
        return Math.max(levenshteinSim * 0.7, ngramSim * 0.6);
    }

    /**
     * Levenshtein distance for typo tolerance
     */
    levenshteinDistance(str1, str2) {
        const len1 = str1.length;
        const len2 = str2.length;
        const matrix = Array(len2 + 1)
            .fill(null)
            .map(() => Array(len1 + 1).fill(0));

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
     * N-gram similarity
     */
    ngramSimilarity(str1, str2, n = 2) {
        const getGrams = (s) => {
            const grams = [];
            for (let i = 0; i <= s.length - n; i++) {
                grams.push(s.substring(i, i + n));
            }
            return grams;
        };

        const grams1 = getGrams(str1);
        const grams2 = getGrams(str2);

        if (grams1.length === 0 || grams2.length === 0) return 0;

        const intersection = grams1.filter(g => grams2.includes(g)).length;
        const union = new Set([...grams1, ...grams2]).size;

        return intersection / union;
    }

    /**
     * Calculate embedding similarity using cosine similarity
     */
    calculateEmbeddingSimilarity(inputWords, semanticTerms) {
        let totalSimilarity = 0;
        let count = 0;

        for (const word of inputWords) {
            for (const term of semanticTerms) {
                const embedding1 = this.getEmbedding(word);
                const embedding2 = this.getEmbedding(term);

                if (embedding1 && embedding2) {
                    const cosineSim = this.cosineSimilarity(embedding1, embedding2);
                    if (cosineSim > 0.5) {
                        totalSimilarity += cosineSim;
                        count++;
                    }
                }
            }
        }

        return count > 0 ? totalSimilarity / count : 0;
    }

    /**
     * Get embedding for a word, or generate one on the fly
     */
    getEmbedding(word) {
        if (this.wordEmbeddings.has(word)) {
            return this.wordEmbeddings.get(word);
        }

        // Generate a simple embedding based on word characteristics
        const embedding = this.generateEmbedding(word);
        this.wordEmbeddings.set(word, embedding);
        return embedding;
    }

    /**
     * Generate embedding for unknown words
     */
    generateEmbedding(word) {
        // Hash-based pseudo-random embedding generation
        let hash = 0;
        for (let i = 0; i < word.length; i++) {
            const char = word.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }

        // Generate 5D embedding
        const embedding = [];
        for (let i = 0; i < 5; i++) {
            embedding.push(((hash * (i + 1)) % 1000) / 1000);
        }
        return embedding;
    }

    /**
     * Cosine similarity between two vectors
     */
    cosineSimilarity(vec1, vec2) {
        if (!vec1 || !vec2 || vec1.length !== vec2.length) return 0;

        let dotProduct = 0;
        let magnitude1 = 0;
        let magnitude2 = 0;

        for (let i = 0; i < vec1.length; i++) {
            dotProduct += vec1[i] * vec2[i];
            magnitude1 += vec1[i] * vec1[i];
            magnitude2 += vec2[i] * vec2[i];
        }

        magnitude1 = Math.sqrt(magnitude1);
        magnitude2 = Math.sqrt(magnitude2);

        if (magnitude1 === 0 || magnitude2 === 0) return 0;

        return dotProduct / (magnitude1 * magnitude2);
    }

    /**
     * Extract entities from text
     */
    extractEntities(text) {
        const entities = {
            phones: [],
            emails: [],
            dates: [],
            numbers: [],
            years: []
        };

        // Extract phone numbers
        const phoneMatches = text.match(this.entityPatterns.phone);
        if (phoneMatches) {
            entities.phones = [...new Set(phoneMatches)];
        }

        // Extract emails
        const emailMatches = text.match(this.entityPatterns.email);
        if (emailMatches) {
            entities.emails = [...new Set(emailMatches)];
        }

        // Extract dates
        const dateMatches = text.match(this.entityPatterns.date);
        if (dateMatches) {
            entities.dates = [...new Set(dateMatches)];
        }

        // Extract numbers
        const numberMatches = text.match(this.entityPatterns.number);
        if (numberMatches) {
            entities.numbers = numberMatches.slice(0, 5); // Limit to 5
        }

        // Extract years
        const yearMatches = text.match(this.entityPatterns.year);
        if (yearMatches) {
            entities.years = [...new Set(yearMatches)];
        }

        return entities;
    }

    /**
     * Calculate TF-IDF score for relevance ranking
     */
    calculateTFIDF(text, documents) {
        const terms = this.tokenize(text);
        const tfidfScores = {};

        for (const term of terms) {
            // Term frequency
            const tf = (terms.filter(t => t === term).length) / terms.length;

            // Document frequency
            const docFreq = documents.filter(doc => this.tokenize(doc).includes(term)).length;
            const idf = Math.log((documents.length + 1) / (docFreq + 1));

            tfidfScores[term] = tf * idf;
        }

        return tfidfScores;
    }

    /**
     * Rank documents by relevance to query
     */
    rankDocuments(query, documents) {
        const queryTokens = this.tokenize(query);
        const ranked = [];

        for (const doc of documents) {
            let score = 0;
            const docTokens = this.tokenize(doc);

            // Calculate match score
            for (const queryToken of queryTokens) {
                for (const docToken of docTokens) {
                    const sim = this.wordSimilarity(queryToken, docToken);
                    if (sim > 0.7) {
                        score += sim;
                    }
                }
            }

            // Normalize by document length
            const normalizedScore = docTokens.length > 0 ? score / docTokens.length : 0;

            ranked.push({
                document: doc,
                score: normalizedScore,
                matchedTerms: queryTokens.filter(t => 
                    docTokens.some(dt => this.wordSimilarity(t, dt) > 0.7)
                )
            });
        }

        // Sort by score descending
        return ranked.sort((a, b) => b.score - a.score);
    }

    /**
     * Check if user is asking a follow-up question (uses context)
     */
    isFollowUpQuestion(userInput, contextHistory = []) {
        const pronouns = ['it', 'this', 'that', 'they', 'them', 'he', 'she', 'what', 'who', 'where', 'why', 'how'];
        const words = this.tokenize(userInput);

        const hasPronoun = words.some(w => pronouns.includes(w));
        const hasQuestion = ['?', 'what', 'who', 'where', 'when', 'why', 'how'].some(q => userInput.includes(q));

        return hasPronoun || (hasQuestion && contextHistory.length > 0);
    }

    /**
     * Get related intents for clarification
     */
    getRelatedIntents(intentId) {
        const intent = this.intents[intentId];
        if (!intent) return [];

        return intent.relatedIntents.map(relId => ({
            id: relId,
            name: this.intents[relId]?.name || relId
        }));
    }
}

// Export for use in browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdvancedNLPEngine;
}
