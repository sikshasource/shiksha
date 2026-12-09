import User from "../models/User.js";
import Project from "../models/Project.js";
import Resource from "../models/Resource.js";
import Post from "../models/Post.js";
import Order from "../models/Order.js";

// GET ANALYTICS OVERVIEW & DETAILED STATS
export const getAnalyticsOverview = async (req, res) => {
  try {
    // 1. User Breakdown by Role
    const usersByRole = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } }
    ]);

    // 2. User Status Breakdown
    const usersByStatus = await User.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    // 3. Projects by Category
    const projectsByCategory = await Project.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // 4. Projects by Status
    const projectsByStatus = await Project.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    // 5. Popular / Most Viewed Projects
    const topViewedProjects = await Project.find()
      .sort({ views: -1 })
      .limit(5)
      .select("name category views price status");

    // 6. Popular / Most Viewed Resources
    const topViewedResources = await Resource.find()
      .sort({ views: -1 })
      .limit(5)
      .select("title category views type downloads");

    // 7. Monthly Revenue Aggregations
    const monthlyRevenue = await Order.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$amount" },
          ordersCount: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    res.json({
      usersByRole,
      usersByStatus,
      projectsByCategory,
      projectsByStatus,
      topViewedProjects,
      topViewedResources,
      monthlyRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
