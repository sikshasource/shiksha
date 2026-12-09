import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, trim: true },
    description: { type: String, default: "" },
    technology: { type: String, default: "" },
    domain: { type: String, default: "" },
    degreeLevel: { type: String, default: "" },
    images: [{ type: String }],
    price: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["published", "draft", "pending_review"],
      default: "published",
    },
    featured: { type: Boolean, default: false },
    category: { type: String, default: "" },
    tags: [{ type: String }],
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    authorName: { type: String, default: "Admin" },
    demoUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    files: [{ title: String, url: String, fileType: String }],
    views: { type: Number, default: 0 },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "intermediate",
    },
  },
  { timestamps: true }
);

const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
export default Project;