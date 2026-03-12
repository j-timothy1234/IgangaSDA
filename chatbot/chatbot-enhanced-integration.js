/**
 * Enhanced Chatbot Integration Module with Advanced NLP
 * 
 * This module integrates the DynamicKnowledgeBase with advanced NLP
 * to provide intelligent, context-aware responses based on actual page content.
 * 
 * Features:
 * - Dynamic content extraction from all school pages
 * - Advanced NLP-based intent understanding (no keywords!)
 * - Confidence-based response selection
 * - Source attribution for answers
 * - Fallback to static knowledge base when needed
 * - Cache management for performance
 * 
 * Usage:
 * 1. Load nlp-engine.js before this file
 * 2. Load before chatbot.js
 * 3. Call: await enhancedChatbot.initialize()
 * 4. Use: enhancedChatbot.getResponse(userInput)
 */

class EnhancedChatbotIntegration {
    constructor() {
        this.dynamicKB = null;
        this.nlpEngine = null; // NEW: Advanced NLP engine
        this.isInitialized = false;
        this.useStaticFallback = true;
        this.minConfidenceThreshold = 0.4; // Lowered for better matching
        this.responseCache = new Map();
        this.debugMode = false;
        
        // Conversation context and learning
        this.conversationHistory = []; // Track conversation for continuity
        this.maxHistoryLength = 10; // Keep last 10 exchanges for context
        this.learningEnabled = true; // Enable learning from queries
        
        // Initialize NLP engine if available
        if (typeof AdvancedNLPEngine !== 'undefined') {
            this.nlpEngine = new AdvancedNLPEngine();
        }
    }

    /**
     * Initialize the enhanced chatbot system
     * This loads and initializes the dynamic knowledge base
     */
    async initialize() {
        try {
            console.log("🚀 Initializing Enhanced Chatbot System...");

            // Check if DynamicKnowledgeBase is available
            if (typeof DynamicKnowledgeBase === 'undefined') {
                console.error("❌ DynamicKnowledgeBase not found. Make sure advanced-knowledge-base.js is loaded.");
                return false;
            }

            // Create and initialize dynamic knowledge base
            this.dynamicKB = new DynamicKnowledgeBase();
            console.log("⏳ Loading dynamic knowledge base from pages...");

            const success = await this.dynamicKB.initialize();

            if (success) {
                console.log("✅ Dynamic Knowledge Base initialized successfully!");
                this.isInitialized = true;
                return true;
            } else {
                console.warn("⚠️ Dynamic Knowledge Base initialization failed. Using static KB fallback.");
                return false;
            }
        } catch (error) {
            console.error("❌ Error initializing Enhanced Chatbot:", error);
            return false;
        }
    }

