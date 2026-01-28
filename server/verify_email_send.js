const axios = require('axios');

async function testEmail() {
    try {
        console.log('Testing Email Send...');
        const res = await axios.post('http://localhost:5000/api/email/send', {
            to: 'test@example.com',
            subject: 'Verification',
            body: 'This is a test email.'
        });
        console.log('Result:', res.data);
    } catch (e) {
        console.error('Error:', e.response ? e.response.data : e.message);
    }
}

testEmail();
