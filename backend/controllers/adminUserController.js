import User from "../models/User.js";
import Project from "../models/Project.js";
import Post from "../models/Post.js";
import Report from "../models/Report.js";
import bcrypt from "bcryptjs";

// GET ALL USERS (with pagination, search, role/status filter)
export const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const role = req.query.role || "";
    const status = req.query.status || "";

    const query = {};

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    if (role && role !== "all") {
      query.role = role;
    }

    if (status && status !== "all") {
      query.status = status;
    }

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      users,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE USER DETAILS
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Fetch content created by user
    const projects = await Project.find({ author: user._id }).select("name status createdAt");
    const posts = await Post.find({ author: user._id }).select("title status createdAt");
    const reports = await Report.find({ reporter: user._id }).select("targetType reason status createdAt");

    res.json({
      user,
      projects,
      posts,
      reports,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE USER
export const createUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role, status } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "A user with this email already exists." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      firstName,
      lastName,
      name: `${firstName || ''} ${lastName || ''}`.trim() || email,
      email,
      password: hashedPassword,
      role: role || "user",
      status: status || "active",
    });

    const userObj = newUser.toObject();
    delete userObj.password;

    res.status(201).json(userObj);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE USER
export const updateUser = async (req, res) => {
  try {
    const { firstName, lastName, email, role, status, mobile, password } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (firstName !== undefined) user.firstName = firstName;
    if (lastName !== undefined) user.lastName = lastName;
    if (user.firstName || user.lastName) {
      user.name = `${user.firstName || ''} ${user.lastName || ''}`.trim();
    }
    if (email !== undefined) user.email = email;
    if (role !== undefined) user.role = role;
    if (status !== undefined) user.status = status;
    if (mobile !== undefined) user.mobile = mobile;

    if (password && password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    const userObj = user.toObject();
    delete userObj.password;

    res.json(userObj);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE USER
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Prevent deleting the primary admin account
    if (user.email === "admin@shikshasource.com") {
      return res.status(400).json({ message: "Primary Super Admin account cannot be deleted." });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// BULK ACTIONS
export const bulkUserAction = async (req, res) => {
  try {
    const { userIds, action, value } = req.body;

    if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
      return res.status(400).json({ message: "No user IDs provided for bulk action." });
    }

    if (action === "updateRole") {
      await User.updateMany({ _id: { $in: userIds } }, { $set: { role: value } });
      return res.json({ message: `Updated role for ${userIds.length} users.` });
    }

    if (action === "updateStatus") {
      await User.updateMany({ _id: { $in: userIds } }, { $set: { status: value } });
      return res.json({ message: `Updated status for ${userIds.length} users.` });
    }

    if (action === "delete") {
      // Exclude primary admin
      await User.deleteMany({ _id: { $in: userIds }, email: { $ne: "admin@shikshasource.com" } });
      return res.json({ message: `Deleted selected users.` });
    }

    res.status(400).json({ message: "Invalid bulk action specified." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
