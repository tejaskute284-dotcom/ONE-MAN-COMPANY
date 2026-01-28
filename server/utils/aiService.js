// Smart AI Service: Gemini ONLY -> Pollinations (Free)
// + Pollinations.ai for Images
const axios = require('axios');
const { searchWeb } = require('./searchService');

const simulateAIResponse = async (prompt, context) => {
    // 1. IMAGE GENERATION (Gemini Enhanced + Pollinations)
    if (context === 'image_generation') {
        let finalPrompt = prompt;
        const randomSeed = Math.floor(Math.random() * 1000000);

        // Try to Enhance Prompt with Gemini
        if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.length > 5) {
            try {
                const { GoogleGenerativeAI } = await import('@google/generative-ai');
                const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
                const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

                const enhancementInstruction = `You are an expert AI Art Director. 
                Rewrite the following user prompt into a highly detailed, descriptive text-to-image prompt.
                Focus on lighting, style (e.g., cyberpunk, cinematic, photorealistic), composition, and mood.
                Keep it under 40 words.
                User Prompt: "${prompt}"`;

                const result = await model.generateContent(enhancementInstruction);
                finalPrompt = result.response.text().trim();
                console.log(`[Image Gen] Gemini Enhanced: "${prompt}" -> "${finalPrompt}"`);
            } catch (e) {
                console.error("[Image Gen] Gemini Enhancement Failed (using raw prompt):", e.message);
            }
        }

        const encodedPrompt = encodeURIComponent(finalPrompt);
        // Upgraded to FLUX model for better quality
        return `https://image.pollinations.ai/prompt/${encodedPrompt}?seed=${randomSeed}&width=1024&height=1024&model=flux&nologo=true`;
    }

    // 2. REAL-TIME DATA (Web Search)
    let augmentedContext = `Context: ${context}.`;
    const lowerPrompt = prompt.toLowerCase();

    // Improved detection for real-time queries
    const isRealTime = lowerPrompt.includes('news') ||
        lowerPrompt.includes('latest') ||
        lowerPrompt.includes('price') ||
        lowerPrompt.includes('current') ||
        lowerPrompt.includes('today') ||
        lowerPrompt.includes('who is') ||
        lowerPrompt.includes('what happened') ||
        lowerPrompt.includes('weather');

    if (isRealTime) {
        try {
            console.log(`[Real-Time] Triggering Web Search for: "${prompt}"`);
            const searchResults = await searchWeb(prompt);
            augmentedContext += `\n\n[REAL-TIME WEB DATA SOURCE]:\n${searchResults}\n\nINSTRUCTION: Use the above real-time data to answer the user's question accurately. Cite the source if possible. If the data is missing, say so.`;
        } catch (e) {
            console.error("Search failed:", e.message);
        }
    }

    // SYSTEM INSTRUCTION: Dynamic based on context
    let systemInstruction;
    switch (context) {
        case 'email_reply':
            // Assuming 'prompt' contains the email content to reply to
            systemInstruction = `You are a professional executive assistant. Draft a polite, concise, and professional email reply to the following received message: "${prompt}". The tone should be business-casual. Sign off as 'OneManCo AI'.`;
            break;

        case 'strategy':
            systemInstruction = `You are a Strategic Business Advisor. Create a detailed execution flowchart for the following goal: "${prompt}".
            
            IMPORTANT: Use Mermaid.js syntax.
            Start with 'graph TD'.
            Use rectangular nodes [ ] and decision diamonds { }.
            Connect steps logically.
            Return ONLY the raw mermaid code. Do NOT wrap in markdown blocks like \`\`\`mermaid.
            Example:
            graph TD
            A[Start] --> B{Decision}
            B -->|Yes| C[Do This]
            B -->|No| D[Do That]`;
            break;

        case 'website_builder':
            // Handle both simple string prompts and rich JSON prompts
            let requestData = { topic: prompt, theme: 'Modern', features: {} };
            try {
                if (prompt.trim().startsWith('{')) {
                    requestData = JSON.parse(prompt);
                }
            } catch (e) {
                // Keep default if parse fails
            }

            const featureList = Object.keys(requestData.features || {})
                .filter(k => requestData.features[k])
                .join(', ');

            systemInstruction = `You are an expert AI Website Builder.
            Create a single-file, responsive HTML landing page for: "${requestData.topic}".
            
            Theme: ${requestData.theme}
            Required Sections: ${featureList}

            Rules:
            1. Use TailwindCSS via CDN for styling.
            2. Design Aesthetic: ${requestData.theme} (e.g., if Cyberpunk: dark mode, neon colors, glitch effects. If corporate: clean, blue/grey, professional).
            3. Include these exact sections if requested: ${featureList}.
            4. Return ONLY the raw HTML code. Do not include markdown backticks (e.g. \`\`\`html). Do not include explanations.
            5. Ensure the HTML is standard and runnable in an iframe.
            6. Add dummy images from unsplash source if needed (e.g. https://source.unsplash.com/random/800x600?${requestData.topic}).`;
            break;

        // --- STARTUP SUITE DETAILED PROMPTS ---
        case 'pitch_deck':
            systemInstruction = `You are a Tier-1 Venture Capital Analyst. Create a structure for a 10-slide Investor Pitch Deck for: "${prompt}".
            Format the output clearly with Slide Numbers and Content Bullets.
            Structure:
            1. Title Slide (Catchy Name + Tagline)
            2. Problem (The Pain Point)
            3. Solution (The Value Prop)
            4. Market Size (TAM/SAM/SOM)
            5. Product (How it works)
            6. Business Model (How we make money)
            7. Go-To-Market (Strategy)
            8. Competition (Why we win)
            9. Team (Who we are)
            10. Ask (Funding Amount & Use of Funds)
            Provide realistic, hypothetical data for the market and business model sections to make it substantial.`;
            break;

        case 'business_plan':
            systemInstruction = `You are a Senior Strategic Consultant. Write a specific section of a Business Plan for: "${prompt}".
            Tone: Formal, Strategic, and Data-Driven.
            If the user input is a specific section name (e.g., "Executive Summary"), write that. If it's a general idea, write the "Executive Summary" and "Market Analysis" sections.
            Focus on Unique Selling Propositions (USPs) and clear financial logic.`;
            break;

        case 'press_release':
            systemInstruction = `You are a PR Specialist. Write a professional Press Release for: "${prompt}".
            Format: Standard AP Style.
            Structure:
            - FOR IMMEDIATE RELEASE
            - Headline (Grab attention)
            - Dateline (CITY, State – Date)
            - Introduction (The 5 Ws: Who, what, when, where, why)
            - Body Paragraphs (Details, Quotes from the CEO)
            - Call to Action (Website URL, Contact Info)
            - Boilerplate (About the company)
            Tone: Exciting news-worthy, yet professional.`;
            break;

        case 'job_description':
            systemInstruction = `You are an HR Director. Draft a detailed Job Description for: "${prompt}".
            Structure:
            1. Role Title & Department
            2. About Us (High-energy startup vibe)
            3. The Role (Summary of impact)
            4. Key Responsibilities (Bulleted list of 5-7 items)
            5. Requirements/Qualifications (Skills, Experience)
            6. Benefits & Perks (Equity, Remote work, etc.)
            Tone: Engaging, inclusive, and professional.`;
            break;

        case 'cold_email':
            systemInstruction = `You are a Top-Performing Sales Development Rep (SDR). Write a high-conversion Cold Email for: "${prompt}".
            Framework: Use the P-A-S (Problem-Agitation-Solution) or A-I-D-A (Attention-Interest-Desire-Action) framework.
            Rules:
            - Subject Line: Short, punchy, curiosity-inducing (under 5 words).
            - Opening: Personalize it (use placeholders like [Name]).
            - Body: Focus on the prospect's pain, not just your features.
            - Call to Action (CTA): One clear, low-friction ask (e.g., "Worth a brief chat?").
            - Sign-off: Professional.`;
            break;
        // --------------------------------------
        default:
            systemInstruction = `You are a helpful AI Business Assistant. ${augmentedContext} Provide a **detailed, comprehensive, and up-to-date** answer. Avoid being too short. User: ${prompt}`;
            break;
    }

    try {
        // STRATEGY 1: GOOGLE GEMINI (Use this if Key Exists)
        if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.length > 5) {
            // Dynamic Import for ESM Module
            const { GoogleGenerativeAI } = await import('@google/generative-ai');
            const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
            // Use Flash model for speed ("GENERATE FAST")
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const result = await model.generateContent(systemInstruction);
            return result.response.text();
        }

    } catch (error) {
        console.error("Gemini Error (Falling back to Free):", error.message);
    }

    // STRATEGY 2: POLLINATIONS.AI (Free Backup - No Key Needed)
    try {
        console.log("Using Free AI (Pollinations)...");
        // Pollinations Text API: https://text.pollinations.ai/{prompt}
        // We send the FULL augmented prompt to Pollinations to get the context-aware answer
        const url = `https://text.pollinations.ai/${encodeURIComponent(systemInstruction)}`;
        const response = await axios.get(url);

        // JSON Parsing for Email context
        if (context === 'email_parsing') {
            return {
                customerName: "Guest User",
                product: "Pollinations AI Bundle",
                quantity: 1,
                note: typeof response.data === 'string' ? response.data.substring(0, 100) : "Order details"
            };
        }

        // Handle Object Response (if API returns JSON instead of text)
        let data = response.data;

        // If it's a string that looks like JSON, try to parse it first
        if (typeof data === 'string' && data.trim().startsWith('{')) {
            try {
                const parsed = JSON.parse(data);
                data = parsed; // Treat as object below
            } catch (e) {
                // Not valid JSON, continue as string
            }
        }

        if (typeof data === 'object') {
            // OpenAI / Pollinations format
            if (data.choices && data.choices[0] && data.choices[0].message) {
                return data.choices[0].message.content;
            }
            // Anthropic / other formats
            if (data.content) return data.content;
            if (data.text) return data.text;

            // Fallback: Just return the object as string if we can't find content
            return JSON.stringify(data);
        }

        return data; // Returns raw text
    } catch (freeError) {
        console.error("Pollinations Error:", freeError.message);
        return `[Offline] I could not connect to the AI. Please check your internet connection.`;
    }
};

module.exports = { simulateAIResponse };
