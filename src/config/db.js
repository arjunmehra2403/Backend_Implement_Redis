import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const MONGO_URL=process.env.MONO_URI;
    await mongoose.connect(MONGO_URL);
    console.log("🎉MongoDB Connected");
  } catch (error) {
    console.error(" MongoDB Error", error);
    process.exit(1);
  }
};

export default connectDB;
