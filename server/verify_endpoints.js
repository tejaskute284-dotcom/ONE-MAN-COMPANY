const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testEndpoints() {
    console.log('--- Testing OneManCompany Backend ---');

    // 1. Test AI Chat
    try {
        console.log('\nTesting AI Chat...');
        const res = await axios.post(`${BASE_URL}/ai/chat`, { message: 'Hello AI' });
        console.log('AI Chat Response:', res.data.response);
    } catch (e) {
        console.error('AI Chat Failed:', e.message);
    }

    // 2. Test Marketing AI
    try {
        console.log('\nTesting Marketing AI...');
        const res = await axios.post(`${BASE_URL}/ai/marketing`, { topic: 'New Coffee Brand' });
        console.log('Marketing Strategy:', res.data.strategy.substring(0, 50) + '...');
    } catch (e) {
        console.error('Marketing AI Failed:', e.message);
    }

    // 3. Test Finance (Get Transactions)
    try {
        console.log('\nTesting Finance (Get Transactions)...');
        const res = await axios.get(`${BASE_URL}/finance/transactions`);
        console.log('Transactions Count:', res.data.length);
    } catch (e) {
        console.error('Finance Failed:', e.message);
    }

    // 4. Test Content (Logo)
    try {
        console.log('\nTesting Content (Logo)...');
        const res = await axios.post(`${BASE_URL}/ai/content`, { type: 'logo', topic: 'Tech Startup' });
        console.log('Logo URL:', res.data.content);
    } catch (e) {
        console.error('Content Logo Failed:', e.message);
    }

    // 5. Test Email Parsing
    try {
        console.log('\nTesting Email Parsing...');
        const res = await axios.post(`${BASE_URL}/ai/email-parse`, { emailContent: 'I want to order 5 Widgets.' });
        console.log('Email Analysis:', JSON.stringify(res.data.analysis, null, 2));
    } catch (e) {
        console.error('Email Parsing Failed:', e.message);
    }

    console.log('\n--- Test Completed ---');
}

// Check if server is running, if not, we can't test automatically here easily without spawning it. 
// Assuming the user runs the server or we run it in background.
testEndpoints();