    /**
     * Main function to generate a chatbot response with real-time content
     * PRIORITY: Semantic Entity Queries > Page Explanations > Real-Time > Static KB > Fallback
     * Maintains conversation history for continuity
     * Learns from queries for improvement
     * 
     * @param {string} userInput - The user's message
     * @returns {object} - { response: string, source: string, confidence: number }
     */
    async getResponse(userInput) {
        try {
            if (!userInput || userInput.trim().length === 0) {
                return this.createResponse("How can I help you today?", "system", 1.0);
            }

            // Add to conversation history for continuity
            this.addToConversationHistory('user', userInput);

            // Check cache first (but with 30 second timeout for real-time updates)
            const cached = this.responseCache.get(userInput.toLowerCase());
            const cacheAge = cached ? Date.now() - (cached.timestamp || 0) : Infinity;
            
            if (cached && cacheAge < 30000) { // 30 second cache
                this.debug(`📦 Using cached response for: "${userInput}"`);
                this.addToConversationHistory('bot', cached.response);
                return cached;
            }

            // Get semantic understanding of the query using advanced NLP!
            let semanticMatch = null;
            
            if (this.nlpEngine) {
                semanticMatch = this.nlpEngine.detectIntent(userInput);
                this.debug(`🧠 NLP Intent Detection: ${semanticMatch?.intent} (confidence: ${semanticMatch?.confidence.toFixed(2)})`);
            } else {
                // Fallback to old method if NLP engine not available
                semanticMatch = this.analyzeSemantic(userInput);
            }

            // SPECIAL HANDLING #0: GREETINGS (Highest Priority!)
            if (semanticMatch && semanticMatch.intent === 'greeting' && semanticMatch.isGreeting) {
                const greetingResponse = this.formatGreetingResponse(userInput);
                greetingResponse.timestamp = Date.now();
                this.responseCache.set(userInput.toLowerCase(), greetingResponse);
                this.addToConversationHistory('bot', greetingResponse.response);
                return greetingResponse;
            }

            // SPECIAL HANDLING #1: FAREWELLS
            if (semanticMatch && semanticMatch.intent === 'farewell' && semanticMatch.isFarewell) {
                const farewellResponse = this.formatFarewellResponse(userInput);
                farewellResponse.timestamp = Date.now();
                this.responseCache.set(userInput.toLowerCase(), farewellResponse);
                this.addToConversationHistory('bot', farewellResponse.response);
                return farewellResponse;
            }

            // SPECIAL HANDLING #2: Semantic Entity Queries (person search, best students, etc.)
            // Check if this is a person name search, best student query, statistics query, etc.
            if (semanticMatch && semanticMatch.intent === 'personSearch' && semanticMatch.isPersonSearch) {
                this.debug(`🔍 Person Search: ${semanticMatch.entityValue}`);
                const personResult = await this.dynamicKB.searchPersonByName(semanticMatch.entityValue);
                if (personResult && personResult.found) {
                    const response = this.formatPersonSearchResponse(personResult);
                    response.timestamp = Date.now();
                    this.responseCache.set(userInput.toLowerCase(), response);
                    this.addToConversationHistory('bot', response.response);
                    return response;
                }
            }

            // SPECIAL HANDLING #3: Semantic Entity Queries (if module available)
            if (typeof semanticEntityExtractor !== 'undefined') {
                const entityAnalysis = semanticEntityExtractor.analyzeQueryIntent(userInput);
                
                // Handle person name searches
                if (entityAnalysis.primaryIntent === 'personSearch' && entityAnalysis.entities.persons.length > 0) {
                    this.debug(`🔍 Semantic Entity: Searching for person - ${entityAnalysis.entities.persons[0]}`);
                    const personResult = await semanticEntityExtractor.searchPersonByName(entityAnalysis.entities.persons[0], this.dynamicKB);
                    if (personResult.found) {
                        const response = this.formatPersonSearchResponse(personResult);
                        response.timestamp = Date.now();
                        this.responseCache.set(userInput.toLowerCase(), response);
                        this.addToConversationHistory('bot', response.response);
                        return response;
                    }
                }
                
                // Handle best student queries
                if (entityAnalysis.primaryIntent === 'bestStudentSearch') {
                    this.debug(`🏆 Semantic Entity: Searching for best students`);
                    const studentResult = await semanticEntityExtractor.searchBestStudents(this.dynamicKB);
                    if (studentResult.found && studentResult.topStudents.length > 0) {
                        const response = this.formatBestStudentsResponse(studentResult);
                        response.timestamp = Date.now();
                        this.responseCache.set(userInput.toLowerCase(), response);
                        this.addToConversationHistory('bot', response.response);
                        return response;
                    }
                }
                
                // Handle statistics queries
                if (entityAnalysis.primaryIntent === 'statisticsSearch') {
                    this.debug(`📊 Semantic Entity: Searching for statistics`);
                    const statsResult = await semanticEntityExtractor.searchStatistics(userInput, this.dynamicKB);
                    if (statsResult.found && Object.keys(statsResult.statistics).length > 0) {
                        const response = this.formatStatisticsResponse(statsResult);
                        response.timestamp = Date.now();
                        this.responseCache.set(userInput.toLowerCase(), response);
                        this.addToConversationHistory('bot', response.response);
                        return response;
                    }
                }
                
                // Handle achievement queries
                if (entityAnalysis.primaryIntent === 'achievementSearch') {
                    this.debug(`🎖️ Semantic Entity: Searching for achievements`);
                    const achievementResult = await semanticEntityExtractor.searchAchievements(this.dynamicKB);
                    if (achievementResult.found && achievementResult.achievements.length > 0) {
                        const response = this.formatAchievementsResponse(achievementResult);
                        response.timestamp = Date.now();
                        this.responseCache.set(userInput.toLowerCase(), response);
                        this.addToConversationHistory('bot', response.response);
                        return response;
                    }
                }
            }

            // SPECIAL HANDLING #1: Page Explanation queries
            if (semanticMatch && semanticMatch.intent === 'pageExplanation') {
                this.debug(`📄 Handling page explanation query...`);
                const pageResponse = await this.formatPageExplanationResponse(userInput);
                if (pageResponse) {
                    this.debug(`✅ Page Explanation Response!`);
                    pageResponse.timestamp = Date.now();
                    this.responseCache.set(userInput.toLowerCase(), pageResponse);
                    this.addToConversationHistory('bot', pageResponse.response);
                    return pageResponse;
                }
            }

            // PRIORITY #1: TRY REAL-TIME EXTRACTION (aggressive approach!)
            let response = null;
            
            if (semanticMatch && semanticMatch.intent !== 'pageExplanation') {
                this.debug(`🔄 Attempting real-time extraction for: ${semanticMatch.intent}`);
                
                try {
                    const freshContent = await this.dynamicKB.extractRealTimeContent(semanticMatch.intent);
                    
                    if (freshContent && (freshContent.items?.length > 0 || freshContent.directory?.length > 0 || freshContent.phones?.length > 0 || freshContent.all?.length > 0 || Object.keys(freshContent).length > 3)) {
                        this.debug(`✅ Got fresh content from ${semanticMatch.intent}`);
                        response = this.buildResponseFromFreshContent(freshContent, semanticMatch.intent, userInput);
                        
                        if (response && response.confidence > 0.4) {
                            this.debug(`✅ Real-Time Response! (confidence: ${response.confidence})`);
                            response.timestamp = Date.now();
                            this.responseCache.set(userInput.toLowerCase(), response);
                            this.addToConversationHistory('bot', response.response);
                            
                            // Record for learning
                            if (this.learningEnabled && this.dynamicKB) {
                                this.dynamicKB.recordQuery(userInput, response.response, semanticMatch.intent);
                            }
                            
                            return response;
                        }
                    }
                } catch (extractError) {
                    this.debug(`⚠️ Extraction error for ${semanticMatch.intent}:`, extractError.message);
                }
            }

            // PRIORITY #2: Fall back to static knowledge base only if real-time fails
            if (this.useStaticFallback) {
                this.debug(`📖 Real-time extraction unsuccessful, trying static KB...`);
                response = this.getResponseFromStaticKB(userInput, semanticMatch);
                
                if (response) {
                    this.debug(`✅ Got response from Static KB`);
                    response.timestamp = Date.now();
                    this.responseCache.set(userInput.toLowerCase(), response);
                    this.addToConversationHistory('bot', response.response);
                    
                    // Record for learning
                    if (this.learningEnabled && this.dynamicKB) {
                        this.dynamicKB.recordQuery(userInput, response.response, 'static');
                    }
                    
                    return response;
                }
            }

            // PRIORITY #3: Final fallback - intelligent suggestion based on intent
            let fallbackMsg = "I'm not entirely sure about that. Let me suggest some topics I can help with:\n\n";
            
            if (semanticMatch) {
                const suggestionsMap = {
                    news: "📰 Latest News & Updates",
                    staff: "👨‍🏫 Staff Directory & Administration",
                    contact: "📞 Contact Information",
                    academics: "📚 Academic Programs & Subjects & Student Performance",
                    admissions: "📝 Admissions Information",
                    activities: "🎯 Activities & Sports",
                    facilities: "🏫 School Facilities",
                    schoolInfo: "ℹ️ About the School",
                    pageExplanation: "📄 Page Explanations"
                };
                
                fallbackMsg = `I found you're asking about ${semanticMatch.description.toLowerCase()}. ` +
                    `Let me try to find more specific information. ` +
                    `If that doesn't help, here are other topics:\n\n`;
                
                Object.values(suggestionsMap).forEach((suggestion, i) => {
                    fallbackMsg += `${suggestion}\n`;
                });
            } else {
                fallbackMsg += "📚 Academics & Subjects\n🏅 Activities & Sports\n🏫 Facilities\n" +
                    "👨‍💼 Staff\n📝 Admissions\n📞 Contact\n📰 Latest News";
            }

            const fallbackResponse = this.createResponse(fallbackMsg, "fallback", 0.3);
            this.addToConversationHistory('bot', fallbackResponse.response);
            return fallbackResponse;
        } catch (error) {
            console.error("❌ Error in getResponse:", error);
            const errorResponse = this.createResponse(
                "Sorry, I encountered an error. Please try again.",
                "error",
                0.1
            );
            this.addToConversationHistory('bot', errorResponse.response);
            return errorResponse;
        }
    }

