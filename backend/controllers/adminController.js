import User from "../models/User.js";
import Project from "../models/Project.js";
import Order from "../models/Order.js";
import CustomProjectRequest from "../models/CustomProjectRequest.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// 🔐 ADMIN LOGIN
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await User.findOne({ email });

    if (!admin) {
      return res.status(401).json({ message: "Invalid email" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    if (admin.role !== "admin") {
      return res.status(403).json({ message: "Not admin" });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token });

  } catch (error) {
    console.log("LOGIN ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};


// 📊 ADMIN DASHBOARD (UPGRADED)
export const getDashboard = async (req, res) => {
  try {

    // 🔢 BASIC STATS
    const totalUsers = await User.countDocuments();
    const totalProjects = await Project.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalCustomRequests = await CustomProjectRequest.countDocuments();

    // 💰 Revenue (example logic)
    const revenueData = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    const revenue = revenueData[0]?.total || 0;

    // 📊 MONTHLY USERS
    const usersMonthly = await User.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // 📊 MONTHLY ORDERS
    const ordersMonthly = await Order.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // 🔥 RECENT USERS
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email createdAt");

    // 🔥 RECENT ORDERS
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("amount createdAt");

    // 🧠 TOP PROJECTS
    const topProjects = await Order.aggregate([
      {
        $group: {
          _id: "$project",
          totalOrders: { $sum: 1 }
        }
      },
      { $sort: { totalOrders: -1 } },
      { $limit: 3 }
    ]);

    // 📤 FINAL RESPONSE
    res.json({
      totalUsers,
      totalProjects,
      totalOrders,
      totalCustomRequests,
      revenue,
      usersMonthly,
      ordersMonthly,
      recentUsers,
      recentOrders,
      topProjects
    });

  } catch (error) {
    console.log("DASHBOARD ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};