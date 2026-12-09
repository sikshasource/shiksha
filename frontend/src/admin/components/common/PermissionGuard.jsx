import React from "react";
import { useAdminAuth } from "../../context/AdminAuthContext";

const PermissionGuard = ({ permission, children, fallback = null }) => {
  const { hasPermission } = useAdminAuth();

  if (!hasPermission(permission)) {
    return fallback;
  }

  return <>{children}</>;
};

export default PermissionGuard;