    /**
     * Analyze the semantic meaning of the user's input
     * Maps to school-related concepts
     */
    analyzeSemantic(userInput) {
        const normalizedInput = userInput.toLowerCase().trim();

        // Semantic mappings for intent detection (no longer keyword-dependent)
        const semanticMappings = {
            news: {
                keywords: ["news", "announcement", "update", "latest", "recent", "happen", "current"],
                synonyms: ["tell me about", "what's new", "what happened", "recent", "current events", "updates", "announcements"],
                categories: ["news", "achievements"],
                intent: "news",
                description: "Latest news and announcements"
            },
            staff: {
                keywords: ["teacher", "staff", "principal", "head", "headmaster", "admin", "director", "meet", "contact person"],
                synonyms: ["who is", "staff members", "personnel", "educators", "administration", "team"],
                categories: ["staff", "administration"],
                intent: "staff",
                description: "Staff directory and administration"
            },
            contact: {
                keywords: ["contact", "phone", "call", "reach", "email", "address", "location", "direction", "where"],
                synonyms: ["how can i reach", "get in touch", "contact details", "reach out", "call", "email", "address"],
                categories: ["contact"],
                intent: "contact",
                description: "Contact information"
            },
            academics: {
                keywords: ["subject", "study", "learn", "class", "academic", "exam", "ple", "curriculum", "course", "education"],
                synonyms: ["what subjects", "classes taught", "educational", "academic programs", "syllabus", "studies", "learning"],
                categories: ["academics", "performance", "subjects"],
                intent: "academics",
                description: "Academic programs and subjects"
            },
            admissions: {
                keywords: ["admission", "admit", "apply", "enroll", "register", "join", "fee", "cost", "requirement", "new student"],
                synonyms: ["how do i apply", "admission process", "enrollment", "requirements to join", "fees", "tuition"],
                categories: ["admissions", "fees"],
                intent: "admissions",
                description: "Admissions information"
            },
            activities: {
                keywords: ["activity", "sport", "club", "football", "netball", "athletics", "game", "play", "team", "competition", "music", "dance", "drama", "debate"],
                synonyms: ["what activities", "sports available", "clubs offered", "extracurricular", "join club", "sports teams"],
                categories: ["activities", "sports", "clubs"],
                intent: "activities",
                description: "Activities and sports"
            },
            facilities: {
                keywords: ["facility", "facilities", "lab", "library", "dorm", "dormitory", "boarding", "transport", "bus", "accommodation", "equipment"],
                synonyms: ["what facilities", "amenities", "infrastructure", "available facilities", "boarding facilities"],
                categories: ["facilities"],
                intent: "facilities",
                description: "School facilities"
            },
            information: {
                keywords: ["about", "information", "tell", "history", "background", "founded", "established", "overview", "describe"],
                synonyms: ["tell me about", "information about", "who are you", "background", "history of"],
                categories: ["information", "history"],
                intent: "schoolInfo",
                description: "General school information"
            }
        };

        // Multi-level scoring system
        let bestMatch = null;
        let bestScore = 0;
        let matchDetails = {};

        for (const [category, mapping] of Object.entries(semanticMappings)) {
            let score = 0;
            let keywordMatches = 0;

            // Level 1: Direct keyword matching
            for (const keyword of mapping.keywords) {
                if (normalizedInput.includes(keyword)) {
                    score += 2.0; // Higher weight for exact matches
                    keywordMatches++;
                }
            }

            // Level 2: Synonym and phrase matching
            for (const synonym of mapping.synonyms) {
                const synWords = synonym.split(/\s+/);
                let wordMatches = 0;
                
                for (const word of synWords) {
                    if (normalizedInput.includes(word)) {
                        wordMatches++;
                    }
                }
                
                // Give points if multiple words from phrase are present
                if (wordMatches > 0) {
                    const phraseScore = (wordMatches / synWords.length) * 1.5;
                    score += phraseScore;
                }
            }

            // Level 3: Semantic similarity using word embeddings-like approach
            const inputWords = normalizedInput.split(/\s+/);
            for (const inputWord of inputWords) {
                // Check similarity with all keywords and synonyms
                const allTerms = [...mapping.keywords, ...mapping.synonyms.flatMap(s => s.split(/\s+/))];
                
                for (const term of allTerms) {
                    const similarity = this.semanticSimilarity(inputWord, term);
                    if (similarity > 0.7) {
                        score += similarity * 0.5;
                    }
                }
            }

            // Normalize score by number of terms
            const normalizer = mapping.keywords.length + mapping.synonyms.length;
            const normalizedScore = score / normalizer;

            // Debug logging
            matchDetails[category] = {
                score: normalizedScore,
                keywordMatches: keywordMatches,
                rawScore: score
            };

            if (normalizedScore > bestScore) {
                bestScore = normalizedScore;
                bestMatch = {
                    category,
                    intent: mapping.intent,
                    categories: mapping.categories,
                    score: normalizedScore,
                    description: mapping.description
                };
            }
        }

        // If no good match found with keyword matching, try pure semantic similarity
        if (!bestMatch || bestScore < 0.3) {
            bestMatch = this.semanticFallback(normalizedInput, semanticMappings);
        }

        if (this.debugMode) {
            console.log(`🔍 Semantic Analysis for "${userInput}":`, matchDetails);
            console.log(`📌 Best Match: ${bestMatch?.intent} (score: ${bestMatch?.score.toFixed(2)})`);
        }

        return bestMatch;
    }

    /**
     * Fallback semantic analysis using pure similarity
     */
    semanticFallback(normalizedInput, mappings) {
        let bestMatch = null;
        let bestScore = 0;

        for (const [category, mapping] of Object.entries(mappings)) {
            let maxSimilarity = 0;

            // Check similarity with category description
            const descWords = mapping.description.toLowerCase().split(/\s+/);
            const inputWords = normalizedInput.split(/\s+/);

            for (const inputWord of inputWords) {
                for (const descWord of descWords) {
                    const sim = this.semanticSimilarity(inputWord, descWord);
                    if (sim > maxSimilarity) {
                        maxSimilarity = sim;
                    }
                }
            }

            if (maxSimilarity > bestScore) {
                bestScore = maxSimilarity;
                bestMatch = {
                    category,
                    intent: mapping.intent,
                    categories: mapping.categories,
                    score: maxSimilarity,
                    description: mapping.description
                };
            }
        }

        return bestMatch && bestScore > 0.4 ? bestMatch : null;
    }

