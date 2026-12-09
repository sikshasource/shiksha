import User from "../models/User.js";
import Project from "../models/Project.js";
import Resource from "../models/Resource.js";
import Post from "../models/Post.js";
import Category from "../models/Category.js";

// GLOBAL SEARCH ACROSS USERS, PROJECTS, RESOURCES, POSTS, CATEGORIES
export const globalSearch = async (req, res) => {
  try {
    const q = req.query.q || "";
    if (!q || q.trim().length < 2) {
      return res.json({ users: [], projects: [], resources: [], posts: [], categories: [] });
    }

    const regex = new RegExp(q.trim(), "i");

    const [users, projects, resources, posts, categories] = await Promise.all([
      User.find({
        $or: [{ firstName: regex }, { lastName: regex }, { name: regex }, { email: regex }],
      })
        .select("firstName lastName name email role status avatar")
        .limit(5),

      Project.find({
        $or: [{ name: regex }, { description: regex }, { technology: regex }, { category: regex }],
      })
        .select("name category price status images")
        .limit(5),

      Resource.find({
        $or: [{ title: regex }, { description: regex }, { category: regex }],
      })
        .select("title category type status thumbnail")
        .limit(5),

      Post.find({
        $or: [{ title: regex }, { content: regex }, { category: regex }],
      })
        .select("title category authorName status")
        .limit(5),

      Category.find({
        $or: [{ name: regex }, { description: regex }],
      })
        .select("name slug icon status")
        .limit(5),
    ]);

    res.json({ users, projects, resources, posts, categories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
