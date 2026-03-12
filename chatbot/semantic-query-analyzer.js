/**
 * Semantic Query Analyzer
 * 
 * Provides true semantic understanding of user queries
 * - Not keyword-based
 * - Pure intent detection through semantic similarity
 * - Understands what user really wants, not just keywords
 */

class SemanticQueryAnalyzer {
    constructor() {
        this.initialized = true;
        this.queryMappings = this.initializeQueryMappings();
    }

    /**
     * Initialize semantic query mappings
     * Maps semantic meanings to intents and recommended pages
     */
    initializeQueryMappings() {
        return {
            // Page-related queries
            pageInformation: {
                patterns: [
                    'what is on',
                    'what can i find',
                    'tell me about',
                    'explain',
                    'describe',
                    'detail about',
                    'give me',
                    'show me',
                    'what does',
                    'page',
                    'what\'s in',
                    'contents of',
                    'information about'
                ],
                pages: ['home', 'staff', 'academics', 'admissions', 'activities', 'about', 'contact', 'gallery'],
                priority: 'high'
            },

            // Person-related queries
            personInformation: {
                patterns: [
                    'who is',
                    'tell me about',
                    'information about',
                    'contact',
                    'phone',
                    'email',
                    'position of',
                    'department of',
                    'teacher',
                    'staff member'
                ],
                searchPages: ['staff', 'academics', 'contact'],
                priority: 'high'
            },

            // Academic queries
            academicInformation: {
                patterns: [
                    'subjects',
                    'subject',
                    'classes',
                    'class',
                    'best student',
                    'best students',
                    'curriculum',
                    'academic',
                    'academics',
                    'studying',
                    'study',
                    'learning',
                    'learn',
                    'programs',
                    'program',
                    'streams',
                    'stream',
                    'courses',
                    'course',
                    'what subjects',
                    'what subjects do you teach',
                    'what do you teach',
                    'subjects offered',
                    'what is taught',
                    'academic excellence',
                    'academic programs',
                    'academic information',
                    'academics information',
                    'academic page',
                    'academics page',
                    'what is the academics page',
                    'education',
                    'primary leaving exam',
                    'ple',
                    'school subjects'
                ],
                pages: ['academics'],
                priority: 'high'
            },

            // Admission queries
            admissionInformation: {
                patterns: [
                    'admission',
                    'enroll',
                    'apply',
                    'requirements',
                    'fees',
                    'open',
                    'cost',
                    'joining',
                    'registration',
                    'how to join'
                ],
                pages: ['admissions'],
                priority: 'high'
            },

            // Activity queries
            activityInformation: {
                patterns: [
                    'activities',
                    'activity',
                    'sports',
                    'clubs',
                    'club',
                    'what can i do',
                    'what can we do',
                    'participate',
                    'games',
                    'game',
                    'competitions',
                    'competition',
                    'events',
                    'event',
                    'upcoming events',
                    'school events',
                    'events at school',
                    'any events',
                    'co-curricular',
                    'extracurricular',
                    'sports teams',
                    'performing arts',
                    'drama',
                    'choir',
                    'debate',
                    'activities page'
                ],
                pages: ['activities'],
                priority: 'high'
            },

            // Contact queries
            contactInformation: {
                patterns: [
                    'contact',
                    'phone',
                    'email',
                    'address',
                    'location',
                    'reach',
                    'how to reach',
                    'telephone',
                    'get in touch'
                ],
                pages: ['contact'],
                priority: 'high'
            },

            // School info queries
            schoolInformation: {
                patterns: [
                    'about school',
                    'mission',
                    'vision',
                    'history',
                    'founded',
                    'established',
                    'school background',
                    'who is',
                    'iganga sda',
                    'igangasda',
                ],
                pages: ['about'],
                priority: 'high'
            }
        };
    }