    /**
     * Calculate semantic similarity between two words
     * Uses multiple algorithms for better accuracy
     */
    semanticSimilarity(word1, word2) {
        const w1 = word1.toLowerCase();
        const w2 = word2.toLowerCase();

        // Exact match
        if (w1 === w2) return 1.0;

        // Substring match
        if (w1.includes(w2) || w2.includes(w1)) return 0.9;

        // Levenshtein distance-based similarity
        const distance = this.levenshteinDistance(w1, w2);
        const maxLen = Math.max(w1.length, w2.length);
        const levenshteinSim = 1 - (distance / maxLen);

        // Phonetic similarity (simple metaphone-like approach)
        const phoneticSim = this.phoneticSimilarity(w1, w2);

        // Combined score
        return Math.max(levenshteinSim, phoneticSim) * 0.9;
    }

    /**
     * Simple phonetic similarity for typos and variations
     */
    phoneticSimilarity(word1, word2) {
        // Remove common prefixes/suffixes
        const clean = (w) => w.replace(/^(the|a|an)\s+/, '').replace(/(s|ing|ed)$/, '');
        const c1 = clean(word1);
        const c2 = clean(word2);

        if (c1 === c2) return 1.0;
        if (c1.includes(c2) || c2.includes(c1)) return 0.85;

        // First 3 characters match (common for long words)
        if (c1.substring(0, 3) === c2.substring(0, 3)) return 0.7;

        return 0;
    }

    /**
     * Levenshtein distance algorithm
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
     * Get response from dynamic knowledge base
     * Searches extracted page content for relevant information
     */
    getResponseFromDynamicKB(userInput, semanticMatch) {
        try {
            if (!this.dynamicKB) return null;

            const categories = semanticMatch?.categories || [];
            const intent = semanticMatch?.intent || null;

            // Search dynamic KB for relevant content
            const searchResults = [];

            for (const category of categories) {
                const results = this.dynamicKB.search(userInput, category);
                if (results && results.length > 0) {
                    searchResults.push(...results);
                }
            }

            // If we found results, create a response from them
            if (searchResults.length > 0) {
                const response = this.buildResponseFromSearchResults(
                    searchResults,
                    intent,
                    userInput
                );

                if (response) {
                    return response;
                }
            }

            return null;
        } catch (error) {
            console.error("❌ Error getting response from dynamic KB:", error);
            return null;
        }
    }

    /**
     * Build a response from search results
     */
    buildResponseFromSearchResults(results, intent, userInput) {
        if (!results || results.length === 0) return null;

        try {
            // Sort results by relevance score (if available)
            const sortedResults = results.sort((a, b) => {
                const scoreA = a.score || a.relevance || 0;
                const scoreB = b.score || b.relevance || 0;
                return scoreB - scoreA;
            });

            const topResult = sortedResults[0];

            // Build response based on the top result
            let responseText = "";
            let source = "school-content";
            let confidence = 0.7;

            // Handle different types of results
            if (intent === "news" && topResult.title) {
                responseText = `📰 ${topResult.title}\n\n${topResult.content || topResult.description || ""}\n\n💡 (From: Home Page)`;
                source = "news";
                confidence = 0.8;
            } else if (intent === "staff" && topResult.name) {
                responseText = `👨‍🏫 ${topResult.name}\n`;
                if (topResult.position) responseText += `Position: ${topResult.position}\n`;
                if (topResult.contact) responseText += `Contact: ${topResult.contact}\n`;
                if (topResult.email) responseText += `Email: ${topResult.email}`;
                responseText += `\n\n(From: Staff Directory)`;
                source = "staff";
                confidence = 0.85;
            } else if (intent === "contact") {
                responseText = this.formatContactInfo(topResult);
                source = "contact";
                confidence = 0.9;
            } else {
                // Generic result handling
                if (topResult.content) {
                    responseText = topResult.content;
                } else if (topResult.description) {
                    responseText = topResult.description;
                } else {
                    responseText = JSON.stringify(topResult, null, 2);
                }
                source = "dynamic-content";
            }

            return this.createResponse(responseText, source, confidence);
        } catch (error) {
            console.error("❌ Error building response from results:", error);
            return null;
        }
    }

    /**
     * Format contact information for display
     */
    formatContactInfo(contactData) {
        let output = "📞 Contact Information:\n\n";

        if (contactData.phones) {
            for (const phone of contactData.phones) {
                output += `☎️ ${phone}\n`;
            }
        }

        if (contactData.emails) {
            for (const email of contactData.emails) {
                output += `📧 ${email}\n`;
            }
        }

        if (contactData.address) {
            output += `📍 ${contactData.address}\n`;
        }

        output += `\n(From: Contact Page)`;
        return output;
    }

    /**
     * Get response from static knowledge base
     * Uses the original chatbot-data.js intentPatterns
     */
    getResponseFromStaticKB(userInput) {
        try {
            // Check if static KB functions are available
            if (typeof findMatchingIntentAdvanced !== 'function') {
                this.debug("⚠️ Static KB functions not available");
                return null;
            }

            const match = findMatchingIntentAdvanced(userInput);

            if (match && match.confidence > this.minConfidenceThreshold) {
                return this.createResponse(
                    match.response,
                    "static-kb",
                    match.confidence
                );
            }

            return null;
        } catch (error) {
            console.error("❌ Error getting response from static KB:", error);
            return null;
        }
    }

    /**
     * Create a standardized response object
     */
    createResponse(text, source = "system", confidence = 1.0) {
        return {
            response: text,
            source: source,
            confidence: confidence,
            timestamp: new Date().toISOString()
        };
    }

    /**
     * Get response from REAL-TIME content extraction
     * Fetches fresh page content on each query
     */
    async getResponseFromRealTimeContent(userInput, semanticMatch) {
        try {
            if (!this.dynamicKB) return null;

            const category = semanticMatch.intent;
            this.debug(`🔄 Fetching real-time content for: ${category}`);

            // Get fresh content from page
            const freshContent = await this.dynamicKB.extractRealTimeContent(category);
            
            if (!freshContent) {
                this.debug(`⚠️ No fresh content found for ${category}`);
                return null;
            }

            // Build response from fresh content
            return this.buildResponseFromFreshContent(freshContent, category, userInput);
        } catch (error) {
            console.warn("❌ Real-time extraction error:", error);
            return null;
        }
    }

