import React from 'react';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';

const AdminLayout = ({ children }) => {
  return (
    <div>
      <AdminNavbar />
      <div className="content">
        <AdminSidebar />
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;
