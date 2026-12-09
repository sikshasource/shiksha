import Setting from "../models/Setting.js";

// GET SETTINGS
export const getSettings = async (req, res) => {
  try {
    let setting = await Setting.findOne({ key: "platform_config" });
    if (!setting) {
      setting = await Setting.create({
        key: "platform_config",
        value: {
          general: {
            platformName: "ShikshaSource",
            logoUrl: "/Images/dark.png",
            contactEmail: "support@shikshasource.com",
            contactPhone: "+91 94823 84644",
            description: "Production-grade educational project repository and learning platform.",
          },
          platform: {
            registrationEnabled: true,
            commentsEnabled: true,
            maintenanceMode: false,
            autoApprovePosts: true,
          },
          security: {
            sessionTimeoutMinutes: 60,
            maxLoginAttempts: 5,
            passwordMinLength: 8,
          },
          notifications: {
            emailAlertsEnabled: true,
            adminAlertEmail: "admin@shikshasource.com",
          },
        },
      });
    }
    res.json(setting.value);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE SETTINGS
export const updateSettings = async (req, res) => {
  try {
    const updatedValue = req.body;
    let setting = await Setting.findOneAndUpdate(
      { key: "platform_config" },
      { value: updatedValue },
      { new: true, upsert: true }
    );
    res.json(setting.value);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
