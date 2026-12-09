import User from "../models/User.js";
import Project from "../models/Project.js";
import Order from "../models/Order.js";
import CustomProjectRequest from "../models/CustomProjectRequest.js";
import Resource from "../models/Resource.js";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import Report from "../models/Report.js";
import ActivityLog from "../models/ActivityLog.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// 🔐 ADMIN LOGIN
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const admin = await User.findOne({ email });

    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    if (admin.role !== "admin" && admin.role !== "editor" && admin.role !== "moderator") {
      return res.status(403).json({ message: "Unauthorized access. Admin privileges required." });
    }

    if (admin.status === "suspended") {
      return res.status(403).json({ message: "Your account is currently suspended." });
    }

    // Update lastActive timestamp
    admin.lastActive = new Date();
    await admin.save();

    const token = jwt.sign(
      { id: admin._id, role: admin.role, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: admin._id,
        firstName: admin.firstName || admin.name || "Admin",
        lastName: admin.lastName || "",
        name: admin.name || `${admin.firstName || 'Admin'} ${admin.lastName || ''}`.trim(),
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar,
        permissions: admin.permissions || [],
      },
    });

  } catch (error) {
    console.error("ADMIN LOGIN ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// 👤 GET LOGGED-IN ADMIN PROFILE
export const getAdminProfile = async (req, res) => {
  try {
    const admin = await User.findById(req.user._id).select("-password");
    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📊 ADMIN DASHBOARD COMPREHENSIVE STATS
export const getDashboard = async (req, res) => {
  try {
    // 1. User Metrics
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: "active" });
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const newUsersWeek = await User.countDocuments({ createdAt: { $gte: oneWeekAgo } });

    // 2. Project Metrics
    const totalProjects = await Project.countDocuments();
    const publishedProjects = await Project.countDocuments({ status: "published" });
    const draftProjects = await Project.countDocuments({ status: "draft" });
    const pendingProjects = await Project.countDocuments({ status: "pending_review" });

    // 3. Resource & Community Metrics
    const totalResources = await Resource.countDocuments();
    const totalPosts = await Post.countDocuments();
    const totalComments = await Comment.countDocuments();
    const pendingModeration = await Report.countDocuments({ status: "pending" });

    // 4. Order & Revenue
    const totalOrders = await Order.countDocuments();
    const totalCustomRequests = await CustomProjectRequest.countDocuments();

    const revenueData = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);
    const revenue = revenueData[0]?.total || 0;

    // 5. Total Views calculation across projects and resources
    const projectViewsAgg = await Project.aggregate([{ $group: { _id: null, total: { $sum: "$views" } } }]);
    const resourceViewsAgg = await Resource.aggregate([{ $group: { _id: null, total: { $sum: "$views" } } }]);
    const totalViews = (projectViewsAgg[0]?.total || 0) + (resourceViewsAgg[0]?.total || 0);

    // 6. Growth Chart Aggregations (Monthly registration and projects)
    const userGrowth = await User.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const projectGrowth = await Project.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // 7. Recent Activity Logs
    const recentActivities = await ActivityLog.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .select("userName action module details createdAt");

    // 8. Recent Registered Users
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("firstName lastName email role status createdAt avatar");

    // 9. Recent Orders
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("project", "name price");

    res.json({
      metrics: {
        totalUsers,
        activeUsers,
        newUsersWeek,
        totalProjects,
        publishedProjects,
        draftProjects,
        pendingProjects,
        totalResources,
        totalPosts,
        totalComments,
        pendingModeration,
        totalOrders,
        totalCustomRequests,
        revenue,
        totalViews,
      },
      charts: {
        userGrowth,
        projectGrowth,
      },
      recentActivities,
      recentUsers,
      recentOrders,
    });

  } catch (error) {
    console.error("DASHBOARD ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};