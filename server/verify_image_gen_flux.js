const { simulateAIResponse } = require('./utils/aiService');

async function testImageGen() {
    console.log("Testing Image Generation with Flux...");
    try {
        const url = await simulateAIResponse('A futuristic city with neon lights', 'image_generation');
        console.log("Generated URL:", url);
        if (url.includes('model=flux')) {
            console.log("SUCCESS: URL uses Flux model.");
        } else {
            console.error("FAILURE: URL does not use Flux model.");
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

testImageGen();
