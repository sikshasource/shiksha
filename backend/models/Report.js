import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    reporterName: { type: String, default: "Anonymous" },
    targetType: {
      type: String,
      enum: ["post", "comment", "user", "resource", "project"],
      required: true,
    },
    targetId: { type: String, required: true },
    targetTitle: { type: String, default: "" },
    reason: { type: String, required: true },
    details: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "reviewed", "dismissed", "resolved"],
      default: "pending",
    },
    actionTaken: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.Report || mongoose.model("Report", reportSchema);
