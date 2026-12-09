import mongoose from "mongoose";

const connectDB = async () => {
  const remoteUri = process.env.MONGO_URI;
  const localUri = "mongodb://127.0.0.1:27017/shikshasource";

  if (remoteUri) {
    try {
      await mongoose.connect(remoteUri, {
        serverSelectionTimeoutMS: 3000,
      });
      console.log("MongoDB Remote Atlas Connected ✅");
      return;
    } catch (error) {
      console.warn("Remote MongoDB Atlas Connection Failed. Falling back to local database... ⚠️");
    }
  }

  try {
    await mongoose.connect(localUri);
    console.log("Local MongoDB Connected ✅ (mongodb://127.0.0.1:27017/shikshasource)");
  } catch (err) {
    console.error("MongoDB Local Connection Error ❌", err.message);
  }
};

export default connectDB;