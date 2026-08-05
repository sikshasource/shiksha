import React from 'react';

const AdminSidebar = () => {
  return (
    <div>
      <h1>Admin Sidebar</h1>
      <ul>
        <li><a href="/admin/dashboard">Dashboard</a></li>
        <li><a href="/admin/projects">Projects</a></li>
        <li><a href="/admin/orders">Orders</a></li>
        <li><a href="/admin/users">Users</a></li>
        <li><a href="/admin/custom-projects">Custom Projects</a></li>
      </ul>
    </div>
  );
};

export default AdminSidebar;
