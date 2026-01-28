const aiService = require('../utils/aiService');

// 1) AI Chat Bot
exports.chatBot = async (req, res) => {
    try {
        const { message } = req.body;
        const response = await aiService.simulateAIResponse(message, 'chat');
        res.json({ success: true, response });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 2) Marketing AI
exports.marketingAdvisor = async (req, res) => {
    try {
        const { topic } = req.body;
        const strategy = await aiService.simulateAIResponse(topic, 'marketing');
        res.json({ success: true, strategy });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 5) Strategy Advisor
// 5) Strategy Advisor
exports.strategyAdvisor = async (req, res) => {
    try {
        const { goal } = req.body;
        const advice = await aiService.simulateAIResponse(goal, 'strategy');
        res.json({ success: true, advice });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 6) Content Studio
exports.generateContent = async (req, res) => {
    try {
        const { type, topic } = req.body; // type: blog, logo, social, image
        // Map 'image' type to 'image_generation' context for the service
        let context = 'content';
        if (type === 'logo') context = 'logo';
        if (type === 'image') context = 'image_generation';

        // Detailed Startup Mappings
        const startupTypes = ['pitch_deck', 'business_plan', 'press_release', 'job_description', 'cold_email', 'story'];
        if (startupTypes.includes(type)) {
            context = type;
        }

        const content = await aiService.simulateAIResponse(topic, context);
        res.json({ success: true, content });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 7) Website Builder
exports.generateWebsite = async (req, res) => {
    try {
        const { prompt, theme, features } = req.body;

        // Construct a richer prompt for the AI service if parameters are present
        let richPrompt = prompt;
        if (theme || features) {
            richPrompt = JSON.stringify({
                topic: prompt,
                theme: theme || 'Modern',
                features: features || {}
            });
        }

        let html = await aiService.simulateAIResponse(richPrompt, 'website_builder');

        // Post-processing to ensure clean HTML
        if (typeof html === 'string') {
            console.log("Raw AI Output:", html.substring(0, 100) + "..."); // Debug log

            // 1. Remove Markdown code blocks
            html = html.replace(/```html/g, '').replace(/```/g, '');

            // 2. If it's a JSON string (accidental), try to parse
            if (html.trim().startsWith('{')) {
                try {
                    const parsed = JSON.parse(html);
                    // Robust extraction: Find the longest string value that isn't the role
                    let longestCandidate = "";

                    // Check top-level keys
                    Object.keys(parsed).forEach(key => {
                        const val = parsed[key];
                        if (key !== 'role' && typeof val === 'string' && val.length > longestCandidate.length) {
                            longestCandidate = val;
                        }
                    });

                    // Check choices array (OpenAI standard)
                    if (!longestCandidate && parsed.choices && parsed.choices[0]?.message?.content) {
                        longestCandidate = parsed.choices[0].message.content;
                    }

                    if (longestCandidate) html = longestCandidate;
                } catch (e) {
                    console.error("JSON parse error:", e.message);
                }
            }
        }

        res.json({ success: true, html });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 8) Email Assistant processing
exports.processEmail = async (req, res) => {
    try {
        const { emailContent } = req.body;
        // Analyze email to see if it's an order
        const result = await aiService.simulateAIResponse(emailContent, 'email_parsing');

        // If it's an order, logic to save to DB would go here (or return to frontend to confirm)
        res.json({ success: true, analysis: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.generateEmailReply = async (req, res) => {
    try {
        const { emailContent } = req.body;
        const reply = await aiService.simulateAIResponse(emailContent, 'email_reply');
        res.json({ success: true, reply });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
