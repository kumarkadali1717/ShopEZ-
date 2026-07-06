import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { updateCartItem, removeFromCart } from '../services/cartService';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, refreshCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => { refreshCart(); }, [refreshCart]);

  const handleQtyChange = async (productId, quantity) => {
    if (quantity < 1) return;
    await updateCartItem(productId, quantity);
    refreshCart();
  };

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    refreshCart();
  };

  const total = cart.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="container py-4">
        <h4>Your cart is empty.</h4>
        <Link to="/" className="btn btn-primary mt-2">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h3 className="mb-4">Shopping Cart</h3>
      <table className="table align-middle">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.items.map((item) => (
            <tr key={item.product._id}>
              <td>{item.product.name}</td>
              <td>₹{item.price}</td>
              <td style={{ width: '120px' }}>
                <input
                  type="number"
                  min="1"
                  className="form-control"
                  value={item.quantity}
                  onChange={(e) => handleQtyChange(item.product._id, Number(e.target.value))}
                />
              </td>
              <td>₹{item.price * item.quantity}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleRemove(item.product._id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="d-flex justify-content-between align-items-center">
        <h5>Total: ₹{total}</h5>
        <button className="btn btn-success" onClick={() => navigate('/checkout')}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
