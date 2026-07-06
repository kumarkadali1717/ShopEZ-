import React from 'react';
import { Link } from 'react-router-dom';

// Reusable card for displaying a product in a grid
const ProductCard = ({ product }) => (
  <div className="col-md-4 col-lg-3 mb-4">
    <div className="card h-100 shadow-sm product-card">
      <img src={product.imageUrl} className="card-img-top" alt={product.name} />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{product.name}</h6>
        <p className="text-muted small mb-1">{product.category?.name}</p>
        <p className="fw-bold">₹{product.price}</p>
        <Link to={`/products/${product._id}`} className="btn btn-primary mt-auto">
          View Details
        </Link>
      </div>
    </div>
  </div>
);

export default ProductCard;
