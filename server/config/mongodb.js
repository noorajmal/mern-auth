import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("MONGO_URI is not defined in environment variables");
    const safeUri = uri.replace(/:\/\/(.*@)/, '://***@');
    console.log("Trying to connect to:", safeUri);

    const options = {
      serverSelectionTimeoutMS: 30000,
    };

    await mongoose.connect(uri, options);
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:");
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;
