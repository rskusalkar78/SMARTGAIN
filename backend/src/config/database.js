import mongoose from 'mongoose';
import { config } from './index.js';
import logger from '../utils/logger.js';

/**
 * Database connection configuration and management
 */
class Database {
  constructor() {
    this.connection = null;
    this.mongoServer = null;
  }

  /**
   * Connect to MongoDB Atlas or fallback to MongoMemoryServer
   */
  async connect() {
    const options = {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 2000, // Reduced timeout
      socketTimeoutMS: 5000, // Reduced timeout
      bufferCommands: false,
    };

    // Helper to register connection event listeners
    const registerConnectionEvents = () => {
      mongoose.connection.on('error', (error) => {
        logger.error('MongoDB connection error:', error);
      });

      mongoose.connection.on('disconnected', () => {
        logger.warn('MongoDB disconnected');
      });

      mongoose.connection.on('reconnected', () => {
        logger.info('MongoDB reconnected');
      });
    };

    try {
      this.connection = await mongoose.connect(config.database.uri, options);
      
      logger.info('MongoDB connected successfully', {
        host: this.connection.connection.host,
        port: this.connection.connection.port,
        database: this.connection.connection.name
      });

      registerConnectionEvents();
      return this.connection;
    } catch (error) {
      logger.error('MongoDB connection failed to ' + config.database.uri + ':', error.message);
      
      // In development or test, allow server to fall back to an in-memory database
      if (config.server.env === 'development' || config.server.env === 'test') {
        try {
          logger.warn('Starting local MongoMemoryServer as fallback...');
          const { MongoMemoryServer } = await import('mongodb-memory-server');
          this.mongoServer = await MongoMemoryServer.create();
          const memoryUri = this.mongoServer.getUri();
          
          this.connection = await mongoose.connect(memoryUri, options);
          
          logger.info('MongoDB (In-Memory) connected successfully', {
            host: this.connection.connection.host,
            port: this.connection.connection.port,
            database: this.connection.connection.name,
            uri: memoryUri
          });

          registerConnectionEvents();
          return this.connection;
        } catch (memError) {
          logger.error('MongoDB (In-Memory) connection fallback failed:', memError);
          throw new Error(`MongoDB connection failed: ${error.message} (In-Memory fallback failed: ${memError.message})`);
        }
      }
      
      throw error;
    }
  }

  /**
   * Disconnect from MongoDB
   */
  async disconnect() {
    try {
      if (this.connection) {
        await mongoose.disconnect();
        logger.info('MongoDB disconnected successfully');
      }
      if (this.mongoServer) {
        await this.mongoServer.stop();
        logger.info('MongoDB (In-Memory) server stopped');
      }
    } catch (error) {
      logger.error('Error disconnecting from MongoDB:', error);
      throw error;
    }
  }

  /**
   * Get connection status
   */
  getConnectionStatus() {
    return {
      connected: mongoose.connection.readyState === 1,
      readyState: mongoose.connection.readyState,
      host: mongoose.connection.host,
      port: mongoose.connection.port,
      name: mongoose.connection.name
    };
  }
}

export default new Database();