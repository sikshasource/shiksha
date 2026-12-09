import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    authorName: { type: String, default: "User" },
    category: { type: String, default: "General" },
    tags: [{ type: String }],
    status: {
      type: String,
      enum: ["published", "draft", "pending", "reported", "rejected"],
      default: "published",
    },
    isFeatured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Post || mongoose.model("Post", postSchema);
