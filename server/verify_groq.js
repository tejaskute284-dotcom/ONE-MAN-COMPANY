require('dotenv').config();
const OpenAI = require('openai');

async function testGroq() {
    console.log("Testing Groq Connection...");
    const key = process.env.OPENAI_API_KEY;
    console.log("Key available:", key ? "YES" : "NO");
    if (key) console.log("Key prefix:", key.substring(0, 4));

    if (!key) return;

    try {
        const openai = new OpenAI({
            apiKey: key,
            baseURL: 'https://api.groq.com/openai/v1'
        });

        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: "Hello" }],
            model: "mixtral-8x7b-32768",
        });

        console.log("Success!");
        console.log("Response:", completion.choices[0].message.content);
    } catch (error) {
        console.error("Groq Error:", error);
    }
}

testGroq();
