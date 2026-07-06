import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../services/orderService';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const [form, setForm] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [error, setError] = useState('');
  const { refreshCart } = useCart();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const order = await createOrder({ shippingAddress: form, paymentMethod });
      await refreshCart();
      navigate(`/orders`, { state: { placedOrderId: order._id } });
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '520px' }}>
      <h3 className="mb-4">Checkout</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Address</label>
          <input name="address" className="form-control" value={form.address} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">City</label>
          <input name="city" className="form-control" value={form.city} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Postal Code</label>
          <input name="postalCode" className="form-control" value={form.postalCode} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Country</label>
          <input name="country" className="form-control" value={form.country} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Payment Method</label>
          <select className="form-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="COD">Cash on Delivery</option>
            <option value="Card">Credit/Debit Card</option>
            <option value="UPI">UPI</option>
          </select>
        </div>
        <button type="submit" className="btn btn-success w-100">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
