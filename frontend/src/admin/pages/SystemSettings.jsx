import React, { useState, useEffect } from "react";
import { Settings, Save, Shield, Bell, Globe, Lock } from "lucide-react";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const SystemSettings = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState({
    general: {
      platformName: "ShikshaSource",
      logoUrl: "/Images/dark.png",
      contactEmail: "support@shikshasource.com",
      contactPhone: "+91 94823 84644",
      description: "Educational project repository and learning platform.",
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
  });

  const { addToast } = useToast();

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await adminApi.get("/settings");
      if (res.data) setConfig(res.data);
    } catch (err) {
      addToast("Failed to load settings", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.put("/settings", config);
      addToast("System settings saved successfully!", "success");
    } catch (err) {
      addToast("Failed to save settings", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-64 bg-slate-200  rounded-2xl animate-pulse"></div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
            System Settings & Preferences
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Configure global platform behavior, maintenance mode, security policies, and contact information.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all self-start sm:self-auto disabled:opacity-50"
        >
          <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
        <button
          aria-pressed={activeTab === "general"}
          onClick={() => setActiveTab("general")}
          className={`flex items-center gap-2 min-h-11 px-3 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === "general"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <Globe className="w-4 h-4" /> General Info
        </button>

        <button
          aria-pressed={activeTab === "platform"}
          onClick={() => setActiveTab("platform")}
          className={`flex items-center gap-2 min-h-11 px-3 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === "platform"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <Settings className="w-4 h-4" /> Platform Controls
        </button>

        <button
          aria-pressed={activeTab === "security"}
          onClick={() => setActiveTab("security")}
          className={`flex items-center gap-2 min-h-11 px-3 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === "security"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <Lock className="w-4 h-4" /> Security Policies
        </button>
      </div>

      {/* Form Content */}
      <div className="bg-white  border border-slate-200  rounded-2xl p-6 shadow-sm">
        {activeTab === "general" && (
          <div className="space-y-4 text-xs">
            <div>
              <label htmlFor="systemsettings-field-1" className="block font-bold text-slate-700  mb-1">Platform Name</label>
              <input id="systemsettings-field-1"
                type="text"
                value={config.general?.platformName || ""}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    general: { ...config.general, platformName: e.target.value },
                  })
                }
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl text-slate-900  outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="systemsettings-field-2" className="block font-bold text-slate-700  mb-1">Contact Email</label>
                <input id="systemsettings-field-2"
                  type="email"
                  value={config.general?.contactEmail || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      general: { ...config.general, contactEmail: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl text-slate-900  outline-none"
                />
              </div>

              <div>
                <label htmlFor="systemsettings-field-3" className="block font-bold text-slate-700  mb-1">Contact Phone</label>
                <input id="systemsettings-field-3"
                  type="text"
                  value={config.general?.contactPhone || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      general: { ...config.general, contactPhone: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl text-slate-900  outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "platform" && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 ">
              <div>
                <p className="font-bold text-slate-900  text-sm">User Registration</p>
                <p className="text-slate-500">Allow new students and developers to create accounts.</p>
              </div>
              <input
                type="checkbox"
                checked={config.platform?.registrationEnabled || false}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    platform: { ...config.platform, registrationEnabled: e.target.checked },
                  })
                }
                className="w-5 h-5 text-blue-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 ">
              <div>
                <p className="font-bold text-slate-900  text-sm">Maintenance Mode</p>
                <p className="text-slate-500">Temporarily restrict public client access while updating.</p>
              </div>
              <input
                type="checkbox"
                checked={config.platform?.maintenanceMode || false}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    platform: { ...config.platform, maintenanceMode: e.target.checked },
                  })
                }
                className="w-5 h-5 text-blue-600 rounded"
              />
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="systemsettings-field-4" className="block font-bold text-slate-700  mb-1">Session Timeout (Minutes)</label>
                <input id="systemsettings-field-4"
                  type="number"
                  value={config.security?.sessionTimeoutMinutes || 60}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      security: { ...config.security, sessionTimeoutMinutes: Number(e.target.value) },
                    })
                  }
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl text-slate-900  outline-none"
                />
              </div>

              <div>
                <label htmlFor="systemsettings-field-5" className="block font-bold text-slate-700  mb-1">Minimum Password Length</label>
                <input id="systemsettings-field-5"
                  type="number"
                  value={config.security?.passwordMinLength || 8}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      security: { ...config.security, passwordMinLength: Number(e.target.value) },
                    })
                  }
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl text-slate-900  outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemSettings;
