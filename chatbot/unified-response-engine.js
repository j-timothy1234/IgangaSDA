/**
 * Unified Response Engine
 * 
 * Coordinates semantic understanding, page extraction, and response generation
 * - Uses semantic query analyzer to understand user intent
 * - Uses page data extractor to gather all available information
 * - Generates comprehensive, context-aware responses
 * - No keyword fallback - pure semantic understanding
 */

class UnifiedResponseEngine {
    constructor() {
        this.initialized = false;
        this.responseCache = new Map();
        this.cacheTTL = 30000; // 30 seconds
        
        // Initialize components
        this.semanticAnalyzer = null;
        this.pageExtractor = null;
        this.init();
    }

    /**
     * Initialize the response engine
     */
    init() {
        try {
            // Get references to global instances
            if (typeof semanticQueryAnalyzer !== 'undefined') {
                this.semanticAnalyzer = semanticQueryAnalyzer;
                console.log('✓ Semantic Query Analyzer connected');
            } else {
                console.warn('⚠️ Semantic Query Analyzer not found - Will retry in 500ms');
                // Retry after short delay
                setTimeout(() => this.retryInit(), 500);
            }
            
            if (typeof pageDataExtractor !== 'undefined') {
                this.pageExtractor = pageDataExtractor;
                console.log('✓ Page Data Extractor connected');
            } else {
                console.warn('⚠️ Page Data Extractor not found - Will retry in 500ms');
                // Retry after short delay
                setTimeout(() => this.retryInit(), 500);
            }

            this.initialized = this.semanticAnalyzer && this.pageExtractor;
            
            if (this.initialized) {
                console.log('✅ UNIFIED RESPONSE ENGINE READY - All components initialized');
            } else {
                console.error('❌ UNIFIED RESPONSE ENGINE NOT READY - Missing components:');
                if (!this.semanticAnalyzer) console.error('   - Missing: Semantic Query Analyzer (required for semantic understanding)');
                if (!this.pageExtractor) console.error('   - Missing: Page Data Extractor (required for page content)');
            }
        } catch (error) {
            console.error('Error initializing Unified Response Engine:', error);
            this.initialized = false;
        }
    }

    /**
     * Retry initialization if components weren't ready
     */
    retryInit() {
        console.log('🔄 Retrying Unified Response Engine initialization...');
        this.semanticAnalyzer = null;
        this.pageExtractor = null;
        this.init();
    }

    /**
     * Generate response for user query
     * RETURNS: Complete response object with all necessary information
     */
    async generateResponse(userQuery) {
        console.log('🚀 UNIFIED RESPONSE ENGINE: Processing query...');
        
        // CRITICAL: If not initialized, try one more time before failing
        if (!this.initialized) {
            console.warn('⚠️ URE not initialized on first use, attempting initialization...');
            this.retryInit();
            
            // If still not initialized, wait a moment and try again
            if (!this.initialized) {
                console.warn('⚠️ URE still not initialized, waiting 100ms and trying again...');
                await new Promise(resolve => setTimeout(resolve, 100));
                this.retryInit();
            }
            
            // If STILL not initialized, this is a fatal error
            if (!this.initialized) {
                console.error('❌ FATAL: URE failed to initialize even after retries!');
                throw new Error('Unified Response Engine initialization failed');
            }
        }
        
        // Check cache first
        const cacheKey = userQuery.toLowerCase();
        if (this.responseCache.has(cacheKey)) {
            const cached = this.responseCache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheTTL) {
                console.log('📦 Using cached response');
                return cached.response;
            }
        }

        console.log('🔍 Analyzing query:', userQuery);
        
        // Verify components are still connected
        if (!this.semanticAnalyzer || !this.pageExtractor) {
            console.error('❌ FATAL: Components disconnected during execution!');
            console.error('   semanticAnalyzer:', this.semanticAnalyzer ? 'OK' : 'MISSING');
            console.error('   pageExtractor:', this.pageExtractor ? 'OK' : 'MISSING');
            throw new Error('Unified Response Engine components disconnected');
        }
        
        // Step 1: Analyze query semantically
        const analysis = this.semanticAnalyzer.analyzeQuery(userQuery);
        console.log('📊 Query analysis:', this.semanticAnalyzer.getDebugInfo(analysis));

        // Step 2: Determine what user wants
        let response = {
            original: userQuery,
            queryAnalysis: analysis,
            timestamp: new Date().toISOString(),
            confidence: analysis.confidence,
            responseType: 'unknown',
            content: '',
            sections: [],
            metadata: {}
        };

