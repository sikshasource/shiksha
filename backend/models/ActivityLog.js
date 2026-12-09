import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    userName: { type: String, default: "System" },
    userEmail: { type: String, default: "" },
    userRole: { type: String, default: "admin" },
    action: { type: String, required: true },
    module: {
      type: String,
      enum: [
        "users",
        "projects",
        "resources",
        "posts",
        "categories",
        "notifications",
        "settings",
        "auth",
        "system",
      ],
      default: "system",
    },
    details: { type: String, default: "" },
    ipAddress: { type: String, default: "127.0.0.1" },
    userAgent: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.ActivityLog || mongoose.model("ActivityLog", activityLogSchema);