    /**
     * Build response from freshly extracted content
     */
    buildResponseFromFreshContent(freshContent, category, userInput) {
        let responseText = "";
        let confidence = 0.8;

        try {
            switch (category) {
                case 'news':
                    // extractNewsContent returns {items: [...], lastUpdated, hasNews}
                    if (freshContent && freshContent.items && freshContent.items.length > 0) {
                        responseText = this.formatNewsResponse(freshContent);
                        confidence = 0.9;
                    }
                    break;

                case 'events':
                case 'upcomingEvents':
                    // extractUpcomingEvents returns {events: [...], hasEvents, totalEvents}
                    if (freshContent && freshContent.events && freshContent.events.length > 0) {
                        responseText = this.formatEventsResponse(freshContent);
                        confidence = 0.9;
                    }
                    break;

                case 'staff':
                    // extractStaffInfo returns {directory: [...], totalStaff, lastUpdated}
                    if (freshContent && freshContent.directory && freshContent.directory.length > 0) {
                        responseText = this.formatStaffResponse(freshContent);
                        confidence = 0.85;
                    }
                    break;

                case 'teacherContact':
                    // Special handling for teacher contact queries
                    // This will be handled in getResponse()
                    responseText = this.formatTeacherContactResponse(freshContent, userInput);
                    confidence = 0.85;
                    break;

                case 'contact':
                    responseText = this.formatContactResponse(freshContent);
                    confidence = 0.9;
                    break;

                case 'academics':
                    responseText = this.formatAcademicsResponse(freshContent);
                    confidence = 0.85;
                    break;

                case 'admissions':
                    responseText = this.formatAdmissionsResponse(freshContent);
                    confidence = 0.85;
                    break;

                case 'activities':
                    responseText = this.formatActivitiesResponse(freshContent);
                    confidence = 0.85;
                    break;

                case 'schoolInfo':
                    responseText = this.formatSchoolInfoResponse(freshContent);
                    confidence = 0.9;
                    break;

                case 'facilities':
                    responseText = this.formatFacilitiesResponse(freshContent);
                    confidence = 0.85;
                    break;

                default:
                    responseText = JSON.stringify(freshContent).substring(0, 300);
                    confidence = 0.6;
            }

            if (responseText.length > 0) {
                return this.createResponse(
                    responseText,
                    'real-time-content',
                    confidence
                );
            }
        } catch (error) {
            console.warn("Error formatting fresh content:", error);
        }

        return null;
    }

    /**
     * Format school info response (mission, vision, motto)
     */
    formatSchoolInfoResponse(schoolInfo) {
        if (!schoolInfo) return "";
        
        let response = "ℹ️ **About Iganga SDA Primary School**\n\n";
        
        if (schoolInfo.motto) {
            response += `📌 **Motto:** ${schoolInfo.motto}\n\n`;
        }
        
        if (schoolInfo.mission) {
            response += `🎯 **Mission:** ${schoolInfo.mission}\n\n`;
        }
        
        if (schoolInfo.vision) {
            response += `👁️ **Vision:** ${schoolInfo.vision}\n\n`;
        }
        
        if (schoolInfo.values && schoolInfo.values.length > 0) {
            response += "**Core Values:**\n";
            schoolInfo.values.forEach(val => {
                response += `• ${val}\n`;
            });
            response += "\n";
        }
        
        response += `*(Information from school page)*`;
        return response;
    }

    /**
     * Format facilities response
     */
    formatFacilitiesResponse(facilitiesData) {
        if (!facilitiesData) return "";
        
        let response = "🏫 **School Facilities:**\n\n";
        
        if (Array.isArray(facilitiesData)) {
            facilitiesData.slice(0, 8).forEach(facility => {
                response += `✓ ${facility}\n`;
            });
        } else if (facilitiesData.facilities) {
            facilitiesData.facilities.slice(0, 8).forEach(facility => {
                response += `✓ ${facility}\n`;
            });
        }
        
        response += `\n*(From school facilities page)*`;
        return response;
    }

    /**
     * Format news response
     */
    formatNewsResponse(newsData) {
        if (!newsData) return "";
        
        const newsItems = newsData.items || [];
        if (newsItems.length === 0) return "";
        
        let response = "📰 **Latest News & Updates:**\n\n";
        for (let i = 0; i < Math.min(3, newsItems.length); i++) {
            const news = newsItems[i];
            response += `🔹 **${news.title}**\n${news.content}\n\n`;
        }
        response += `*(Real-time data from today's page)*`;
        return response;
    }

    /**
     * Format upcoming events response
     * NEW: Displays school events with dates, times, and locations
     */
    formatEventsResponse(eventsData) {
        if (!eventsData || !eventsData.events) return "";
        
        const events = eventsData.events || [];
        if (events.length === 0) return "📅 No upcoming events scheduled at the moment.";
        
        let response = "📅 **Upcoming School Events:**\n\n";
        for (let i = 0; i < Math.min(6, events.length); i++) {
            const event = events[i];
            response += `📌 **${event.title}**\n`;
            response += `  📆 **Date:** ${event.date}\n`;
            response += `  🕐 **Time:** ${event.time}\n`;
            response += `  📍 **Location:** ${event.location}\n\n`;
        }
        response += `*(Real-time data from Home Page)*`;
        return response;
    }

    /**
     * Format teacher contact response
     * NEW: Displays specific teacher/staff contact information
     */
    formatTeacherContactResponse(staffData, userInput) {
        if (!staffData || !staffData.directory) return "";
        
        // Extract name from user input to find specific teacher
        const nameMatch = userInput.match(/(?:for|of|contact|reach|about|get)\s+([A-Z][a-zA-Z\s]+?)(?:\?|$)/i);
        const searchName = nameMatch ? nameMatch[1].trim() : null;
        
        let response = "👨‍🏫 **Staff Contact Information:**\n\n";
        
        if (searchName && this.dynamicKB && this.dynamicKB.findTeacherContact) {
            // Search for specific teacher
            const teacher = this.dynamicKB.findTeacherContact(searchName);
            if (teacher) {
                response = `🔍 **Found Contact for ${teacher.name}:**\n\n`;
                response += `**Position:** ${teacher.position}\n`;
                if (teacher.email && teacher.email !== 'Available at school') {
                    response += `📧 **Email:** ${teacher.email}\n`;
                }
                if (teacher.phone && teacher.phone !== '+256 772 123 456' && teacher.phone !== 'Available at school') {
                    response += `☎️ **Phone:** ${teacher.phone}\n`;
                } else {
                    response += `☎️ **Phone:** Contact school office at +256 772 123 456\n`;
                }
                response += `\n**For more staff contacts, please visit the Staff page or call the main office.**`;
                return response;
            }
        }
        
        // If no specific teacher found or no search name, show general staff list
        const staff = staffData.directory || [];
        for (let i = 0; i < Math.min(4, staff.length); i++) {
            const person = staff[i];
            response += `🔹 **${person.name}**\n`;
            response += `  Position: ${person.position}\n`;
            if (person.email && person.email !== 'Available at school') response += `  📧 ${person.email}\n`;
            if (person.phone && person.phone !== '+256 772 123 456') response += `  ☎️ ${person.phone}\n`;
            response += "\n";
        }
        response += `*(Real-time data from Staff Page)*\n**Need a specific teacher's contact? Ask me by name!**`;
        return response;
    }

