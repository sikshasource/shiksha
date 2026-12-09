import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ["announcement", "system", "update", "warning", "promotion"],
      default: "announcement",
    },
    targetAudience: {
      type: String,
      enum: ["all", "role", "users"],
      default: "all",
    },
    targetRoles: [{ type: String }],
    targetUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    status: {
      type: String,
      enum: ["draft", "sent", "scheduled"],
      default: "sent",
    },
    scheduledAt: { type: Date },
    sentAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Notification || mongoose.model("Notification", notificationSchema);
