/**
 * Chatbot UI and Logic Controller
 * This file manages the chatbot interface, message handling, and user interactions
 */

class SchoolChatbot {
    /**
     * Initialize the chatbot with configuration
     */
    constructor() {
        // Chatbot configuration
        this.isOpen = false;
        this.messages = [];
        this.elementIds = {
            container: "chatbot-container",
            icon: "chatbot-icon",
            header: "chatbot-header",
            messagesContainer: "chatbot-messages",
            inputContainer: "chatbot-input-container",
            inputField: "chatbot-input",
            sendButton: "chatbot-send-btn",
            closeButton: "chatbot-close-btn",
            minimizeButton: "chatbot-minimize-btn"
        };

        // Random greeting messages organized by time of day
        this.greetingsByTimeOfDay = {
            morning: [
                "🌅 Good morning! Welcome to Iganga SDA Primary School. How can I help you today?",
                "☀️ Good morning! I'm your School Assistant. What would you like to know about Iganga SDA?",
                "🌞 Good morning! Hope you had a great start to your day. What can I help you with?",
                "👋 Rise and shine! Welcome to Iganga SDA. How can I assist you today?",
                "☕ Good morning! Ready to explore Iganga SDA? Ask me anything!",
                "🌄 Good morning! I'm here to help you learn more about our school.",
                "✨ Good morning! Welcome to Iganga SDA Primary School. Let's get started!",
                "📚 Good morning! What would you like to know about our academics and programs?"
            ],
            afternoon: [
                "☀️ Good afternoon! Welcome to Iganga SDA Primary School. How can I help you?",
                "🎓 Good afternoon! I'm your School Assistant. What would you like to know?",
                "😊 Good afternoon! I'm here to help. Ask me anything about our school.",
                "🏫 Good afternoon! Welcome to Iganga SDA. What information do you need?",
                "✨ Good afternoon! Great to see you. How can I assist you today?",
                "💡 Good afternoon! Ask me about our programs, staff, or activities.",
                "🌟 Good afternoon! Welcome back! What can I explore with you today?",
                "👌 Good afternoon! I'm ready to answer your questions about Iganga SDA."
            ],
            evening: [
                "🌅 Good evening! Welcome to Iganga SDA Primary School. How can I help you?",
                "⭐ Good evening! I'm your School Assistant. What would you like to know?",
                "🌙 Good evening! Feel free to ask me anything about our school.",
                "✨ Good evening! Welcome to Iganga SDA. What information do you need?",
                "🏫 Good evening! Great to see you. How can I assist you today?",
                "📚 Good evening! I'm here to help. Ask me about our academics and more.",
                "💫 Good evening! Welcome! What would you like to explore?",
                "🌟 Good evening! Ready to answer all your questions about Iganga SDA."
            ],
            night: [
                "🌙 Hello! Welcome to Iganga SDA Primary School. How can I help you?",
                "⭐ Hi there! I'm your School Assistant. What would you like to know?",
                "✨ Hello! I'm here to help. Ask me anything about our school.",
                "🌃 Welcome to Iganga SDA. What information do you need tonight?",
                "🎓 Hi! Great to see you. How can I assist you?",
                "💡 Hello! Ask me about our programs, staff, facilities, or anything else.",
                "👋 Welcome! Whether you're curious about academics or admissions, I'm here!",
                "🌟 Hi! I'm ready to help you learn about Iganga SDA Primary School."
            ]
        };
        
        // Get time-specific greeting
        this.initialMessage = this.getRandomGreeting();
        
        // Drag functionality variables
        this.isDragging = false;
        this.dragStartX = 0;
        this.dragStartY = 0;
        this.dragOffsetX = 0;
        this.dragOffsetY = 0;
    }

    /**
     * Detect time of day
     * Returns: 'morning', 'afternoon', 'evening', or 'night'
     */
    getTimeOfDay() {
        const hour = new Date().getHours();
        
        if (hour >= 5 && hour < 12) {
            return 'morning';      // 5 AM - 11:59 AM
        } else if (hour >= 12 && hour < 17) {
            return 'afternoon';    // 12 PM - 4:59 PM
        } else if (hour >= 17 && hour < 21) {
            return 'evening';      // 5 PM - 8:59 PM
        } else {
            return 'night';        // 9 PM - 4:59 AM
        }
    }

