#!/usr/bin/env node

/**
 * ============================================================================
 * UNIFIED RESPONSE ENGINE - COMPREHENSIVE DEBUGGING GUIDE
 * ============================================================================
 * 
 * PROBLEM: Chatbot is still returning responses from Enhanced Chatbot (keyword-based)
 * instead of Unified Response Engine (semantic NLP)
 * 
 * SYMPTOM: 
 * - "any events at school" returns "🏫 School Facilities" 
 * - Response says "(From school facilities page)"
 * - Should return "Activities" page information instead
 * 
 * SOLUTION: This guide helps identify WHERE in the initialization chain
 * the system is failing.
 * 
 * ============================================================================
 */

// ============================================================================
// STEP 1: CHECK MODULE LOADING
// ============================================================================
console.log("\n");
console.log("================== STEP 1: MODULE LOADING ==================");
console.log("");

console.log("Checking if modules are loaded globally...\n");

const modules = [
    'semanticQueryAnalyzer',
    'pageDataExtractor', 
    'unifiedResponseEngine',
    'enhancedChatbot',
    'nlpEngine'
];

const moduleStatus = {};
for (const module of modules) {
    const exists = typeof window[module] !== 'undefined';
    moduleStatus[module] = exists;
    const icon = exists ? '✅' : '❌';
    console.log(`  ${icon} window.${module}: ${exists ? 'LOADED' : 'NOT FOUND'}`);
}

console.log("");

// ============================================================================
// STEP 2: CHECK UNIFIED RESPONSE ENGINE STATUS
// ============================================================================
console.log("================== STEP 2: URE INITIALIZATION ==================");
console.log("");

if (!moduleStatus.unifiedResponseEngine) {
    console.log("❌ CRITICAL: Unified Response Engine not loaded!");
    console.log("   Check that unified-response-engine.js is loaded in chatbot.html");
} else {
    const ure = window.unifiedResponseEngine;
    console.log(`Unified Response Engine Status:`);
    console.log(`  initialized: ${ure.initialized}`);
    console.log(`  semanticAnalyzer: ${ure.semanticAnalyzer ? 'Connected ✅' : 'NULL ❌'}`);
    console.log(`  pageExtractor: ${ure.pageExtractor ? 'Connected ✅' : 'NULL ❌'}`);
    
    if (!ure.initialized) {
        console.log("\n⚠️  URE is NOT initialized. Attempting retry...");
        ure.retryInit();
        console.log(`  After retry: initialized = ${ure.initialized}`);
        
        if (ure.initialized) {
            console.log("✅ Retry successful!");
        } else {
            console.log("❌ Retry failed. Checking components:");
            console.log(`   - semanticAnalyzer: ${ure.semanticAnalyzer ? '✅' : '❌'}`);
            console.log(`   - pageExtractor: ${ure.pageExtractor ? '✅' : '❌'}`);
        }
    }
}

console.log("");

// ============================================================================
// STEP 3: TEST SEMANTIC ANALYZER
// ============================================================================
console.log("================== STEP 3: SEMANTIC ANALYZER TEST ==================");
console.log("");

if (!moduleStatus.semanticQueryAnalyzer) {
    console.log("❌ Semantic Query Analyzer not loaded!");
} else {
    const test_queries = [
        'any events at school',
        'any upcoming events at school',
        'tell me about academics',
        'activities page'
    ];
    
    console.log("Testing semantic analysis on sample queries:\n");
    
    for (const query of test_queries) {
        const analysis = window.semanticQueryAnalyzer.analyzeQuery(query);
        
        console.log(`📝 Query: "${query}"`);
        console.log(`   Type: ${analysis.queryType}`);
        console.log(`   Pages: ${analysis.intendedPages.join(', ')}`);
        console.log(`   Confidence: ${(analysis.confidence * 100).toFixed(1)}%`);
        console.log(`   Page Extracted: ${analysis.debugInfo.pageExtracted || 'None'}`);
        console.log("");
    }
}

console.log("");

// ============================================================================
// STEP 4: TEST FULL RESPONSE GENERATION
// ============================================================================
console.log("================== STEP 4: FULL RESPONSE GENERATION ==================");
console.log("");