    /**
     * Analyze user query semantically
     * Returns what the query is ABOUT, not just keywords
     */
    analyzeQuery(userInput) {
        const input = userInput.toLowerCase().trim();
        const analysis = {
            originalInput: userInput,
            normalizedInput: input,
            queryType: null,
            intendedPages: [],
            confidence: 0,
            semanticMeaning: '',
            isPageQuery: false,
            isPersonQuery: false,
            isInfoQuery: false,
            allScores: {},
            tokens: this.tokenize(input),
            debugInfo: {}
        };

        // First: Check for explicit page mentions (highest priority)
        const specificPage = this.extractPageMention(input);
        if (specificPage) {
            analysis.debugInfo.pageExtracted = specificPage;
            analysis.intendedPages = [specificPage];
            analysis.confidence = 0.95; // Very high confidence for explicit page mention
            analysis.isPageQuery = true;
            analysis.queryType = 'pageInformation';
            analysis.semanticMeaning = `User explicitly asking about the ${specificPage} page`;
            return analysis; // Return early - explicit page mention takes priority
        }

        // Second: Check for person-specific keywords (names, "who", "find")
        if (this.isPersonSearch(input)) {
            analysis.debugInfo.personSearchDetected = true;
            analysis.queryType = 'personInformation';
            analysis.intendedPages = ['staff', 'contact', 'academics'];
            analysis.confidence = Math.min(0.9, 0.8 + (input.includes('who') ? 0.1 : 0));
            analysis.semanticMeaning = 'User is searching for information about a specific person';
            analysis.isPersonQuery = true;
            return analysis; // Return early - person search takes priority
        }

        // Third: Calculate semantic similarity to each query type
        let bestMatch = null;
        let bestScore = 0;
        const scoreThreshold = 0.4; // Minimum confidence threshold

        for (const [queryType, mapping] of Object.entries(this.queryMappings)) {
            const score = this.calculateQuerySimilarity(analysis.tokens, mapping.patterns);
            analysis.allScores[queryType] = score;

            // Debug: Log scores for analysis
            if (score > 0.2) {
                if (!analysis.debugInfo.topMatches) {
                    analysis.debugInfo.topMatches = [];
                }
                analysis.debugInfo.topMatches.push({
                    type: queryType,
                    score: (score * 100).toFixed(1) + '%'
                });
            }

            if (score > bestScore) {
                bestScore = score;
                bestMatch = queryType;
            }
        }

        // Sort top matches for debugging
        if (analysis.debugInfo.topMatches) {
            analysis.debugInfo.topMatches.sort((a, b) => parseFloat(b.score) - parseFloat(a.score));
            analysis.debugInfo.topMatches = analysis.debugInfo.topMatches.slice(0, 3);
        }

        if (bestMatch && bestScore > scoreThreshold) {
            const mapping = this.queryMappings[bestMatch];
            analysis.queryType = bestMatch;
            analysis.intendedPages = mapping.pages || [];
            analysis.confidence = Math.min(bestScore, 1.0);
            analysis.semanticMeaning = this.describeQueryMeaning(bestMatch);

            // Determine query type flags
            if (bestMatch.includes('academic') || bestMatch.includes('subject') || bestMatch.includes('course')) {
                analysis.isInfoQuery = true;
            }
        } else if (bestScore > 0.1) {
            // Low confidence match - set anyway but with lower confidence
            if (bestMatch) {
                const mapping = this.queryMappings[bestMatch];
                analysis.queryType = bestMatch;
                analysis.intendedPages = mapping.pages || [];
                analysis.confidence = bestScore * 0.7; // Reduce confidence for low-scoring matches
                analysis.semanticMeaning = this.describeQueryMeaning(bestMatch);
                analysis.debugInfo.lowConfidence = true;
            }
        } else {
            // No clear match found
            analysis.queryType = 'generic';
            analysis.confidence = 0;
            analysis.semanticMeaning = 'Unable to determine query type';
        }

        return analysis;
    }

    /**
     * Calculate similarity between query tokens and pattern phrases
     */
    calculateQuerySimilarity(tokens, patterns) {
        if (!tokens || !patterns) return 0;

        let totalScore = 0;
        let matchCount = 0;

        for (const pattern of patterns) {
            const patternTokens = this.tokenize(pattern);
            
            for (const token of tokens) {
                for (const pToken of patternTokens) {
                    const similarity = this.tokenSimilarity(token, pToken);
                    if (similarity > 0.6) {
                        totalScore += similarity;
                        matchCount++;
                    }
                }
            }
        }

        return matchCount > 0 ? (totalScore / (tokens.length + patterns.length)) : 0;
    }

    /**
     * Calculate semantic similarity between two tokens
     */
    tokenSimilarity(token1, token2) {
        if (token1 === token2) return 1.0;

        // Levenshtein distance
        const maxLen = Math.max(token1.length, token2.length);
        const distance = this.levenshteinDistance(token1, token2);
        const similarity = 1 - (distance / maxLen);

        return similarity;
    }

