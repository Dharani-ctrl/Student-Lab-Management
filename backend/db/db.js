import mongoose from "mongoose";

const connectToDatabase = async () => {
    try {
        const mongoURL = process.env.MONGODB_URL;
        if (!mongoURL) throw new Error("MONGODB_URL is not defined in environment variables!");
        
        await mongoose.connect(mongoURL);
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.log("MongoDB connection error:", error);
    }
}

export default connectToDatabase;
