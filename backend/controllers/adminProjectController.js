import Project from "../models/Project.js";

// GET ALL PROJECTS (with search, status/category filter, pagination)
export const getProjects = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const status = req.query.status || "";
    const category = req.query.category || "";
    const domain = req.query.domain || "";

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { technology: { $regex: search, $options: "i" } },
      ];
    }

    if (status && status !== "all") query.status = status;
    if (category && category !== "all") query.category = category;
    if (domain && domain !== "all") query.domain = domain;

    const total = await Project.countDocuments(query);
    const projects = await Project.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      projects,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET PROJECT BY ID
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE PROJECT
export const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      technology,
      domain,
      degreeLevel,
      images,
      price,
      status,
      featured,
      category,
      tags,
      demoUrl,
      githubUrl,
      difficulty,
    } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Project name is required." });
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const project = await Project.create({
      name,
      slug,
      description,
      technology,
      domain,
      degreeLevel,
      images: images || [],
      price: price || 0,
      status: status || "published",
      featured: featured || false,
      category: category || domain || "General",
      tags: tags || [],
      author: req.user ? req.user._id : null,
      authorName: req.user ? `${req.user.firstName || ''} ${req.user.lastName || ''}`.trim() || "Admin" : "Admin",
      demoUrl: demoUrl || "",
      githubUrl: githubUrl || "",
      difficulty: difficulty || "intermediate",
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PROJECT
export const updateProject = async (req, res) => {
  try {
    if (req.body.name) {
      req.body.slug = req.body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
    }

    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE PROJECT
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json({ message: "Project deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// TOGGLE PROJECT STATUS / FEATURED
export const patchProjectStatus = async (req, res) => {
  try {
    const { status, featured } = req.body;
    const update = {};
    if (status !== undefined) update.status = status;
    if (featured !== undefined) update.featured = featured;

    const project = await Project.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
