import mongoose from "mongoose";


const connectDB = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGODB_URL || '';
        if( !mongoURI ) {
            throw new Error('MONGODB_URL is not defined in environment variables');
        }
        await mongoose.connect(mongoURI);
        console.log('MongoDB connected successfully');
        
    } catch (error) {
        
    }
}

const disconnectDB = async (): Promise<void> => {
    try {
        await mongoose.disconnect();
        console.log('MongoDB disconnected successfully');
    } catch (error) {
        console.error('Error disconnecting from MongoDB:', error);
    }
}

export { connectDB , disconnectDB };