    /**
     * Format staff response
     */
    formatStaffResponse(staffData) {
        if (!staffData) return "";
        
        const staffItems = staffData.directory || [];
        if (staffItems.length === 0) return "";
        
        let response = "👨‍🏫 **Staff Directory:**\n\n";
        for (let i = 0; i < Math.min(5, staffItems.length); i++) {
            const staff = staffItems[i];
            response += `🔹 **${staff.name}**\n`;
            response += `  Position: ${staff.position}\n`;
            if (staff.email && staff.email !== 'Not provided') response += `  Email: ${staff.email}\n`;
            if (staff.phone && staff.phone !== 'Available at school') response += `  Phone: ${staff.phone}\n`;
            response += "\n";
        }
        response += `*(Real-time data from Staff Page)*`;
        return response;
    }

    /**
     * Format contact response with recipient names
     * NEW: Displays contact information with names of people to contact
     */
    formatContactResponse(contactInfo) {
        let response = "📞 **Contact Information:**\n\n";
        
        // Display phones with recipient names - DEDUPLICATED
        if (contactInfo.phones && contactInfo.phones.length > 0) {
            response += "**📱 Phone Numbers:**\n";
            const phones = Array.isArray(contactInfo.phones) ? contactInfo.phones : [contactInfo.phones];
            
            // Group by recipient and deduplicate by phone number
            const phonesByRecipient = {};
            const seenPhones = new Set();
            
            phones.forEach(p => {
                if (typeof p === 'object' && p.phone && p.recipient) {
                    const phone = p.phone.trim();
                    const key = `${p.recipient}|${phone}`;
                    
                    if (!seenPhones.has(key)) {
                        seenPhones.add(key);
                        if (!phonesByRecipient[p.recipient]) {
                            phonesByRecipient[p.recipient] = [];
                        }
                        phonesByRecipient[p.recipient].push(phone);
                    }
                } else if (typeof p === 'string') {
                    const phone = p.trim();
                    const key = `School Office|${phone}`;
                    
                    if (!seenPhones.has(key)) {
                        seenPhones.add(key);
                        if (!phonesByRecipient['School Office']) {
                            phonesByRecipient['School Office'] = [];
                        }
                        phonesByRecipient['School Office'].push(phone);
                    }
                }
            });
            
            // Sort recipients for consistent display
            const sortedRecipients = Object.keys(phonesByRecipient).sort();
            sortedRecipients.forEach(recipient => {
                const uniquePhones = [...new Set(phonesByRecipient[recipient])];
                response += `  **${recipient}:** ${uniquePhones.join(', ')}\n`;
            });
            response += "\n";
        }
        
        // Display emails with recipient names - DEDUPLICATED
        if (contactInfo.emails && contactInfo.emails.length > 0) {
            response += "**📧 Email Addresses:**\n";
            const emails = Array.isArray(contactInfo.emails) ? contactInfo.emails : [contactInfo.emails];
            
            // Group by recipient and deduplicate by email
            const emailsByRecipient = {};
            const seenEmails = new Set();
            
            emails.forEach(e => {
                if (typeof e === 'object' && e.email && e.recipient) {
                    const email = e.email.toLowerCase().trim();
                    const key = `${e.recipient}|${email}`;
                    
                    if (!seenEmails.has(key)) {
                        seenEmails.add(key);
                        if (!emailsByRecipient[e.recipient]) {
                            emailsByRecipient[e.recipient] = [];
                        }
                        emailsByRecipient[e.recipient].push(email);
                    }
                } else if (typeof e === 'string') {
                    const email = e.toLowerCase().trim();
                    const key = `School Office|${email}`;
                    
                    if (!seenEmails.has(key)) {
                        seenEmails.add(key);
                        if (!emailsByRecipient['School Office']) {
                            emailsByRecipient['School Office'] = [];
                        }
                        emailsByRecipient['School Office'].push(email);
                    }
                }
            });
            
            // Sort recipients for consistent display
            const sortedRecipients = Object.keys(emailsByRecipient).sort();
            sortedRecipients.forEach(recipient => {
                const uniqueEmails = [...new Set(emailsByRecipient[recipient])];
                response += `  **${recipient}:** ${uniqueEmails.join(', ')}\n`;
            });
            response += "\n";
        }
        
        // Display addresses
        if (contactInfo.addresses && contactInfo.addresses.length > 0) {
            response += "**📍 Address:**\n";
            const firstAddr = contactInfo.addresses[0];
            if (typeof firstAddr === 'string') {
                response += `  ${firstAddr}\n\n`;
            }
        }
        
        // Display main contacts if available
        if (contactInfo.recipients && contactInfo.recipients.length > 0) {
            response += "**👥 Key Contacts:**\n";
            const uniqueRecipients = [...new Set(contactInfo.recipients)].slice(0, 5);
            uniqueRecipients.forEach(recipient => {
                response += `  • ${recipient}\n`;
            });
            response += "\n";
        }
        
        response += `*(Real-time data from Contact Page)*\n**💡 Tip: Ask me for a specific person's contact details!*`;
        return response;
    }

    /**
     * Format academics response
     */
    formatAcademicsResponse(academicsData) {
        if (!academicsData) return "";
        
        let response = "📚 **Academic Programs:**\n\n";
        
        if (academicsData.curriculum) {
            response += `**Curriculum:** ${academicsData.curriculum}\n\n`;
        }
        
        const topStudents = academicsData.topStudents || [];
        if (topStudents.length > 0) {
            response += "**🏆 Top Students:**\n";
            for (let i = 0; i < Math.min(3, topStudents.length); i++) {
                response += `• ${topStudents[i].name} (${topStudents[i].aggregate})\n`;
            }
            response += "\n";
        }
        
        const subjects = academicsData.subjects || [];
        if (subjects.length > 0) {
            response += "**📖 Subjects Offered:**\n";
            for (let i = 0; i < Math.min(2, subjects.length); i++) {
                const subjectList = subjects[i].subjects.slice(0, 3).join(", ");
                response += `• ${subjects[i].classLevel}: ${subjectList}...\n`;
            }
            response += "\n";
        }
        
        response += `*(Real-time data from Academics Page)*`;
        return response;
    }

    /**
     * Format admissions response
     */
    formatAdmissionsResponse(admissionsInfo) {
        let response = "📝 **Admissions Information:**\n\n";
        
        if (admissionsInfo.ageRequirement) {
            response += `**Age Requirement:** ${admissionsInfo.ageRequirement}\n`;
        }
        
        if (admissionsInfo.requirements) {
            response += `**Requirements:** ${admissionsInfo.requirements}\n`;
        }
        
        if (admissionsInfo.tuitionFee) {
            response += `**Contact for Fees:** ${admissionsInfo.tuitionFee}\n`;
        }
        
        response += `\n(From: Admissions Page)`;
        return response;
    }

