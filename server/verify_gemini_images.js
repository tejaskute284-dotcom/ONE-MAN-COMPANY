const axios = require('axios');

async function testAI() {
    try {
        console.log('--- Testing Image Generation (Pollinations) ---');
        const imgRes = await axios.post('http://localhost:5000/api/ai/content', {
            type: 'image',
            topic: 'Futuristic City'
        });
        console.log('Image Result:', imgRes.data);

        console.log('\n--- Testing Text Generation (Gemini Pro) ---');
        const textRes = await axios.post('http://localhost:5000/api/ai/content', {
            type: 'blog',
            topic: 'Future of AI'
        });
        console.log('Text Result:', textRes.data);

    } catch (e) {
        console.error('Error:', e.response ? e.response.data : e.message);
    }
}

testAI();
