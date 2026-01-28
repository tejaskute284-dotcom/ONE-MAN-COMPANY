const axios = require('axios');

async function testPollinationsText() {
    console.log("Testing Pollinations Text API...");
    try {
        const prompt = "What is the best marketing strategy for a small business?";
        const url = `https://text.pollinations.ai/${encodeURIComponent(prompt)}`;

        const response = await axios.get(url);
        console.log("Success!");
        console.log("Response:", response.data);
    } catch (error) {
        console.error("Pollinations Error:", error.message);
    }
}

testPollinationsText();
