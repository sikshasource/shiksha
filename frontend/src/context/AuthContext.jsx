import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      setUserToken(token);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const LogIn = (token, userData) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    setUserToken(token);
    setUser(userData);
  };

  const updateUser = (updatedFields) => {
    setUser((prevUser) => {
      const newUserData = { ...(prevUser || {}), ...updatedFields };
      localStorage.setItem("user", JSON.stringify(newUserData));
      return newUserData;
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUserToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ userToken, user, LogIn, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);