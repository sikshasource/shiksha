import Report from "../models/Report.js";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import User from "../models/User.js";

// GET ALL REPORTS
export const getReports = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status || "";
    const targetType = req.query.targetType || "";

    const query = {};
    if (status && status !== "all") query.status = status;
    if (targetType && targetType !== "all") query.targetType = targetType;

    const total = await Report.countDocuments(query);
    const reports = await Report.find(query)
      .populate("reporter", "firstName lastName name email avatar")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ reports, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RESOLVE / ACTION REPORT
export const handleReportAction = async (req, res) => {
  try {
    const { action, status, details } = req.body;
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    if (action === "remove_content") {
      if (report.targetType === "post") {
        await Post.findByIdAndDelete(report.targetId);
      } else if (report.targetType === "comment") {
        await Comment.findByIdAndDelete(report.targetId);
      }
      report.actionTaken = "Content removed";
      report.status = "resolved";
    } else if (action === "suspend_user") {
      if (report.targetType === "user") {
        await User.findByIdAndUpdate(report.targetId, { status: "suspended" });
      }
      report.actionTaken = "User account suspended";
      report.status = "resolved";
    } else if (action === "dismiss") {
      report.actionTaken = "Dismissed as false report or duplicate";
      report.status = "dismissed";
    } else if (status) {
      report.status = status;
    }

    if (details) report.details = details;

    await report.save();
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
