import React, { useEffect, useState } from 'react';
import { getMyOrders } from '../services/orderService';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getMyOrders().then(setOrders).catch(() => {});
  }, []);

  return (
    <div className="container py-4">
      <h3 className="mb-4">Order History</h3>
      {orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>₹{order.totalPrice}</td>
                <td>
                  <span className="badge bg-secondary">{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrderHistory;
