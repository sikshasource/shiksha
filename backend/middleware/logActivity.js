import ActivityLog from "../models/ActivityLog.js";

export const logAdminActivity = (action, moduleName, details = "") => {
  return async (req, res, next) => {
    // Intercept original send/json to log after successful response
    const originalJson = res.json;

    res.json = function (data) {
      if (res.statusCode >= 200 && res.statusCode < 300 && req.user) {
        ActivityLog.create({
          user: req.user._id,
          userName: req.user.firstName ? `${req.user.firstName} ${req.user.lastName || ''}`.trim() : (req.user.name || req.user.email),
          userEmail: req.user.email,
          userRole: req.user.role,
          action,
          module: moduleName,
          details: typeof details === "function" ? details(req, data) : (details || `${action} in ${moduleName}`),
          ipAddress: req.ip || req.connection.remoteAddress || "127.0.0.1",
          userAgent: req.headers["user-agent"] || "",
        }).catch((err) => console.error("Error logging activity:", err.message));
      }
      return originalJson.call(this, data);
    };

    next();
  };
};