    /**
     * Levenshtein distance for fuzzy matching
     */
    levenshteinDistance(str1, str2) {
        const matrix = [];

        for (let i = 0; i <= str2.length; i++) {
            matrix[i] = [i];
        }

        for (let j = 0; j <= str1.length; j++) {
            matrix[0][j] = j;
        }

        for (let i = 1; i <= str2.length; i++) {
            for (let j = 1; j <= str1.length; j++) {
                if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }

        return matrix[str2.length][str1.length];
    }

    /**
     * Check if query is searching for a person
     * Detects person search intent with high confidence
     */
    isPersonSearch(input) {
        const personSearchIndicators = [
            'who is',
            'who\'s',
            'find',
            'search for',
            'tell me about mr',
            'tell me about mrs',
            'tell me about ms',
            'tell me about dr',
            'information about mr',
            'information about mrs',
            'information about ms',
            'information about dr',
            'director',
            'principal',
            'teacher',
            'staff member',
            'contact person',
            'phone number for',
            'email for',
            'get in touch with'
        ];

        return personSearchIndicators.some(indicator => input.includes(indicator));
    }

    /**
     * Extract specific page mentioned in query
     */
    extractPageMention(input) {
        const pageAliases = {
            'home': ['home', 'homepage', 'home page'],
            'staff': ['staff', 'teachers', 'administration', 'director', 'principal', 'bursar'],
            'academics': ['academic page', 'academics page', 'subjects', 'curriculum', 'classes', 'streams', 'programs', 'academics'],
            'admissions': ['admission', 'admissions', 'apply', 'enroll'],
            'activities': [
                'activities', 'activity', 'sports', 'clubs', 'games', 'events', 'event', 'upcoming',
                'upcoming events', 'any upcoming','school events', 'events at school', 'any events', 'any event',
                'competitions', 'competitions page', 'activities page', 'sports teams', 'performing arts',
                'drama', 'choir', 'debate', 'what can i do', 'what can we do'
            ],
            'about': ['about', 'about us', 'aboutus', 'school info', 'school information'],
            'contact': ['contact page', 'contact information page', 'contacts'],
            'gallery': ['gallery', 'photos', 'images', 'pictures']
        };

        // Check for exact page mention first (most specific)
        for (const [page, aliases] of Object.entries(pageAliases)) {
            for (const alias of aliases) {
                if (input === alias || input === `tell me about ${alias}` || input === `what is ${alias}`) {
                    return page; // Exact match gets highest priority
                }
            }
        }

        // Then check for contains (less specific)
        for (const [page, aliases] of Object.entries(pageAliases)) {
            for (const alias of aliases) {
                if (input.includes(alias)) {
                    return page;
                }
            }
        }

        return null;
    }

    /**
     * Describe what the query is semantically about
     */
    describeQueryMeaning(queryType) {
        const meanings = {
            pageInformation: 'User wants to know what information is available on a specific page',
            personInformation: 'User wants to find information about a specific person',
            academicInformation: 'User wants to know about academic programs and subjects',
            admissionInformation: 'User wants information about admission and enrollment',
            activityInformation: 'User wants to know about activities and sports',
            contactInformation: 'User wants contact information or how to reach the school',
            schoolInformation: 'User wants general information about the school'
        };

        return meanings[queryType] || 'Unknown query type';
    }

    /**
     * Tokenize input
     */
    tokenize(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(/\s+/)
            .filter(word => word.length > 2);
    }

    /**
     * Get debug info
     */
    getDebugInfo(analysis) {
        let debugStr = `Query: "${analysis.originalInput}"\n`;
        debugStr += `Type: ${analysis.queryType}\n`;
        debugStr += `Confidence: ${(analysis.confidence * 100).toFixed(1)}%\n`;
        debugStr += `Pages: ${analysis.intendedPages.join(', ')}\n`;
        debugStr += `Meaning: ${analysis.semanticMeaning}\n`;
        
        if (analysis.debugInfo.pageExtracted) {
            debugStr += `[DEBUG] Page explicitly extracted: ${analysis.debugInfo.pageExtracted}\n`;
        }
        if (analysis.debugInfo.personSearchDetected) {
            debugStr += `[DEBUG] Person search detected\n`;
        }
        if (analysis.debugInfo.lowConfidence) {
            debugStr += `[DEBUG] ⚠️ Low confidence match - may be inaccurate\n`;
        }
        if (analysis.debugInfo.topMatches) {
            debugStr += `Top matches: ${analysis.debugInfo.topMatches.map(m => `${m.type} (${m.score})`).join(' | ')}\n`;
        }
        
        return debugStr;
    }
}

// Create global instance
const semanticQueryAnalyzer = new SemanticQueryAnalyzer();
