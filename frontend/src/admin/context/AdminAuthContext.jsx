import React, { createContext, useContext, useEffect, useState } from "react";
import adminApi from "../services/adminApi";

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem("adminToken") || null);
  const [adminUser, setAdminUser] = useState(() => {
    const saved = localStorage.getItem("adminUser");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      if (!adminToken) {
        setLoading(false);
        return;
      }
      try {
        const res = await adminApi.get("/me");
        setAdminUser(res.data);
        localStorage.setItem("adminUser", JSON.stringify(res.data));
      } catch (err) {
        console.error("Session verification failed:", err);
        logoutAdmin();
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, [adminToken]);

  const loginAdmin = (token, userData) => {
    localStorage.setItem("adminToken", token);
    localStorage.setItem("token", token);
    localStorage.setItem("adminUser", JSON.stringify(userData));
    setAdminToken(token);
    setAdminUser(userData);
  };

  const logoutAdmin = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    setAdminToken(null);
    setAdminUser(null);
  };

  const hasPermission = (permission) => {
    if (!adminUser) return false;
    if (adminUser.role === "admin" || (adminUser.permissions && adminUser.permissions.includes("all"))) {
      return true;
    }
    return adminUser.permissions ? adminUser.permissions.includes(permission) : false;
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminToken,
        adminUser,
        loading,
        loginAdmin,
        logoutAdmin,
        hasPermission,
        isAuthenticated: !!adminToken && !!adminUser,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