if (!moduleStatus.unifiedResponseEngine) {
    console.log("❌ Cannot test - Unified Response Engine not loaded");
} else if (!window.unifiedResponseEngine.initialized) {
    console.log("❌ Cannot test - Unified Response Engine not initialized");
    console.log("   Check console logs above for initialization errors");
} else {
    console.log("Testing complete response generation...\n");
    
    const testQuery = 'any events at school';
    console.log(`🤔 Processing: "${testQuery}"\n`);
    
    window.unifiedResponseEngine.generateResponse(testQuery).then(response => {
        console.log("✅ Response received!\n");
        console.log(`Response Type: ${response.responseType}`);
        console.log(`Confidence: ${(response.confidence * 100).toFixed(1)}%`);
        console.log(`Content Length: ${response.content.length} characters`);
        console.log(`Sections: ${response.sections.length}`);
        console.log("\nContent Preview:");
        console.log(response.content.substring(0, 200) + "...");
        
        if (response.sections.length > 0) {
            console.log("\nSections Found:");
            response.sections.forEach((s, i) => {
                console.log(`  ${i+1}. ${s.heading || 'Unnamed'}`);
            });
        }
    }).catch(error => {
        console.error("❌ Error generating response:");
        console.error(error);
    });
}

console.log("");

// ============================================================================
// STEP 5: CHECK FALLBACK SYSTEM
// ============================================================================
console.log("================== STEP 5: FALLBACK SYSTEM CHECK ==================");
console.log("");

if (!moduleStatus.enhancedChatbot) {
    console.log("❌ Enhanced Chatbot not loaded");
} else {
    const ec = window.enhancedChatbot;
    console.log(`Enhanced Chatbot Status:`);
    console.log(`  isInitialized: ${ec.isInitialized}`);
    console.log(`  This is the LEGACY KEYWORD-BASED system`);
    console.log(`  If responses come from here, Unified Engine failed to init`);
}

console.log("");

// ============================================================================
// STEP 6: DIAGNOSTIC SUMMARY
// ============================================================================
console.log("================== DIAGNOSTIC SUMMARY ==================");
console.log("");

if (!moduleStatus.unifiedResponseEngine) {
    console.log("🔴 CRITICAL ISSUE: Unified Response Engine not loaded");
    console.log("   ACTION: Verify unified-response-engine.js is included in chatbot.html");
} else if (!window.unifiedResponseEngine.initialized) {
    console.log("🟡 WARNING: Unified Response Engine created but not initialized");
    
    if (!window.unifiedResponseEngine.semanticAnalyzer) {
        console.log("   CAUSE: semanticQueryAnalyzer not available");
        console.log("   ACTION: Ensure semantic-query-analyzer.js loads BEFORE unified-response-engine.js");
    }
    if (!window.unifiedResponseEngine.pageExtractor) {
        console.log("   CAUSE: pageDataExtractor not available");
        console.log("   ACTION: Ensure page-data-extractor.js loads BEFORE unified-response-engine.js");
    }
} else {
    console.log("🟢 GOOD: Unified Response Engine is initialized and ready");
    console.log("   Check the Step 4 response to verify semantic understanding");
}

console.log("");
console.log("================== END DIAGNOSTIC ==================\n");

// ============================================================================
// ADDITIONAL DEBUGGING - Check what system actually responds
// ============================================================================
console.log("================== CHECKING WHICH SYSTEM RESPONDS ==================");
console.log("");

if (moduleStatus.unifiedResponseEngine && window.unifiedResponseEngine.initialized) {
    console.log("✅ Unified Response Engine is ready");
    console.log("   Your chatbot SHOULD be using semantic understanding");
    console.log("   If not, check sendMessage() in chatbot.js");
} else {
    console.log("❌ Unified Response Engine is NOT ready");
    console.log("   Your chatbot WILL fall back to Enhanced Chatbot (keyword-based)");
    console.log("   This explains the wrong answers!");
}

console.log("");
console.log("================== NEXT STEPS ==================");
console.log("");
console.log("1. Run this diagnostic in your browser console (F12)");
console.log("2. Check which modules are missing or not initialized");
console.log("3. Fix the script loading order in chatbot.html if needed");
console.log("4. Run this diagnostic again to verify fixes");
console.log("5. Test actual chatbot queries to confirm behavior change");
console.log("");
