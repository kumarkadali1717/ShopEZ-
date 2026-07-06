import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { addToCart } from '../services/cartService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const { userInfo } = useAuth();
  const { refreshCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    getProductById(id).then(setProduct).catch(() => {});
  }, [id]);

  const handleAddToCart = async () => {
    if (!userInfo) {
      navigate('/login');
      return;
    }
    try {
      await addToCart(id, quantity);
      await refreshCart();
      setMessage('Added to cart!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  if (!product) return <div className="container py-4">Loading...</div>;

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-5">
          <img src={product.imageUrl} alt={product.name} className="img-fluid rounded" />
        </div>
        <div className="col-md-7">
          <h2>{product.name}</h2>
          <p className="text-muted">{product.category?.name}</p>
          <h4 className="text-primary">₹{product.price}</h4>
          <p>{product.description}</p>
          <p>Stock: {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>

          {message && <div className="alert alert-info py-2">{message}</div>}

          <div className="d-flex align-items-center gap-2 mb-3">
            <input
              type="number"
              min="1"
              max={product.stock}
              className="form-control"
              style={{ width: '90px' }}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
            <button className="btn btn-primary" disabled={product.stock === 0} onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