    /**
     * Get a random greeting message based on time of day
     * Picks randomly from the appropriate time-based greeting array
     */
    getRandomGreeting() {
        const timeOfDay = this.getTimeOfDay();
        const greetingsForTime = this.greetingsByTimeOfDay[timeOfDay];
        const randomIndex = Math.floor(Math.random() * greetingsForTime.length);
        return greetingsForTime[randomIndex];
    }

    /**
     * Initialize the chatbot UI and event listeners
     * Call this method after DOM is loaded
     * NOW: Waits for enhanced chatbot to initialize before being ready
     */
    async init() {
        // Check if chatbot container exists
        const container = document.getElementById(this.elementIds.container);
        const icon = document.getElementById(this.elementIds.icon);
        
        if (!container) {
            console.error("❌ Chatbot container not found. Make sure chatbot.html is properly loaded.");
            return false;
        }

        if (!icon) {
            console.error("❌ Chatbot icon not found. Make sure chatbot.html is properly loaded.");
            return false;
        }

        // Set up event listeners
        this.setupEventListeners();

        // Restore saved icon position
        this.restoreIconPosition();

        // Add initial greeting message to chat
        this.addMessage(this.initialMessage, "bot");

        // Wait for enhanced chatbot to initialize (critical for real-time content!)
        console.log("⏳ Waiting for Enhanced Chatbot to initialize...");
        try {
            if (typeof enhancedChatbot !== 'undefined') {
                // Wait up to 5 seconds for initialization
                let waitCount = 0;
                while (!enhancedChatbot.isInitialized && waitCount < 50) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                    waitCount++;
                }
                
                if (enhancedChatbot.isInitialized) {
                    console.log("✅ Enhanced Chatbot initialized successfully!");
                } else {
                    console.warn("⚠️ Enhanced Chatbot took too long to initialize, will use as it loads...");
                    // Still try to initialize it
                    if (typeof enhancedChatbot.initialize === 'function') {
                        enhancedChatbot.initialize().catch(err => {
                            console.error("Failed to initialize enhanced chatbot:", err);
                        });
                    }
                }
            } else {
                console.warn("⚠️ Enhanced Chatbot not available yet, will fall back to static KB");
            }
        } catch (error) {
            console.error("Error waiting for Enhanced Chatbot:", error);
        }

