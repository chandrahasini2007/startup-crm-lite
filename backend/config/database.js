import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Ensure environment variables are loaded (typically done in server.js but required here as well per instructions)
dotenv.config();

/**
 * Connects to MongoDB Atlas using mongoose.
 * Exported as an async function connectDB().
 * Passes recommended configuration options, handles success logging,
 * and terminates the process with code 1 in case of a connection failure.
 * 
 * @returns {Promise<void>} Resolves when connection succeeds.
 */
const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('MONGODB_URI environment variable is missing.');
    }

    // NOTE: In Mongoose 9.x, the legacy options useNewUrlParser and useUnifiedTopology are
    // no longer supported and passing them will throw a connection error. They are now the default behavior.
    const options = {
      // useNewUrlParser: true,
      // useUnifiedTopology: true
    };

    const conn = await mongoose.connect(uri, options);
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
export { connectDB };
