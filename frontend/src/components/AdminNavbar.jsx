import React from 'react';

const AdminNavbar = () => {
  return (
    <div>
      <h1>Admin Navbar</h1>
      <button onClick={() => window.location.href = '/admin/login'}>Login</button>
    </div>
  );
};

export default AdminNavbar;
