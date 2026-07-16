import { beforeAll, afterAll, beforeEach } from 'vitest';
import mongoose from 'mongoose';
import database from '../config/database.js';

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await database.connect();
  }
  if (mongoose.connection.readyState === 1) {
    // Clean up database before running tests
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      const collection = collections[key];
      await collection.deleteMany({});
    }
  }
});

afterAll(async () => {
  await database.disconnect();
});