import Category from "../models/Category.js";
import Project from "../models/Project.js";
import Resource from "../models/Resource.js";

// GET ALL CATEGORIES
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1, name: 1 });
    
    // Enrich with item counts
    const enriched = await Promise.all(
      categories.map(async (cat) => {
        const obj = cat.toObject();
        const projectCount = await Project.countDocuments({ category: cat.name });
        const resourceCount = await Resource.countDocuments({ category: cat.name });
        obj.itemCount = projectCount + resourceCount;
        return obj;
      })
    );

    res.json(enriched);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE CATEGORY
export const createCategory = async (req, res) => {
  try {
    const { name, description, image, icon, status, topics, displayOrder } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Category name is required." });
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const existing = await Category.findOne({ $or: [{ name }, { slug }] });
    if (existing) {
      return res.status(400).json({ message: "Category with this name already exists." });
    }

    const category = await Category.create({
      name,
      slug,
      description: description || "",
      image: image || "",
      icon: icon || "folder",
      status: status || "active",
      topics: topics || [],
      displayOrder: displayOrder || 0,
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE CATEGORY
export const updateCategory = async (req, res) => {
  try {
    if (req.body.name) {
      req.body.slug = req.body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
    }

    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE CATEGORY (WITH REFERENCE CHECK)
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    const force = req.query.force === "true";
    const projectCount = await Project.countDocuments({ category: category.name });
    const resourceCount = await Resource.countDocuments({ category: category.name });

    if ((projectCount > 0 || resourceCount > 0) && !force) {
      return res.status(400).json({
        message: `Cannot delete category. It is referenced by ${projectCount} projects and ${resourceCount} resources. Pass force=true to delete anyway.`,
        referenced: true,
        projectCount,
        resourceCount,
      });
    }

    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// REORDER CATEGORIES
export const reorderCategories = async (req, res) => {
  try {
    const { orderedIds } = req.body;
    if (!orderedIds || !Array.isArray(orderedIds)) {
      return res.status(400).json({ message: "orderedIds array is required." });
    }

    await Promise.all(
      orderedIds.map((id, index) =>
        Category.findByIdAndUpdate(id, { displayOrder: index + 1 })
      )
    );

    res.json({ message: "Category order updated successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
