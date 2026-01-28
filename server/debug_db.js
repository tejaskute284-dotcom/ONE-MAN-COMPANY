const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });

console.log('--- Starting DB Debug Script ---');
console.log('MONGO_URI:', process.env.MONGO_URI || 'Not Set (using default)');

const testConnection = async () => {
    try {
        const localUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/onemancompany';
        console.log(`Attempting to connect to Local MongoDB at: ${localUri}`);

        // Set a short timeout for the test
        await mongoose.connect(localUri, { serverSelectionTimeoutMS: 5000 });
        console.log('SUCCESS: Connected to Local MongoDB');
        await mongoose.disconnect();
    } catch (err) {
        console.error(`FAILED: Local MongoDB connection failed. Error: ${err.message}`);

        console.log('Attempting to connect to In-Memory MongoDB...');
        try {
            const mongod = await MongoMemoryServer.create();
            const uri = mongod.getUri();
            console.log(`In-Memory Instance created at: ${uri}`);

            await mongoose.connect(uri);
            console.log('SUCCESS: Connected to In-Memory MongoDB');
            await mongoose.disconnect();
            await mongod.stop();
        } catch (memErr) {
            console.error(`FAILED: In-Memory MongoDB connection failed. Error: ${memErr.message}`);
        }
    }
    console.log('--- DB Debug Script Finished ---');
};

testConnection();
