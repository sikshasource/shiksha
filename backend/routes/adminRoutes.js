import express from "express";
import { loginAdmin, getAdminProfile, getDashboard } from "../controllers/adminController.js";
import { getUsers, getUserById, createUser, updateUser, deleteUser, bulkUserAction } from "../controllers/adminUserController.js";
import { getProjects, getProjectById, createProject, updateProject, deleteProject, patchProjectStatus } from "../controllers/adminProjectController.js";
import { getCategories, createCategory, updateCategory, deleteCategory, reorderCategories } from "../controllers/adminCategoryController.js";
import { getResources, createResource, updateResource, deleteResource } from "../controllers/adminResourceController.js";
import { getPosts, updatePost, deletePost, getComments, updateComment, deleteComment } from "../controllers/adminCommunityController.js";
import { getReports, handleReportAction } from "../controllers/adminReportController.js";
import { getNotifications, createNotification, sendNotification, deleteNotification } from "../controllers/adminNotificationController.js";
import { getAnalyticsOverview } from "../controllers/adminAnalyticsController.js";
import { getSettings, updateSettings } from "../controllers/adminSettingsController.js";
import { getRoles, updateRolePermissions } from "../controllers/adminRoleController.js";
import { getActivityLogs } from "../controllers/adminActivityController.js";
import { globalSearch } from "../controllers/adminSearchController.js";

import { authenticate, requireRole } from "../middleware/adminAuth.js";
import { logAdminActivity } from "../middleware/logActivity.js";

const router = express.Router();

// 🔐 AUTH ROUTES
router.post("/login", loginAdmin);
router.get("/me", authenticate, getAdminProfile);

// 📊 DASHBOARD & SEARCH
router.get("/dashboard", authenticate, getDashboard);
router.get("/search", authenticate, globalSearch);

// 👤 USER MANAGEMENT
router.get("/users", authenticate, getUsers);
router.get("/users/:id", authenticate, getUserById);
router.post("/users", authenticate, requireRole(["admin"]), logAdminActivity("Created User", "users"), createUser);
router.put("/users/:id", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Updated User", "users"), updateUser);
router.delete("/users/:id", authenticate, requireRole(["admin"]), logAdminActivity("Deleted User", "users"), deleteUser);
router.post("/users/bulk", authenticate, requireRole(["admin"]), logAdminActivity("Bulk User Action", "users"), bulkUserAction);

// 📁 PROJECT MANAGEMENT
router.get("/projects", authenticate, getProjects);
router.get("/projects/:id", authenticate, getProjectById);
router.post("/projects", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Created Project", "projects"), createProject);
router.put("/projects/:id", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Updated Project", "projects"), updateProject);
router.delete("/projects/:id", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Deleted Project", "projects"), deleteProject);
router.patch("/projects/:id/status", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Updated Project Status", "projects"), patchProjectStatus);

// 🏷️ CATEGORY MANAGEMENT
router.get("/categories", authenticate, getCategories);
router.post("/categories", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Created Category", "categories"), createCategory);
router.put("/categories/reorder", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Reordered Categories", "categories"), reorderCategories);
router.put("/categories/:id", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Updated Category", "categories"), updateCategory);
router.delete("/categories/:id", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Deleted Category", "categories"), deleteCategory);

// 📚 RESOURCE MANAGEMENT
router.get("/resources", authenticate, getResources);
router.post("/resources", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Created Resource", "resources"), createResource);
router.put("/resources/:id", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Updated Resource", "resources"), updateResource);
router.delete("/resources/:id", authenticate, requireRole(["admin", "editor"]), logAdminActivity("Deleted Resource", "resources"), deleteResource);

// 💬 COMMUNITY & MODERATION
router.get("/community/posts", authenticate, getPosts);
router.put("/community/posts/:id", authenticate, requireRole(["admin", "moderator"]), logAdminActivity("Updated Post", "posts"), updatePost);
router.delete("/community/posts/:id", authenticate, requireRole(["admin", "moderator"]), logAdminActivity("Deleted Post", "posts"), deletePost);
router.get("/community/comments", authenticate, getComments);
router.put("/community/comments/:id", authenticate, requireRole(["admin", "moderator"]), logAdminActivity("Updated Comment", "posts"), updateComment);
router.delete("/community/comments/:id", authenticate, requireRole(["admin", "moderator"]), logAdminActivity("Deleted Comment", "posts"), deleteComment);

// 🚩 REPORTS & MODERATION QUEUE
router.get("/reports", authenticate, getReports);
router.put("/reports/:id/action", authenticate, requireRole(["admin", "moderator"]), logAdminActivity("Handled Moderation Report", "posts"), handleReportAction);

// 🔔 NOTIFICATIONS
router.get("/notifications", authenticate, getNotifications);
router.post("/notifications", authenticate, requireRole(["admin"]), logAdminActivity("Created Notification", "notifications"), createNotification);
router.post("/notifications/:id/send", authenticate, requireRole(["admin"]), logAdminActivity("Sent Notification", "notifications"), sendNotification);
router.delete("/notifications/:id", authenticate, requireRole(["admin"]), logAdminActivity("Deleted Notification", "notifications"), deleteNotification);

// 📈 ANALYTICS
router.get("/analytics", authenticate, getAnalyticsOverview);

// ⚙️ SETTINGS
router.get("/settings", authenticate, getSettings);
router.put("/settings", authenticate, requireRole(["admin"]), logAdminActivity("Updated Platform Settings", "settings"), updateSettings);

// 🛡️ ROLES & PERMISSIONS
router.get("/roles", authenticate, getRoles);
router.put("/roles/:name", authenticate, requireRole(["admin"]), logAdminActivity("Updated Role Permissions", "settings"), updateRolePermissions);

// 📜 ACTIVITY LOGS
router.get("/activity-logs", authenticate, getActivityLogs);

export default router;