        console.log("✅ Chatbot initialized successfully!");
        return true;
    }

    /**
     * Set up all event listeners for chatbot interactions
     */
    setupEventListeners() {
        console.log("🔧 Setting up event listeners...");

        // Chatbot icon click to toggle (but NOT when dragging!)
        const icon = document.getElementById(this.elementIds.icon);
        if (icon) {
            console.log("✓ Icon element found, attaching click listeners");
            
            // Click event - only toggle if not dragging
            icon.addEventListener("click", (e) => {
                // Check if icon was just dragged - if so, don't toggle
                if (this.isDragging) {
                    console.log("🖱️ Icon was dragged, skipping toggle");
                    return;
                }
                
                console.log("🖱️ Icon clicked");
                e.stopPropagation();
                this.toggleChat();
            });
            
            // Also handle touch events for mobile - but not if dragging
            icon.addEventListener("touchend", (e) => {
                if (this.isDragging) {
                    console.log("👆 Icon was dragged, skipping toggle");
                    return;
                }
                
                console.log("👆 Icon touched");
                e.stopPropagation();
                e.preventDefault();
                this.toggleChat();
            });
        } else {
            console.warn("⚠️ Icon element NOT found");
        }

        // Send button click
        const sendBtn = document.getElementById(this.elementIds.sendButton);
        if (sendBtn) {
            console.log("✓ Send button found");
            sendBtn.addEventListener("click", () => this.sendMessage());
        } else {
            console.warn("⚠️ Send button NOT found");
        }

        // Enter key to send message
        const inputField = document.getElementById(this.elementIds.inputField);
        if (inputField) {
            console.log("✓ Input field found");
            inputField.addEventListener("keypress", (e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        } else {
            console.warn("⚠️ Input field NOT found");
        }

        // Close button
        const closeBtn = document.getElementById(this.elementIds.closeButton);
        if (closeBtn) {
            console.log("✓ Close button found");
            closeBtn.addEventListener("click", () => this.toggleChat());
        } else {
            console.warn("⚠️ Close button NOT found");
        }

        // Minimize button
        const minimizeBtn = document.getElementById(this.elementIds.minimizeButton);
        if (minimizeBtn) {
            console.log("✓ Minimize button found");
            minimizeBtn.addEventListener("click", () => this.toggleChat());
        } else {
            console.warn("⚠️ Minimize button NOT found");
        }

        // Prevent closing when clicking inside the chatbot
        const container = document.getElementById(this.elementIds.container);
        if (container) {
            console.log("✓ Container found");
            container.addEventListener("click", (e) => {
                e.stopPropagation();
            });
        } else {
            console.warn("⚠️ Container NOT found");
        }

        console.log("✅ Event listeners setup complete!");
        
        // Set up dragging functionality for the icon
        this.setupDragFunctionality();
    }

    /**
     * Set up drag functionality for the chatbot icon
     * Allows users to drag the icon anywhere on the screen
     * IMPORTANT: Drag and drop are INDEPENDENT from opening the chatbot
     */
    setupDragFunctionality() {
        const icon = document.getElementById(this.elementIds.icon);
        if (!icon) return;

        // Mouse down - start drag
        icon.addEventListener("mousedown", (e) => this.onDragStart(e, icon));
        
        // Touch start - start drag on mobile
        icon.addEventListener("touchstart", (e) => this.onDragStart(e, icon));

        // Mouse move - drag
        document.addEventListener("mousemove", (e) => this.onDragMove(e, icon));
        
        // Touch move - drag on mobile
        document.addEventListener("touchmove", (e) => this.onDragMove(e, icon), { passive: false });

        // Mouse up - end drag
        document.addEventListener("mouseup", () => this.onDragEnd(icon));
        
        // Touch end - end drag on mobile
        document.addEventListener("touchend", () => this.onDragEnd(icon));

        console.log("✓ Drag functionality enabled for chatbot icon");
    }

    /**
     * Handle drag start event
     */
    onDragStart(e, element) {
        // Only start dragging with left mouse button
        if (e.type === "mousedown" && e.button !== 0) return;
        
        this.isDragging = true;
        element.classList.add("dragging");
        element.style.cursor = "grabbing";

        // Get correct coordinates for mouse or touch
        const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

        // Get current position
        const rect = element.getBoundingClientRect();
        
        // Calculate offset between click point and element position
        this.dragStartX = clientX;
        this.dragStartY = clientY;
        this.dragOffsetX = rect.left;
        this.dragOffsetY = rect.top;

        console.log("🖱️ Drag started at:", { x: clientX, y: clientY });
    }

    /**
     * Handle drag move event
     */
    onDragMove(e, element) {
        if (!this.isDragging) return;

        e.preventDefault();

        // Get current coordinates
        const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

        // Calculate new position
        const newX = this.dragOffsetX + (clientX - this.dragStartX);
        const newY = this.dragOffsetY + (clientY - this.dragStartY);

        // Keep icon within viewport bounds - with responsive margins for smaller screens
        const marginX = Math.max(10, window.innerWidth * 0.02);
        const marginY = Math.max(10, window.innerHeight * 0.02);
        
        const maxX = window.innerWidth - element.offsetWidth - marginX;
        const maxY = window.innerHeight - element.offsetHeight - marginY;

        const boundedX = Math.max(marginX, Math.min(newX, maxX));
        const boundedY = Math.max(marginY, Math.min(newY, maxY));

        // Update position using absolute positioning
        element.style.position = "fixed";
        element.style.left = boundedX + "px";
        element.style.top = boundedY + "px";
        element.style.bottom = "auto";
        element.style.right = "auto";
    }

    /**
     * Handle drag end event
     */
    onDragEnd(element) {
        if (!this.isDragging) return;

        this.isDragging = false;
        element.classList.remove("dragging");
        element.style.cursor = "grab";

        // Save position to localStorage for persistence across page reloads
        const position = {
            x: element.style.left,
            y: element.style.top
        };
        localStorage.setItem("chatbot-icon-position", JSON.stringify(position));
        console.log("💾 Saved icon position:", position);
    }

    /**
     * Toggle the chatbot open/closed state
     */
    toggleChat() {
        const container = document.getElementById(this.elementIds.container);
        const icon = document.getElementById(this.elementIds.icon);

        if (!container || !icon) {
            console.error("❌ Chatbot elements not found during toggle:", {
                container: !!container,
                icon: !!icon
            });
            return;
        }

        this.isOpen = !this.isOpen;
        console.log(`📌 Chatbot toggled: ${this.isOpen ? "OPENING ✔️" : "CLOSING ✔️"}`);
        console.log("Container classes:", container.className);
        console.log("Icon display style:", icon.style.display);

        if (this.isOpen) {
            // Open chat
            console.log("🔓 Adding 'open' class to container");
            container.classList.add("open");
            icon.style.display = "none";
            container.setAttribute("aria-hidden", "false");

            // Add a new random greeting message when opening the chatbot
            const greetingMessage = this.getRandomGreeting();
            this.addMessage(greetingMessage, "bot");

            // Focus on input field
            setTimeout(() => {
                const inputField = document.getElementById(this.elementIds.inputField);
                if (inputField) {
                    inputField.focus();
                    console.log("💬 Input field focused");
                }
            }, 300);
        } else {
            // Close chat
            console.log("🔒 Removing 'open' class from container");
            container.classList.remove("open");
            icon.style.display = "flex";
            container.setAttribute("aria-hidden", "true");
        }
    }

    /**
     * Send user message and get bot response (now with async support)
     * NOW: Handles real-time content extraction and maintains conversation continuity
     */
    async sendMessage() {
        const inputField = document.getElementById(this.elementIds.inputField);
        if (!inputField) return;

        const userMessage = inputField.value.trim();

        // Don't send empty messages
        if (userMessage === "") return;

        // Add user message to chat
        this.addMessage(userMessage, "user");

        // Clear input field
        inputField.value = "";

        // Show thinking indicator
        const thinkingId = this.addMessage("🤔 Thinking...", "bot");

        // Get chatbot response using Unified Response Engine (PRIMARY - ONLY SYSTEM)
        try {
            // CRITICAL: Log which system will be used BEFORE processing
            console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
            console.log("USER QUERY:", userMessage);
            console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
            
            // Force re-initialization check - try to connect modules if not already initialized
            if (typeof unifiedResponseEngine !== 'undefined' && !unifiedResponseEngine.initialized) {
                console.log("⚠️ Unified Response Engine exists but not initialized. Attempting retry...");
                unifiedResponseEngine.retryInit();
            }
            
            // Wait a moment for async script loading to complete (if needed)
            if (typeof unifiedResponseEngine !== 'undefined' && !unifiedResponseEngine.initialized) {
                console.warn("⚠️ URE still not initialized, waiting 50ms for async loads...");
                await new Promise(resolve => setTimeout(resolve, 50));
                if (typeof unifiedResponseEngine !== 'undefined' && !unifiedResponseEngine.initialized) {
                    unifiedResponseEngine.retryInit();
                }
            }
            
            // Check system availability
            const systemStatus = {
                unifiedEngine: typeof unifiedResponseEngine !== 'undefined' ? unifiedResponseEngine.initialized : false,
                enhancedChatbot: typeof enhancedChatbot !== 'undefined' ? enhancedChatbot.isInitialized : false,
                staticKB: typeof getChatbotResponse !== 'undefined'
            };
            
            console.log("SYSTEM STATUS:");
            console.log("  Unified Response Engine:", systemStatus.unifiedEngine ? "✅ READY" : "❌ NOT READY");
            console.log("  Enhanced Chatbot:", systemStatus.enhancedChatbot ? "⚠️ Available" : "❌ Not available");
            console.log("  Static KB:", systemStatus.staticKB ? "⚠️ Available" : "❌ Not available");
            
            // Use ONLY Unified Response Engine (semantic understanding + NLP)
            if (systemStatus.unifiedEngine) {
                console.log("\n✅ USING: Unified Response Engine (SEMANTIC NLP)");
                
                const response = await unifiedResponseEngine.generateResponse(userMessage);
                
                console.log("📊 Response generated:", {
                    type: response.responseType,
                    confidence: (response.confidence * 100).toFixed(1) + '%',
                    sections: response.sections.length,
                    intendedPages: response.queryAnalysis.intendedPages
                });
                
                // Format response
                let displayMessage = response.content;
                
                // Add sections if available
                if (response.sections && response.sections.length > 0) {
                    displayMessage += "\n\n";
                    
                    for (const section of response.sections) {
                        if (section.heading) {
                            displayMessage += `\n📌 ${section.heading}:\n`;
                        }
                        
                        if (section.content) {
                            displayMessage += `${section.content}\n`;
                        }
                        
                        if (section.items && Array.isArray(section.items)) {
                            section.items.forEach((item, idx) => {
                                if (typeof item === 'string') {
                                    displayMessage += `  • ${item}\n`;
                                } else if (typeof item === 'object') {
                                    displayMessage += `  • ${item.name || item.title || JSON.stringify(item)}\n`;
                                }
                            });
                        }
                    }
                }
                
                // Add confidence indicator for transparency
                if (response.confidence < 0.6) {
                    displayMessage += `\n\n⚠️ (Moderate confidence - please verify)`;
                } else if (response.confidence >= 0.85) {
                    displayMessage += `\n\n✅ (High confidence)`;
                }
                
                // Add debug info in console only
                console.log("Semantic Analysis:", unifiedResponseEngine.semanticAnalyzer.getDebugInfo(response.queryAnalysis));
                
                this.removeMessage(thinkingId);
                this.addMessage(displayMessage, "bot");
            } 
            // Fallback only if Unified Response Engine not initialized
            else if (systemStatus.enhancedChatbot) {
                console.warn("⚠️ WARNING: FALLING BACK TO ENHANCED CHATBOT (LEGACY KEYWORD SYSTEM)");
                console.warn("   This means Unified Response Engine failed to initialize!");
                
                const botResponse = await enhancedChatbot.getResponse(userMessage);
                let displayMessage = botResponse.response;
                
                if (botResponse.source === 'real-time-content') {
                    displayMessage += `\n\n✅ (Real-time data)`;
                } else if (botResponse.source === 'static-kb') {
                    displayMessage += `\n\n📖 (From knowledge base)`;
                }
                
                this.removeMessage(thinkingId);
                this.addMessage(displayMessage, "bot");
            } 
            // Last resort
            else if (systemStatus.staticKB) {
                console.error("❌ CRITICAL: USING STATIC KB (ANCIENT FALLBACK)");
                console.error("   Both Unified Engine and Enhanced Chatbot failed!");
                
                const botResponse = getChatbotResponse(userMessage);
                this.removeMessage(thinkingId);
                this.addMessage(botResponse, "bot");
            }
            // LAST RESORT
            else {
                const fallbackMsg = "I'm having trouble accessing my response system. Please try again.";
                console.warn("⚠️ All chatbot systems unavailable");
                
                this.removeMessage(thinkingId);
                this.addMessage(fallbackMsg, "bot");
            }
        } catch (error) {
            console.error("Error in sendMessage:", error);
            this.removeMessage(thinkingId);
            this.addMessage("Sorry, I encountered an error. Please try again.", "bot");
        }
    }

    /**
     * Add a message to the chat display
     * @param {string} message - The message text
     * @param {string} sender - Either "user" or "bot"
     * @returns {string} - Message ID for tracking
     */
    addMessage(message, sender) {
        const messagesContainer = document.getElementById(this.elementIds.messagesContainer);
        if (!messagesContainer) return null;

        // Create unique message ID
        const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        // Create message element
        const messageElement = document.createElement("div");
        messageElement.className = `chatbot-message ${sender}-message`;
        messageElement.id = messageId;

        // Create message content
        const messageContent = document.createElement("div");
        messageContent.className = "chatbot-message-content";
        messageContent.textContent = message;

        // Handle multiline messages with line breaks and markdown
        messageContent.innerHTML = message
            .replace(/\n/g, "<br>")
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(.*?)\*/g, "<em>$1</em>");

        messageElement.appendChild(messageContent);

        // Add to messages container
        messagesContainer.appendChild(messageElement);

        // Auto-scroll to latest message
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Store message in history
        this.messages.push({
            sender: sender,
            text: message,
            timestamp: new Date(),
            id: messageId
        });

        return messageId;
    }

    /**
     * Remove a message from the chat display
     * @param {string} messageId - The message ID to remove
     */
    removeMessage(messageId) {
        if (!messageId) return;
        
        const messageElement = document.getElementById(messageId);
        if (messageElement) {
            messageElement.remove();
        }

        // Remove from history
        this.messages = this.messages.filter(msg => msg.id !== messageId);
    }

    /**
     * Clear chat history
     */
    clearChat() {
        this.messages = [];
        const messagesContainer = document.getElementById(this.elementIds.messagesContainer);
        if (messagesContainer) {
            messagesContainer.innerHTML = "";
            // Add initial greeting again
            this.addMessage(this.initialMessage, "bot");
        }
    }

    /**
     * Export chat history as text
     * @returns {string} - Chat history formatted as text
     */
    exportChatHistory() {
        let history = "=== Iganga SDA School Chatbot - Conversation History ===\n\n";
        history += `Date: ${new Date().toLocaleString()}\n\n`;

        this.messages.forEach((msg) => {
            const sender = msg.sender === "user" ? "You" : "School Assistant";
            history += `${sender}: ${msg.text}\n\n`;
        });

        return history;
    }
}

