import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, trim: true },
    type: {
      type: String,
      enum: ["article", "video", "pdf", "link", "tutorial", "doc"],
      default: "article",
    },
    description: { type: String, default: "" },
    content: { type: String, default: "" },
    url: { type: String, default: "" },
    fileUrl: { type: String, default: "" },
    category: { type: String, default: "General" },
    topics: [{ type: String }],
    tags: [{ type: String }],
    hubReference: { type: String, default: "", trim: true, match: /^(?:[a-z][a-z0-9-]{0,39})?$/ },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    featured: { type: Boolean, default: false },
    thumbnail: { type: String, default: "" },
    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Resource || mongoose.model("Resource", resourceSchema);