        // Step 3: Generate appropriate response based on query type
        console.log(`📋 Query type detected: ${analysis.queryType} (confidence: ${(analysis.confidence * 100).toFixed(1)}%)`);
        
        if (analysis.queryType === 'personInformation') {
            console.log('👤 Handling person search...');
            response = await this.handlePersonSearch(userQuery, analysis, response);
        } else if (analysis.queryType === 'pageInformation' || analysis.queryType === 'academicInformation' || 
                   analysis.queryType === 'admissionInformation' || analysis.queryType === 'activityInformation' ||
                   analysis.queryType === 'contactInformation' || analysis.queryType === 'schoolInformation') {
            console.log(`📄 Handling page information request for: ${analysis.intendedPages.join(', ')}`);
            response = await this.handlePageInformationRequest(userQuery, analysis, response);
        } else if (analysis.isGreeting(userQuery)) {
            console.log('👋 Handling greeting...');
            response = this.handleGreeting(userQuery, response);
        } else if (analysis.isFarewell(userQuery)) {
            console.log('👋 Handling farewell...');
            response = this.handleFarewell(userQuery, response);
        } else {
            console.log('❓ Handling generic query...');
            response = await this.handleGenericQuery(userQuery, analysis, response);
        }

        console.log('✅ Response generated successfully');
        
        // Cache the response
        this.responseCache.set(cacheKey, {
            response: response,
            timestamp: Date.now()
        });

