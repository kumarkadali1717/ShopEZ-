import React, { useEffect, useState } from 'react';
import { getDashboardStats } from '../../services/orderService';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then(setStats).catch(() => {});
  }, []);

  if (!stats) return <div className="container py-4">Loading stats...</div>;

  return (
    <div className="container py-4">
      <h3 className="mb-4">Admin Dashboard</h3>
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6>Total Users</h6>
            <h3>{stats.totalUsers}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6>Total Products</h6>
            <h3>{stats.totalProducts}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6>Total Orders</h6>
            <h3>{stats.totalOrders}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6>Total Sales</h6>
            <h3>₹{stats.totalSales}</h3>
          </div>
        </div>
      </div>

      <h5>Orders by Status</h5>
      <ul className="list-group mb-4">
        {stats.ordersByStatus.map((s) => (
          <li key={s._id} className="list-group-item d-flex justify-content-between">
            {s._id} <span className="badge bg-primary">{s.count}</span>
          </li>
        ))}
      </ul>

      <h5>Sales (Last 7 Days)</h5>
      <ul className="list-group">
        {stats.recentSales.map((s) => (
          <li key={s._id} className="list-group-item d-flex justify-content-between">
            {s._id} <span>₹{s.total}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
