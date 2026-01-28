const deps = [
    'dotenv',
    'express',
    'cors',
    'helmet',
    'express-rate-limit',
    'mongo-sanitize',
    'xss-clean',
    'mongoose',
    'mongodb-memory-server',
    'axios',
    'cheerio',
    'bcryptjs',
    'express-validator',
    'jsonwebtoken',
    'nodemailer',
    'openai',
    'uuid',
    '@google/generative-ai'
];

console.log('--- Checking Dependencies ---');
deps.forEach(dep => {
    try {
        require(dep);
        console.log(`✅ OK: ${dep}`);
    } catch (err) {
        console.error(`❌ FAIL: ${dep} - ${err.message}`);
    }
});
console.log('--- Checking Local Modules ---');
try { require('./config/db'); console.log('✅ OK: ./config/db'); } catch (e) { console.error('❌ FAIL: ./config/db', e.message); }
try { require('./routes/api'); console.log('✅ OK: ./routes/api'); } catch (e) { console.error('❌ FAIL: ./routes/api', e.message); }

console.log('--- Done ---');
