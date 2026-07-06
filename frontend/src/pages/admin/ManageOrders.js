import React, { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '../../services/orderService';

const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

// Admin page: view and update all orders
const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  const loadOrders = () => getAllOrders().then(setOrders);

  useEffect(() => { loadOrders(); }, []);

  const handleStatusChange = async (id, status) => {
    await updateOrderStatus(id, status);
    loadOrders();
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4">Manage Orders</h3>
      <table className="table">
        <thead>
          <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order._id}</td>
              <td>{order.user?.name} ({order.user?.email})</td>
              <td>₹{order.totalPrice}</td>
              <td>
                <select
                  className="form-select form-select-sm"
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                >
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageOrders;
