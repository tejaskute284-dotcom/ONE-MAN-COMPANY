const axios = require('axios');

async function testChat() {
    try {
        console.log('Sending message to /api/ai/chat...');
        const res = await axios.post('http://localhost:5000/api/ai/chat', {
            message: "Hello AI, are you working?"
        });
        console.log('Response:', res.data);
    } catch (e) {
        console.error('Error:', e.message);
        if (e.response) {
            console.error('Data:', e.response.data);
        }
    }
}

testChat();
