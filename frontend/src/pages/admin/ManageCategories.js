import React, { useEffect, useState } from 'react';
import { getCategories, createCategory, deleteCategory } from '../../services/productService';
import { createCategory as createCat, deleteCategory as delCat } from '../../services/orderService';

// Admin page: manage product categories
const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });

  const loadCategories = () => getCategories().then(setCategories);

  useEffect(() => { loadCategories(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCat(form);
    setForm({ name: '', description: '' });
    loadCategories();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this category?')) {
      await delCat(id);
      loadCategories();
    }
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4">Manage Categories</h3>
      <form onSubmit={handleSubmit} className="row g-2 mb-4 border rounded p-3">
        <div className="col-md-4">
          <input
            placeholder="Category name"
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="col-md-5">
          <input
            placeholder="Description"
            className="form-control"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary w-100" type="submit">Add Category</button>
        </div>
      </form>

      <ul className="list-group">
        {categories.map((c) => (
          <li key={c._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{c.name}</strong> - {c.description}
            </div>
            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageCategories;
