import mongoose from "mongoose"

const customProjectRequestSchema = new mongoose.Schema({
  studentName: String,
  email: String,
  projectRequirements: String,
  budget: Number,
  deadline: Date
});

const CustomProjectRequest = mongoose.model('CustomProjectRequest', 
customProjectRequestSchema);


export default CustomProjectRequest