        return response;
    }

    /**
     * Handle person search query
     */
    async handlePersonSearch(query, analysis, response) {
        response.responseType = 'personSearch';
        
        // Extract person name from query
        const personName = this.extractPersonName(query);
        console.log('👤 Searching for person:', personName);

        if (!personName) {
            response.content = "I'd be happy to help find information about someone. Could you tell me their name?";
            response.sections = [];
            return response;
        }

        // Search in staff and contact pages
        const results = [];
        for (const page of ['staff', 'contact', 'academics']) {
            const pageData = await this.pageExtractor.extractPageData(page);
            
            // Search for person in staff members
            if (pageData.sections && pageData.staffMembers) {
                for (const member of pageData.staffMembers) {
                    if (this.fuzzyMatch(member.name, personName)) {
                        results.push({
                            page: page,
                            ...member
                        });
                    }
                }
            }

            // Search in contact people
            if (pageData.sections) {
                for (const section of pageData.sections) {
                    if (section.type === 'administration' || section.type === 'teaching-staff') {
                        for (const item of (section.items || [])) {
                            if (typeof item === 'object' && item.name && this.fuzzyMatch(item.name, personName)) {
                                results.push({
                                    page: page,
                                    ...item
                                });
                            }
                        }
                    }
                }
            }
        }

        // Format results
        if (results.length > 0) {
            response.content = `I found ${results.length} match(es) for "${personName}":`;
            response.sections = results.map((r, idx) => ({
                number: idx + 1,
                name: r.name || '',
                position: r.position || r.role || '',
                department: r.department || '',
                phone: r.phone || '',
                email: r.email || '',
                fromPage: r.page
            }));
        } else {
            response.content = `I couldn't find anyone named "${personName}" in our staff directory. Would you like me to help you find something else?`;
            response.sections = [];
        }

        return response;
    }

    /**
     * Handle page information request
     */
    async handlePageInformationRequest(query, analysis, response) {
        response.responseType = 'pageInformation';
        
        const targetPage = analysis.intendedPages[0];
        if (!targetPage) {
            response.content = 'I could not determine which page you wanted information about. Could you clarify?';
            return response;
        }

        console.log('📄 Extracting data from page:', targetPage);
        
        // Extract all data from page
        const pageData = await this.pageExtractor.extractPageData(targetPage);
        
        if (!pageData.hasData) {
            response.content = `I couldn't find detailed information about the ${targetPage} page right now. `;
            response.content += `However, you can visit the ${targetPage} section directly for more information.`;
            return response;
        }

        // Build response from page data
        response.content = `Here's what I found about the ${pageData.title} page:\n\n${pageData.summary}`;
        response.sections = [];
        
        // Add key sections
        for (const section of pageData.sections) {
            if (section.heading && (section.content || section.items?.length > 0)) {
                response.sections.push({
                    heading: section.heading,
                    type: section.type,
                    content: section.content || '',
                    items: section.items || [],
                    count: section.items?.length || 0
                });
            }
        }

        response.metadata = {
            page: targetPage,
            title: pageData.title,
            extractedAt: pageData.extractedAt,
            sectionCount: response.sections.length
        };

        return response;
    }

    /**
     * Handle greeting
     */
    handleGreeting(query, response) {
        response.responseType = 'greeting';
        
        const timeOfDay = this.getTimeOfDay();
        const greetings = {
            'morning': "Good morning! 🌅 Welcome to Iganga SDA Primary School. How can I help you today?",
            'afternoon': "Good afternoon! 😊 I'm here to help. What would you like to know about our school?",
            'evening': "Good evening! 🌙 Welcome! What information can I provide about Iganga SDA?",
            'night': "Hello! 🌃 I'm available to answer your questions about our school."
        };

        response.content = greetings[timeOfDay] || "Hello! 👋 Welcome to Iganga SDA Primary School. How can I help you?";
        response.sections = [];
        
        return response;
    }

    /**
     * Handle farewell
     */
    handleFarewell(query, response) {
        response.responseType = 'farewell';
        
        const farewells = [
            "Goodbye! Thanks for visiting. Have a great day! 👋",
            "See you later! Feel free to ask more questions anytime. 😊",
            "Thank you for chatting! Come back soon! 🎓",
            "Goodbye! Hope we could help. See you again! 👋",
            "Take care! Don't hesitate to reach out if you have more questions. 📚",
            "Bye for now! We're always here to help. 😊",
            "Farewell! Have a wonderful day ahead! ✨",
            "Thanks for chatting with us! Goodbye! 👋"
        ];

        response.content = farewells[Math.floor(Math.random() * farewells.length)];
        response.sections = [];
        
        return response;
    }

    /**
     * Handle generic query
     */
    async handleGenericQuery(query, analysis, response) {
        response.responseType = 'generic';
        
        // If intent not recognized, offer help
        response.content = `I'm not entirely sure what you're looking for. Let me suggest some topics I can help with:\n\n`;
        response.content += `• 📚 Academic information (subjects, classes, curriculum)\n`;
        response.content += `• 👥 Staff directory (find teachers and administrators)\n`;
        response.content += `• 📝 Admission information (requirements, process, fees)\n`;
        response.content += `• 🎮 Activities and sports\n`;
        response.content += `• 🏫 About the school\n`;
        response.content += `• 📞 Contact information\n\n`;
        response.content += `Could you rephrase your question? Or would you like to know about any of these topics?`;
        
        response.sections = [];
        return response;
    }

    /**
     * Check if query is greeting
     */
    isGreeting(query) {
        const greetingKeywords = [
            'hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon',
            'good evening', 'howdy', 'what\'s up', 'how are you', 'howdy there'
        ];
        const lower = query.toLowerCase();
        return greetingKeywords.some(word => lower.includes(word));
    }

    /**
     * Check if query is farewell
     */
    isFarewell(query) {
        const farewellKeywords = [
            'goodbye', 'bye', 'see you', 'farewell', 'take care', 'thanks',
            'thank you', 'gotta go', 'catch you', 'later', 'ciao', 'adios'
        ];
        const lower = query.toLowerCase();
        return farewellKeywords.some(word => lower.includes(word));
    }

    /**
     * Extract person name from query
     */
    extractPersonName(query) {
        // Remove common question starters
        let text = query
            .replace(/^(tell me about|who is|give me|find|search for|look for|information about)\s+/i, '')
            .trim();

        // Remove common suffixes
        text = text
            .replace(/\s+(phone|contact|email|information|details|location)$/i, '')
            .trim();

        return text || null;
    }

    /**
     * Fuzzy match names
     */
    fuzzyMatch(fullName, searchName) {
        if (!fullName || !searchName) return false;
        
        const full = fullName.toLowerCase();
        const search = searchName.toLowerCase();

        // Exact match
        if (full === search) return true;

        // Contains match
        if (full.includes(search) || search.includes(full)) return true;

        // Check if first or last name matches
        const names = full.split(' ');
        return names.some(name => name.includes(search) || search.includes(name));
    }

    /**
     * Get time of day
     */
    getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return 'morning';
        if (hour >= 12 && hour < 17) return 'afternoon';
        if (hour >= 17 && hour < 21) return 'evening';
        return 'night';
    }

    /**
     * Clear cache
     */
    clearCache() {
        this.responseCache.clear();
    }

    /**
     * Get debug info
     */
    getDebugInfo() {
        return {
            initialized: this.initialized,
            cacheSize: this.responseCache.size,
            semanticAnalyzer: !!this.semanticAnalyzer,
            pageExtractor: !!this.pageExtractor
        };
    }
}

// Create global instance
const unifiedResponseEngine = new UnifiedResponseEngine();
