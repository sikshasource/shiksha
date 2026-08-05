// import express from "express"
// const router = express.Router();
// import Project from "../models/Project.js"

// router.get('/', async (req, res) => {
//   const projects = await Project.find();
//   res.json(projects);
// });

// router.post('/', async (req, res) => {
//   const { name, description, technology, domain, degreeLevel, images, price } = req.body;
//   const project = new Project({
//     name,
//     description,
//     technology,
//     domain,
//     degreeLevel,
//     images,
//     price
//   });
//   await project.save();
//   res.json(project);
// });

// router.put('/:id', async (req, res) => {
//   const { id } = req.params;
//   const project = await Project.findByIdAndUpdate(id, req.body, { new: true });
//   res.json(project);
// });

// router.delete('/:id', async (req, res) => {
//   const { id } = req.params;
//   await Project.findByIdAndDelete(id);
//   res.json({ message: 'Project deleted successfully' });
// });
// // ➕ CREATE PROJECT
// export const createProject = async (req, res) => {
//   try {

//     const { name, price } = req.body;

//     const project = await Project.create({
//       name,
//       price
//     });

//     res.json(project);

//   } catch (error) {
//     console.log("CREATE PROJECT ERROR:", error);
//     res.status(500).json({ message: error.message });
//   }
// };
// export default router



import Project from "../models/Project.js";

// GET ALL
export const getProjects = async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
};

// CREATE
export const createProject = async (req, res) => {
  const { name, price } = req.body;

  const project = await Project.create({ name, price });

  res.json(project);
};

// UPDATE
export const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(project);
};

// DELETE
export const deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted successfully" });
};