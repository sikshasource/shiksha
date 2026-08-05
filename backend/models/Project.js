import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: String,
  description: String,
  technology: String,
  domain: String,
  degreeLevel: String,
  images: [String],
  price: Number
});

const Project = mongoose.model("Project", projectSchema);
export default Project;