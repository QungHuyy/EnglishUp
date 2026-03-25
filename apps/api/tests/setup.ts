import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { env } from '../src/config/env';

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  // Prevent Express from trying to connect to real MongoDB when we request(app)
  process.env.MONGODB_URI = 'mock'; 
  
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  
  if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
  }
  await mongoose.connect(uri);
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
  }
  if (mongoServer) {
     await mongoServer.stop();
  }
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});