    /**
     * Format activities response
     */
    formatActivitiesResponse(activitiesData) {
        if (!activitiesData) return "";
        
        let response = "🎯 **School Activities & Sports:**\n\n";
        
        const clubs = activitiesData.clubs || [];
        const sports = activitiesData.sports || [];
        const allActivities = activitiesData.allActivities || [];
        
        // If we have the comprehensive list, use that
        if (allActivities.length > 0) {
            const sportsList = allActivities.filter(a => a.type === 'sport');
            const clubsList = allActivities.filter(a => a.type === 'club');
            const otherList = allActivities.filter(a => a.type !== 'sport' && a.type !== 'club');
            
            if (sportsList.length > 0) {
                response += "⚽ **Sports:**\n";
                sportsList.slice(0, 6).forEach(sport => {
                    response += `• ${sport.name}\n`;
                });
                response += "\n";
            }
            
            if (clubsList.length > 0) {
                response += "🎭 **Clubs & Societies:**\n";
                clubsList.slice(0, 6).forEach(club => {
                    response += `• ${club.name}\n`;
                });
                response += "\n";
            }
            
            if (otherList.length > 0) {
                response += "🎨 **Other Activities:**\n";
                otherList.slice(0, 4).forEach(activity => {
                    response += `• ${activity.name}\n`;
                });
                response += "\n";
            }
        } else {
            // Fallback to structured format
            if (clubs.length > 0) {
                response += "🎭 **Clubs & Societies:**\n";
                for (let i = 0; i < Math.min(3, clubs.length); i++) {
                    response += `• **${clubs[i].name}**\n`;
                    if (clubs[i].description) {
                        const desc = clubs[i].description.substring(0, 80);
                        response += `  ${desc}...\n`;
                    }
                }
                response += "\n";
            }
            
            if (sports.length > 0) {
                response += "⚽ **Sports:**\n";
                for (let i = 0; i < Math.min(3, sports.length); i++) {
                    response += `• **${sports[i].name}**\n`;
                }
                response += "\n";
            }
        }
        
        response += `*(Real-time data from Activities Page)*`;
        return response;
    }

    /**
     * Add message to conversation history for continuity
     */
    addToConversationHistory(sender, message) {
        this.conversationHistory.push({
            sender: sender,
            message: message,
            timestamp: new Date()
        });

        // Keep only last N exchanges
        if (this.conversationHistory.length > this.maxHistoryLength) {
            this.conversationHistory = this.conversationHistory.slice(-this.maxHistoryLength);
        }
    }

    /**
     * Get conversation context for continuation
     */
    getConversationContext() {
        return this.conversationHistory.map(msg => ({
            sender: msg.sender,
            message: msg.message
        }));
    }

    /**
     * Get learning insights
     */
    getLearningInsights() {
        if (!this.dynamicKB) return null;
        return this.dynamicKB.getLearningStats();
    }

    /**
     * Format person search response
     */
    formatPersonSearchResponse(personResult) {
        let response = `✅ **Found ${personResult.person.name}**\n\n`;
        
        if (personResult.contact.position) {
            response += `📍 **Position:** ${personResult.contact.position}\n`;
        }
        
        if (personResult.contact.department) {
            response += `🏢 **Department:** ${personResult.contact.department}\n`;
        }
        
        if (personResult.contact.phone) {
            response += `📱 **Phone:** ${personResult.contact.phone}\n`;
        }
        
        if (personResult.contact.email) {
            response += `📧 **Email:** ${personResult.contact.email}\n`;
        }
        
        if (personResult.page) {
            response += `\n📄 **Source:** ${personResult.page} page`;
        }
        
        return this.createResponse(response, 'semantic-entity-person', 0.95);
    }

    /**
     * Format best students response with rankings
     */
    formatBestStudentsResponse(studentResult) {
        let response = `🏆 **Top Performing Students**\n\n`;
        
        // Show top students with rankings
        studentResult.topStudents.forEach(student => {
            response += `**${student.rank}. ${student.name}**\n`;
            response += `   Score: ${student.score} (${student.grade} Grade, ${student.percentage} of top)\n`;
        });
        
        response += `\n**📊 Statistics:**\n`;
        response += `  • Total Students: ${studentResult.statistics.totalStudents}\n`;
        response += `  • Top Score: ${studentResult.statistics.topScore}\n`;
        response += `  • Average Score: ${studentResult.statistics.averageScore}\n`;
        response += `  • Passing Rate: ${studentResult.statistics.passingRate}%\n`;
        
        if (studentResult.statistics.gradeDistribution && Object.keys(studentResult.statistics.gradeDistribution).length > 0) {
            response += `\n**Grade Distribution:**\n`;
            for (const [grade, count] of Object.entries(studentResult.statistics.gradeDistribution)) {
                const percentage = ((count / studentResult.statistics.totalStudents) * 100).toFixed(1);
                response += `  ${grade}: ${count} students (${percentage}%)\n`;
            }
        }
        
        return this.createResponse(response, 'semantic-entity-ranking', 0.95);
    }

    /**
     * Format statistics response
     */
    formatStatisticsResponse(statsResult) {
        let response = `📊 **School Statistics**\n\n`;
        
        for (const [key, value] of Object.entries(statsResult.statistics)) {
            const displayKey = key.replace(/([A-Z])/g, ' $1').toUpperCase();
            
            if (typeof value === 'number') {
                response += `  ${displayKey}: ${value}\n`;
            } else if (Array.isArray(value)) {
                response += `  ${displayKey}:\n`;
                value.forEach(item => {
                    response += `    • ${item}\n`;
                });
            }
        }
        
        if (statsResult.source) {
            response += `\n📄 **Source:** ${statsResult.source}`;
        }
        
        return this.createResponse(response, 'semantic-entity-statistics', 0.90);
    }

    /**
     * Format achievements response
     */
    formatAchievementsResponse(achievementResult) {
        let response = `🎖️ **School Achievements & Awards**\n\n`;
        
        if (achievementResult.achievements.length > 0) {
            achievementResult.achievements.forEach(achievement => {
                if (typeof achievement === 'string') {
                    response += `✓ ${achievement}\n\n`;
                } else if (achievement.title) {
                    response += `**${achievement.title}**\n`;
                    if (achievement.description) {
                        response += `${achievement.description}\n\n`;
                    }
                }
            });
        }
        
        if (achievementResult.pages && achievementResult.pages.length > 0) {
            response += `\n📄 **Sources:** ${achievementResult.pages.join(', ')}`;
        }
        
        return this.createResponse(response, 'semantic-entity-achievement', 0.90);
    }

