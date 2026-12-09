import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    icon: { type: String, default: "folder" },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    displayOrder: { type: Number, default: 0 },
    topics: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.models.Category || mongoose.model("Category", categorySchema);
