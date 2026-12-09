import Resource from "../models/Resource.js";

// GET ALL RESOURCES
export const getResources = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const type = req.query.type || "";
    const category = req.query.category || "";
    const status = req.query.status || "";

    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (type && type !== "all") query.type = type;
    if (category && category !== "all") query.category = category;
    if (status && status !== "all") query.status = status;

    const total = await Resource.countDocuments(query);
    const resources = await Resource.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      resources,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE RESOURCE
export const createResource = async (req, res) => {
  try {
    const {
      title,
      type,
      description,
      content,
      url,
      fileUrl,
      category,
      topics,
      tags,
      status,
      featured,
      thumbnail,
      hubReference,
    } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Resource title is required." });
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const resource = await Resource.create({
      title,
      slug,
      type: type || "article",
      description: description || "",
      content: content || "",
      url: url || "",
      fileUrl: fileUrl || "",
      category: category || "General",
      topics: topics || [],
      tags: tags || [],
      status: status || "published",
      featured: featured || false,
      thumbnail: thumbnail || "",
      hubReference: hubReference || "",
    });

    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE RESOURCE
export const updateResource = async (req, res) => {
  try {
    if (req.body.title) {
      req.body.slug = req.body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
    }

    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE RESOURCE
export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }
    res.json({ message: "Resource deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
