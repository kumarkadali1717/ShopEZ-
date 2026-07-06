import React, { useEffect, useState } from 'react';
import { getProducts, getCategories, createProduct, updateProduct, deleteProduct } from '../../services/productService';

const emptyForm = { name: '', description: '', price: '', category: '', stock: '', imageUrl: '' };

// Admin page: full CRUD for products
const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadProducts = () => getProducts({ limit: 100 }).then((data) => setProducts(data.products));

  useEffect(() => {
    loadProducts();
    getCategories().then(setCategories);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateProduct(editingId, form);
    } else {
      await createProduct(form);
    }
    setForm(emptyForm);
    setEditingId(null);
    loadProducts();
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category?._id || '',
      stock: product.stock,
      imageUrl: product.imageUrl,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4">Manage Products</h3>

      <form onSubmit={handleSubmit} className="row g-2 mb-4 border rounded p-3">
        <div className="col-md-3">
          <input name="name" placeholder="Name" className="form-control" value={form.name} onChange={handleChange} required />
        </div>
        <div className="col-md-3">
          <input name="price" type="number" placeholder="Price" className="form-control" value={form.price} onChange={handleChange} required />
        </div>
        <div className="col-md-3">
          <select name="category" className="form-select" value={form.category} onChange={handleChange} required>
            <option value="">Select Category</option>
            {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <input name="stock" type="number" placeholder="Stock" className="form-control" value={form.stock} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <input name="imageUrl" placeholder="Image URL" className="form-control" value={form.imageUrl} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <input name="description" placeholder="Description" className="form-control" value={form.description} onChange={handleChange} required />
        </div>
        <div className="col-12">
          <button className="btn btn-primary" type="submit">{editingId ? 'Update Product' : 'Add Product'}</button>
        </div>
      </form>

      <table className="table">
        <thead>
          <tr><th>Name</th><th>Price</th><th>Category</th><th>Stock</th><th></th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>{p.category?.name}</td>
              <td>{p.stock}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(p)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageProducts;
