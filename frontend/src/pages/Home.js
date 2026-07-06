import React, { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../services/productService';
import ProductCard from '../components/ProductCard';

// Home page - product browsing with search and category filter
const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    getProducts({ search, category, page })
      .then((data) => {
        setProducts(data.products);
        setPages(data.pages);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [search, category, page]);

  return (
    <div className="container py-4">
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <input
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <div className="col-md-4 mb-2">
          <select className="form-select" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="row">
          {products.length === 0 && <p>No products found.</p>}
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav>
          <ul className="pagination justify-content-center">
            {[...Array(pages).keys()].map((x) => (
              <li key={x} className={`page-item ${page === x + 1 ? 'active' : ''}`}>
                <button className="page-link" onClick={() => setPage(x + 1)}>{x + 1}</button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
};

export default Home;
