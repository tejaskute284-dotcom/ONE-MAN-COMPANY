const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/onemancompany';
    console.log(`Trying to connect to MongoDB at: ${mongoURI}`);

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000 // Timeout after 5s instead of 30s
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`Local MongoDB connection failed (${error.message}). Attempting to start in-memory database...`);
    try {
      const mongod = await MongoMemoryServer.create({
        instance: {
          dbName: 'onemancompany',
        }
      });
      const uri = mongod.getUri();
      console.log(`In-Memory MongoDB URI: ${uri}`);

      const conn = await mongoose.connect(uri);
      console.log(`MongoDB (In-Memory) Connected: ${conn.connection.host}`);
    } catch (memError) {
      console.error(`Error starting in-memory database: ${memError.message}`);
      // Do not exit process immediately, let the app try to survive or restart
      console.error("CRITICAL: Database connection failed completely.");
    }
  }
};

module.exports = connectDB;