    /**
     * Format page explanation response
     */
    /**
     * Get current time of day for greeting
     */
    getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour < 12) return 'morning';
        if (hour < 17) return 'afternoon';
        if (hour < 21) return 'evening';
        return 'night';
    }

    /**
     * Format greeting response with time awareness
     */
    formatGreetingResponse(userInput) {
        const timeOfDay = this.getTimeOfDay();
        const greetings = {
            morning: [
                "Good morning! 🌅 I hope you're having a great start to your day! How can I help you with information about our school?",
                "Good morning! 👋 Welcome to Iganga SDA Primary School's assistant. What would you like to know today?",
                "Great morning to you! ☀️ I'm here to help. What can I tell you about our school?",
                "Rise and shine! 🌟 I'm ready to answer any questions about our school. What interests you?"
            ],
            afternoon: [
                "Good afternoon! 😊 I hope your day is going well. How can I assist you with information about our school?",
                "Good afternoon! 👋 Welcome back! What would you like to know about Iganga SDA?",
                "Afternoon! 🌤️ I'm here to help. Feel free to ask me anything about our school.",
                "Hello! 😄 It's a lovely afternoon. What can I tell you about our school?"
            ],
            evening: [
                "Good evening! 🌙 Hope you had a productive day! What can I help you with regarding our school?",
                "Good evening! 👋 Welcome! I'm here to answer any questions about Iganga SDA Primary School.",
                "Evening! ✨ What would you like to know about our school? I'm all ears!",
                "Hey there! 🌟 As the day winds down, is there anything about our school I can help clarify?"
            ],
            night: [
                "Good night! 🌌 Even at this late hour, I'm here if you need information about our school.",
                "Hello! 🌙 What can I help you with regarding Iganga SDA at this hour?",
                "Still up? 😴 I'm here if you need any school information before bedtime!",
                "Night owl? 🦉 I'm available to help with any school-related questions!"
            ]
        };

        const timeGreetings = greetings[timeOfDay];
        const selectedGreeting = timeGreetings[Math.floor(Math.random() * timeGreetings.length)];

        return this.createResponse(selectedGreeting, 'greeting', 0.99);
    }

    /**
     * Format farewell response with nice wishes
     */
    formatFarewellResponse(userInput) {
        const farewells = [
            "Goodbye! 👋 It was great helping you. Have a wonderful day, and feel free to come back anytime with more questions!",
            "See you later! 😊 Thanks for chatting with me. Best of luck, and don't hesitate to ask if you need more info about our school!",
            "Take care! 🌟 I hope I've been helpful. Come back soon if you have more questions. Have an amazing day!",
            "Farewell! 👍 Thanks for your visit. Wish you all the best, and feel free to return anytime!",
            "Bye! 😄 It's been a pleasure assisting you. May your day be filled with joy and success!",
            "Until next time! 🎉 Thanks for chatting. Keep smiling and remember Iganga SDA is here for you!",
            "Catch you later! 🚀 Hope I've answered your questions. Have a fantastic day ahead!",
            "Goodbye friend! ❤️ It was wonderful helping you. Wishing you all the best!"
        ];

        const selectedFarewell = farewells[Math.floor(Math.random() * farewells.length)];
        return this.createResponse(selectedFarewell, 'farewell', 0.99);
    }

    /**
     * Format person search response
     */
    formatPersonSearchResponse(personResult) {
        let response = `✅ **Found: ${personResult.name}**\n\n`;

        if (personResult.position || personResult.title) {
            response += `**Position:** ${personResult.position || personResult.title}\n`;
        }

        if (personResult.department) {
            response += `**Department:** ${personResult.department}\n`;
        }

        if (personResult.phone) {
            response += `📱 **Phone:** ${personResult.phone}\n`;
        }

        if (personResult.email) {
            response += `📧 **Email:** ${personResult.email}\n`;
        }

        if (personResult.qualifications) {
            response += `**Qualifications:** ${personResult.qualifications}\n`;
        }

        if (personResult.subject) {
            response += `**Subject:** ${personResult.subject}\n`;
        }

        response += `\n*${personResult.page || 'Staff Page'} • Updated today*`;

        return this.createResponse(response, 'person-search', 0.95);
    }

    async formatPageExplanationResponse(userInput) {
        try {
            // Find which page the user is asking about
            const matchingPage = await this.dynamicKB.findBestMatchingPage(userInput);
            
            if (!matchingPage) {
                return null;
            }

            // Get page summary
            const summary = await this.dynamicKB.getPageSummary(matchingPage);
            
            if (!summary) {
                return null;
            }

            let response = `📄 **${summary.pageTitle}**\n\n`;
            
            if (summary.description) {
                response += `**Description:**\n${summary.description}\n\n`;
            }

            if (summary.sections && summary.sections.length > 0) {
                response += `**Available Sections:**\n`;
                summary.sections.slice(0, 8).forEach(section => {
                    response += `  • ${section}\n`;
                });
                response += "\n";
            }

            if (summary.keyPoints && summary.keyPoints.length > 0) {
                response += `**Key Points:**\n`;
                summary.keyPoints.slice(0, 6).forEach(point => {
                    response += `  ✓ ${point}\n`;
                });
                response += "\n";
            }

            response += `\n✨ *For more detailed information, visit the ${summary.pageTitle} page.*`;

            return this.createResponse(response, 'page-explanation', 0.9);
        } catch (error) {
            console.warn("Error formatting page explanation:", error);
            return null;
        }
    }

    /**
     * Clear conversation history
     */
    clearConversationHistory() {
        this.conversationHistory = [];
        this.debug("✅ Conversation history cleared");
    }

    clearCache() {
        this.responseCache.clear();
        this.debug("✅ Response cache cleared");
    }

    /**
     * Get statistics about the knowledge base
     */
    getStatistics() {
        return {
            isInitialized: this.isInitialized,
            dynamicKBReady: this.dynamicKB !== null,
            cachedResponses: this.responseCache.size,
            conversationLength: this.conversationHistory.length,
            learningEnabled: this.learningEnabled,
            useStaticFallback: this.useStaticFallback,
            minConfidenceThreshold: this.minConfidenceThreshold,
            learningStats: this.getLearningInsights()
        };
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
const enhancedChatbot = new EnhancedChatbotIntegration();

// Auto-initialize when document is ready (if possible)
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', async () => {
            await enhancedChatbot.initialize();
        });
    } else {
        // Document already loaded
        enhancedChatbot.initialize().catch(err => {
            console.error("Failed to auto-initialize enhanced chatbot:", err);
        });
    }
}