/**
 * Global chatbot instance
 * This is used throughout the application
 */
let schoolChatbot;

/**
 * Waits for an element to exist in the DOM, then executes callback
 * This handles async loading scenarios
 */
function waitForElement(selector, timeout = 10000) {
    return new Promise((resolve, reject) => {
        const element = document.querySelector(selector);
        
        if (element) {
            resolve(element);
            return;
        }

        const observer = new MutationObserver(() => {
            const element = document.querySelector(selector);
            if (element) {
                observer.disconnect();
                resolve(element);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        setTimeout(() => {
            observer.disconnect();
            reject(new Error(`Element ${selector} not found within ${timeout}ms`));
        }, timeout);
    });
}

/**
 * Initialize chatbot when chatbot elements are loaded
 * This handles both DOMContentLoaded and async script loading
 */
async function initializeChatbot() {
    try {
        // Wait for the chatbot icon to be loaded
        await waitForElement('#chatbot-icon');
        
        // Small delay to ensure all chatbot elements are fully loaded
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Create and initialize chatbot instance (now async!)
        schoolChatbot = new SchoolChatbot();
        await schoolChatbot.init();

        // Log that chatbot is ready
        console.log("✅ School Chatbot is ready to help!");
        console.log("Chatbot icon ID:", document.getElementById("chatbot-icon") ? "✓ FOUND" : "✗ NOT FOUND");
        console.log("Chatbot container ID:", document.getElementById("chatbot-container") ? "✓ FOUND" : "✗ NOT FOUND");
    } catch (error) {
        console.error("❌ Error initializing chatbot:", error);
    }
}

// Initialize chatbot when this script loads
// This handles all scenarios: early load, late load, DOMContentLoaded, or document already loaded
(function() {
    console.log("📍 Chatbot script loaded, initializing...");

    // Scenario 1: Document still loading
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            console.log("📍 DOMContentLoaded event fired, initializing chatbot");
            setTimeout(initializeChatbot, 100);
        });
    } else {
        // Scenario 2: Document already loaded (most common with async loading)
        console.log("📍 Document already loaded, initializing chatbot immediately");
        setTimeout(initializeChatbot, 100);
    }

    // Scenario 3: Backup initialization after a short delay
    // This ensures chatbot initializes even if nothing above works
    setTimeout(() => {
        if (!schoolChatbot) {
            console.log("📍 Backup initialization triggered");
            initializeChatbot();
        }
    }, 500);
})();
