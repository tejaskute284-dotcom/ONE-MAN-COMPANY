const axios = require('axios');

async function testRealTime() {
    try {
        console.log('Asking: "What is the latest news about OpenAI?"');
        const res = await axios.post('http://localhost:5000/api/ai/chat', {
            message: "What is the latest news about OpenAI?"
        });
        console.log('Response:', res.data.response);
    } catch (e) {
        console.error('Error:', e.message);
    }
}

testRealTime();
