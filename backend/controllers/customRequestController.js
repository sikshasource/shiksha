import CustomProjectRequest from "../models/CustomProjectRequest.js";

// GET
export const getCustomRequests = async (req, res) => {
  const data = await CustomProjectRequest.find();
  res.json(data);
};

// CREATE
export const createCustomRequest = async (req, res) => {
  const { title } = req.body;

  const request = await CustomProjectRequest.create({ title });

  res.json(request);
};

// DELETE
export const deleteCustomRequest = async (req, res) => {
  await CustomProjectRequest.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};